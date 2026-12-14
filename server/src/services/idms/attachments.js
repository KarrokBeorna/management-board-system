'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { setTimeout: delay } = require('node:timers/promises');
const { database, rows, settings, saveSettings, bad } = require('./analytics');
const { withSession, browserFetch, SITE } = require('./source');

const baseDir = () =>
  path.resolve(__dirname, '../../..', process.env.IDMS_ATTACHMENTS_DIR || 'data/idms/attachments');
const MAX_BYTES = 30 * 1024 * 1024;
let active = false;
let progress = null;

function extract(detail) {
  const files = new Map();
  function walk(value, kind) {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) {
      value.forEach(item => walk(item, kind));
      return;
    }
    const id = value.fileId || value.fileID;
    const name = value.fileName || value.name;
    if (typeof id === 'string' && typeof name === 'string' && id && name) {
      files.set(id, { id, name, kind });
    }
    for (const [key, child] of Object.entries(value)) {
      if (/attach|file|picture|image|detail|approval/i.test(key)) walk(child, kind);
    }
  }
  for (const [key, kind] of Object.entries({
    claimDetails: 'excel', damagedFile: 'picture',
    attachmentsApprove: 'review', approvalList: 'review', details: 'file',
  })) walk(detail[key], kind);
  return [...files.values()];
}

async function fileFor(relative) {
  if (!relative) return null;
  const root = await fs.realpath(baseDir()).catch(() => null);
  if (!root) return null;
  const full = await fs.realpath(path.resolve(root, relative)).catch(() => null);
  return full && full.startsWith(root + path.sep) ? full : null;
}

async function readDetail(page, url, renew) {
  let lastError = 'неизвестная ошибка';
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await browserFetch(page, url);
    if (response?.status === 200 && response.data?.payload) return response.data.payload;
    lastError = response?.error || ('IDMS HTTP ' + (response?.status ?? 'недоступен'));
    if ([401, 403].includes(response?.status)) {
      await renew();
    } else if (!response?.error) {
      throw new Error(lastError);
    }
    await delay(1000 * (attempt + 1));
  }
  throw new Error('Не удалось получить detail-карточку IDMS: ' + lastError);
}

async function downloadOriginal(page, id, renew) {
  const url = SITE + '/api/v1/files/' + encodeURIComponent(id);
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const cookies = await page.context().cookies(url);
      const cookie = cookies.map(c => c.name + '=' + c.value).join('; ');
      const response = await fetch(url, {
        headers: { cookie }, signal: AbortSignal.timeout(90000),
      });
      if (!response.ok) {
        await response.body?.cancel();
        if ([401, 403].includes(response.status) && attempt < 3) {
          await renew();
          continue;
        }
        throw new Error('IDMS HTTP ' + response.status);
      }
      if (/text\/html/i.test(response.headers.get('content-type') || '') ||
          Number(response.headers.get('content-length')) > MAX_BYTES) {
        await response.body?.cancel();
        throw new Error('Недопустимый формат или размер файла');
      }
      const chunks = [];
      let bytes = 0;
      for await (const chunk of response.body) {
        bytes += chunk.length;
        if (bytes > MAX_BYTES) throw new Error('Файл больше 30 МБ');
        chunks.push(Buffer.from(chunk));
      }
      return { buffer: Buffer.concat(chunks), size: bytes };
    } catch (error) {
      lastError = error;
      if (attempt === 3 || !/EAI_AGAIN|ETIMEDOUT|ECONNRESET|ENOTFOUND|fetch failed|network|aborted/i.test(String(error.message))) {
        throw error;
      }
      await delay(1000 * (attempt + 1));
    }
  }
  throw lastError;
}

async function storeFile(conn, page, renew, claim, item) {
  const [existing] = await conn.query(
    `SELECT b.file_id AS blobId
     FROM kd_claim_attachments_idms m
     LEFT JOIN kd_claim_attachment_blobs_idms b ON b.file_id = m.file_id
     WHERE m.file_id = ?`,
    [item.id]
  );
  if (existing[0]?.blobId) return false;
  const { buffer, size } = await downloadOriginal(page, item.id, renew);
  const sha256 = createHash('sha256').update(buffer).digest('hex');
  await conn.execute(
    `INSERT INTO kd_claim_attachments_idms
      (file_id,claim_id,application_no,applicant,file_name,kind,relative_path,size_bytes,downloaded_at)
     VALUES (?,?,?,?,?,?,NULL,?,UTC_TIMESTAMP())
     ON DUPLICATE KEY UPDATE claim_id=VALUES(claim_id),application_no=VALUES(application_no),
      applicant=VALUES(applicant),file_name=VALUES(file_name),kind=VALUES(kind),
      relative_path=NULL,size_bytes=VALUES(size_bytes),downloaded_at=UTC_TIMESTAMP()`,
    [item.id, claim.claim_id, claim.application_no, claim.applicant, item.name, item.kind, size]
  );
  await conn.execute(
    `INSERT INTO kd_claim_attachment_blobs_idms
      (file_id,content,size_bytes,sha256,created_at,updated_at)
     VALUES (?,?,?,?,UTC_TIMESTAMP(),UTC_TIMESTAMP())
     ON DUPLICATE KEY UPDATE content=VALUES(content),size_bytes=VALUES(size_bytes),
      sha256=VALUES(sha256),updated_at=UTC_TIMESTAMP()`,
    [item.id, buffer, size, sha256]
  );
  return true;
}

