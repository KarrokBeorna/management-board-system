'use strict';

const path = require('node:path');
const { createHash } = require('node:crypto');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { withSession } = require('../services/idms/source');
const { downloadOriginal } = require('../services/idms/attachments');
const { notesPool } = require('../db');

async function main() {
  const limit = Math.max(0, parseInt(process.env.IDMS_MIGRATE_LIMIT, 10) || 0);
  const concurrency = Math.min(8, Math.max(1, parseInt(process.env.IDMS_MIGRATE_CONCURRENCY, 10) || 4));
  const conn = await notesPool.getConnection();
  try {
    const sql = `SELECT m.file_id AS fileId, m.file_name AS fileName
      FROM kd_claim_attachments_idms m
      LEFT JOIN kd_claim_attachment_blobs_idms b ON b.file_id = m.file_id
      WHERE b.file_id IS NULL
      ORDER BY m.downloaded_at, m.file_id` + (limit ? ' LIMIT ?' : '');
    const [items] = await conn.query(sql, limit ? [limit] : []);
    console.log(`[IDMS] Перенос вложений в MySQL: ${items.length}`);
    let okay = 0, failed = 0, next = 0;
    const errors = [];
    if (items.length) {
      await withSession(async (page, renew) => {
        const worker = async () => {
          while (true) {
            const index = next++;
            if (index >= items.length) return;
            const item = items[index];
            try {
              const { buffer, size } = await downloadOriginal(page, item.fileId, renew);
              const sha256 = createHash('sha256').update(buffer).digest('hex');
              await conn.execute(
                `INSERT INTO kd_claim_attachment_blobs_idms
                  (file_id,content,size_bytes,sha256,created_at,updated_at)
                 VALUES (?,?,?,?,UTC_TIMESTAMP(),UTC_TIMESTAMP())
                 ON DUPLICATE KEY UPDATE content=VALUES(content),size_bytes=VALUES(size_bytes),
                  sha256=VALUES(sha256),updated_at=UTC_TIMESTAMP()`,
                [item.fileId, buffer, size, sha256]
              );
              okay++;
            } catch (error) {
              failed++;
              errors.push({ fileId: item.fileId, error: error.message });
            }
            if ((okay + failed) % 25 === 0) {
              console.log(`[IDMS] Вложения: ${okay + failed}/${items.length}, ok=${okay}, failed=${failed}`);
            }
          }
        };
        await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
      });
    }
    console.log(JSON.stringify({ total: items.length, okay, failed, errors: errors.slice(0, 20) }, null, 1));
    process.exitCode = failed ? 1 : 0;
  } finally {
    conn.release();
    await notesPool.end();
  }
}

main().catch(error => {
  console.error('[IDMS] Ошибка переноса вложений:', error.message);
  process.exitCode = 1;
}).finally(() => {
  setTimeout(() => process.exit(process.exitCode || 0), 250);
});