async function sync(conn) {
  const queue = await rows(`SELECT c.claim_id,c.application_no,c.applicant,c.last_seen
    FROM kd_claims_idms c
    JOIN analysts_idms p ON p.idms_name=c.applicant AND p.enabled=1
    LEFT JOIN analytics_settings_idms s
      ON s.k=CONCAT('attachment_scan:',c.claim_id)
    WHERE s.k IS NULL OR s.v < DATE_FORMAT(c.last_seen,'%Y-%m-%d %H:%i:%s')
    ORDER BY c.claim_id`);
  progress.totalClaims = queue.length;
  if (queue.length) {
    await withSession(async (page, renew) => {
      for (const claim of queue) {
        progress.current = claim.application_no;
        try {
          const detail = await readDetail(
            page,
            SITE + '/sales/api/v1/kdClaims/' + encodeURIComponent(claim.claim_id) + '?isDetail=true&action=7',
            renew
          );
          for (const item of extract(detail)) {
            if (await storeFile(conn, page, renew, claim, item)) progress.filesDownloaded++;
          }
          await conn.execute(
            'INSERT INTO analytics_settings_idms (k,v) VALUES (?,?) ON DUPLICATE KEY UPDATE v=VALUES(v)',
            ['attachment_scan:' + claim.claim_id, String(claim.last_seen)]
          );
        } catch {
          progress.errors++;
        }
        progress.scannedClaims++;
      }
    });
  }
}

async function trigger() {
  if (active) return false;
  active = true;
  let conn;
  try {
    conn = await database().getConnection();
    const [[person]] = await conn.query('SELECT COUNT(*) AS total FROM analysts_idms WHERE enabled=1');
    if (!person.total) throw bad('Для сбора вложений включите сотрудников в справочнике analysts_idms.');
    const [[lock]] = await conn.query(
      "SELECT GET_LOCK(SHA2(CONCAT(DATABASE(),'.idms.collect'),256),0) AS ok"
    );
    if (!lock.ok) {
      conn.release();
      active = false;
      return false;
    }
  } catch (error) {
    if (conn) conn.destroy();
    active = false;
    throw error;
  }
  progress = { totalClaims: 0, scannedClaims: 0, filesDownloaded: 0, errors: 0, current: null };
  (async () => {
    try {
      await sync(conn);
      await saveSettings({
        attachments_last_status: progress.errors ? 'error' : 'ok',
        attachments_last_run_at: Date.now(),
        attachments_last_message: `Проверено заявок: ${progress.scannedClaims}. Скачано файлов: ${progress.filesDownloaded}. Ошибок: ${progress.errors}.`,
      });
    } catch (error) {
      await saveSettings({
        attachments_last_status: 'error',
        attachments_last_run_at: Date.now(),
        attachments_last_message: 'Не удалось завершить сбор вложений. Проверьте соединение, настройки робота и таблицы IDMS.',
      });
      console.error('[IDMS] Вложения:', error.code || error.name);
    } finally {
      try {
        await conn.query("SELECT RELEASE_LOCK(SHA2(CONCAT(DATABASE(),'.idms.collect'),256))");
      } catch (_) { /* соединение могло потеряться */ }
      conn.release();
      active = false;
      if (progress) progress.current = null;
    }
  })().catch(error => console.error('[IDMS] Статус вложений:', error.code || error.name));
  return true;
}

async function status() {
  const [totals] = await rows(
    'SELECT COUNT(*) AS files,COALESCE(SUM(size_bytes),0) AS bytes FROM kd_claim_attachments_idms'
  );
  const [blobs] = await rows(
    `SELECT COUNT(*) AS files,COALESCE(SUM(size_bytes),0) AS bytes
     FROM kd_claim_attachment_blobs_idms`
  );
  const s = await settings();
  return {
    files: Number(totals.files || 0), bytes: Number(totals.bytes || 0),
    blobs: Number(blobs.files || 0), blobBytes: Number(blobs.bytes || 0),
    running: active, progress,
    lastStatus: s.attachments_last_status,
    lastMessage: s.attachments_last_message,
    lastRunAt: Number(s.attachments_last_run_at) || null,
  };
}

async function download(id) {
  if (typeof id !== 'string' || !id || id.length > 64) throw bad('Неверный идентификатор файла');
  const [meta] = await rows(
    `SELECT m.relative_path AS rel,m.file_name AS name,b.content AS content
     FROM kd_claim_attachments_idms m
     LEFT JOIN kd_claim_attachment_blobs_idms b ON b.file_id = m.file_id
     WHERE m.file_id = ?`,
    [id]
  );
  if (meta && Buffer.isBuffer(meta.content)) {
    return { buffer: meta.content, name: path.basename(meta.name || 'attachment') };
  }
  const file = meta && await fileFor(meta.rel);
  if (!file) throw Object.assign(new Error('Файл отсутствует в БД и на сервере'), { httpStatus: 404 });
  return { file, name: path.basename(meta.name || 'attachment') };
}

module.exports = { trigger, status, download, extract, downloadOriginal };
