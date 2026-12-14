'use strict';

const { createDecipheriv } = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const SITE = 'https://idms.global-dft.com';
const CLAIMS = '/sales/api/v1/kdClaims/forCurrentUser';
const PAGE_SIZE = 500;
const ACCOUNT_FILES = ['business number.txt', 'user name.txt', 'password.txt'];
const ENCRYPTED_ACCOUNT = path.join(__dirname, '../../../config/idms/account.enc');
const TRACKED_ACCOUNT_DIR = path.join(__dirname, '../../../config/idms/account');

async function readEncryptedAccount() {
  let data;
  try {
    data = await fs.readFile(ENCRYPTED_ACCOUNT);
  } catch {
    throw new Error(`Не найден файл IDMS «${ENCRYPTED_ACCOUNT}». Задайте IDMS_ACCOUNT_KEY или используйте IDMS_ACCOUNT_DIR.`);
  }
  try {
    const decipher = createDecipheriv('aes-256-gcm', Buffer.from(process.env.IDMS_ACCOUNT_KEY, 'base64'), data.subarray(0, 12));
    decipher.setAuthTag(data.subarray(-16));
    const account = JSON.parse(Buffer.concat([decipher.update(data.subarray(12, -16)), decipher.final()]).toString('utf8'));
    if (!Array.isArray(account) || account.length !== ACCOUNT_FILES.length ||
        !account.every(value => typeof value === 'string' && value.trim())) throw new Error();
    return account;
  } catch {
    throw new Error('Не удалось расшифровать IDMS account.enc. Проверьте IDMS_ACCOUNT_KEY в server/.env');
  }
}

async function readPlainAccount(dir) {
  const dirs = [dir, TRACKED_ACCOUNT_DIR].filter((value, index, array) => array.indexOf(value) === index);
  let missing = [];
  for (const candidate of dirs) {
    const values = await Promise.all(ACCOUNT_FILES.map(async file => {
      const value = await fs.readFile(path.join(candidate, file), 'utf8').catch(() => '');
      return { file, value };
    }));
    missing = values.filter(item => !item.value.trim());
    if (!missing.length) return values.map(item => item.value.trim());
  }
  const encryptedExists = await fs.access(ENCRYPTED_ACCOUNT).then(() => true, () => false);
  const hint = encryptedExists
    ? ` Найден зашифрованный ${ENCRYPTED_ACCOUNT}; задайте IDMS_ACCOUNT_KEY в server/.env, чтобы использовать его.`
    : '';
  throw new Error(`Заполните файл IDMS «${missing[0].file}» в ${dir} (или в ${TRACKED_ACCOUNT_DIR}).${hint}`);
}

async function readAccount() {
  if (process.env.IDMS_ACCOUNT_KEY) {
    if (process.env.IDMS_ACCOUNT_DIR) {
      console.warn('[IDMS] IDMS_ACCOUNT_KEY задан: используется account.enc, IDMS_ACCOUNT_DIR игнорируется');
    }
    return readEncryptedAccount();
  }
  const dir = path.resolve(__dirname, '../../..', process.env.IDMS_ACCOUNT_DIR || 'data/idms/account');
  return readPlainAccount(dir);
}

async function signIn(page, account) {
  let lastError;
  for (let attempt = 0; attempt <= RETRY_DELAYS.length; attempt++) {
    try {
      const response = await page.goto(SITE, { waitUntil: 'domcontentloaded' });
      if (response && !response.ok()) throw new Error(`Страница входа IDMS вернула HTTP ${response.status()}`);
      const form = page.locator('#enterpriseCode');
      await form.waitFor();
      if (new URL(page.url()).origin !== SITE) throw new Error('Неожиданный адрес формы входа IDMS');
      try {
        await form.fill(account[0]);
        await page.locator('#username').fill(account[1]);
        await page.locator('#password').fill(account[2]);
        await page.locator('#login, button:has-text("login")').first().click();
        await form.waitFor({ state: 'hidden' });
        return;
      } catch {
        throw new Error('Вход IDMS не завершён. Проверьте учётную запись и форму входа.');
      }
    } catch (error) {
      lastError = error;
      if (!isTransientError(error) || attempt === RETRY_DELAYS.length) throw error;
      await delay(retryDelay(attempt));
    }
  }
  throw lastError;
}

const RETRY_DELAYS = [1000, 2000, 4000, 8000, 15000];
const TRANSIENT_ERROR = /EAI_AGAIN|ENOTFOUND|ECONNRESET|ECONNREFUSED|ETIMEDOUT|ERR_NAME_NOT_RESOLVED|ERR_CONNECTION|ERR_TIMED_OUT|fetch failed|network|socket hang up|timeout|aborted/i;
const TRANSIENT_STATUS = new Set([429, 500, 502, 503, 504]);

function retryDelay(attempt) {
  return RETRY_DELAYS[Math.min(attempt, RETRY_DELAYS.length - 1)];
}

function isTransientError(error) {
  return TRANSIENT_ERROR.test(String(error?.message || error || ''));
}

async function browserFetch(page, url) {
  try {
    return await page.evaluate(async url => {
      try {
        const response = await fetch(url, {
          credentials: 'same-origin', headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(45000),
        });
        let data = null;
        try { data = await response.json(); } catch {}
        return { status: response.status, data };
      } catch (error) {
        return { error: String(error?.message || error || 'fetch failed') };
      }
    }, url);
  } catch (error) {
    return { error: String(error?.message || error || 'browser fetch failed') };
  }
}

async function fetchPage(page, index, size, renew) {
  const url = SITE + CLAIMS + '?' + new URLSearchParams({ pageIndex: index, pageSize: size });
  let lastError = 'неизвестная ошибка';
  for (let attempt = 0; attempt <= RETRY_DELAYS.length; attempt++) {
    const response = await browserFetch(page, url);
    if (Array.isArray(response?.data?.payload?.content)) return response.data.payload;
    const status = response?.status;
    lastError = response?.error || ('HTTP ' + (status ?? 'недоступен'));
    if ([401, 403].includes(status) || (status === 200 && !Array.isArray(response?.data?.payload?.content))) {
      await renew();
    }
    if (!response?.error && !TRANSIENT_STATUS.has(status) && ![401, 403].includes(status) && status !== 200) {
      throw new Error(`Не удалось прочитать страницу ${index + 1} IDMS (${lastError})`);
    }
    if (attempt === RETRY_DELAYS.length) break;
    await delay(retryDelay(attempt));
  }
  throw new Error(`Не удалось прочитать страницу ${index + 1} IDMS (${lastError})`);
}

async function readAllPages(readPage) {
  const first = await readPage(0, PAGE_SIZE);
  const total = Number(first.totalElements);
  const size = Number(first.pageSize ?? PAGE_SIZE);
  const pages = Math.ceil(total / size);
  if (!Number.isSafeInteger(total) || total < 1 || !Number.isSafeInteger(size) || size < 1 || pages > 200) {
    throw new Error('Некорректный размер или пустая выгрузка IDMS');
  }
  const seen = new Set(), claims = [];
  for (let index = 0; index < pages; index++) {
    const page = index === 0 ? first : await readPage(index, size);
    if (page.pageIndex != null && Number(page.pageIndex) !== index) throw new Error('IDMS вернул другую страницу');
    if (Number(page.pageSize ?? size) !== size || Number(page.totalElements) !== total) throw new Error('Параметры страниц IDMS изменились во время сбора');
    for (const claim of page.content) {
      if (!claim?.id || seen.has(claim.id)) throw new Error('Пустой или повторный ID заявки IDMS');
      seen.add(claim.id);
      claims.push(claim);
    }
  }
  if (claims.length !== total) throw new Error(`Неполная выгрузка IDMS: ${claims.length} из ${total}`);
  return claims;
}

async function fetchDetail(page, claim, renew) {
  const url = SITE + '/sales/api/v1/kdClaims/' + encodeURIComponent(claim.id) + '?isDetail=true&action=7';
  let lastError = 'неизвестная ошибка';
  for (let attempt = 0; attempt <= RETRY_DELAYS.length; attempt++) {
    const response = await browserFetch(page, url);
    const status = response?.status;
    if (status === 200 && response?.data?.payload && typeof response.data.payload === 'object') {
      const detail = response.data.payload;
      const hourDetails = Array.isArray(detail.hourDetails) ? detail.hourDetails : [];
      const detailPrice = hourDetails.length
        ? hourDetails.reduce((sum, item) => sum + (Number(item?.workingHourPrice) || 0), 0)
        : (Number(detail.laborHourPrice) || 0);
      return {
        ...claim,
        laborHourPrice: Math.round(detailPrice * 100) / 100,
        laborHourPriceList: Number(claim.laborHourPrice) || 0,
        hourDetails,
      };
    }
    lastError = response?.error || (status === 200
      ? 'в detail-карточке отсутствуют данные'
      : 'HTTP ' + (status ?? 'недоступен'));
    if ([401, 403].includes(status) || (status === 200 && (!response?.data?.payload || typeof response.data.payload !== 'object'))) {
      await renew();
    }
    const retryable = Boolean(response?.error) || TRANSIENT_STATUS.has(status) || [401, 403].includes(status) || status === 200;
    if (!retryable) throw new Error('IDMS detail ' + lastError);
    if (attempt === RETRY_DELAYS.length) break;
    await delay(retryDelay(attempt));
  }
  throw new Error('Не удалось получить detail-карточку IDMS: ' + lastError);
}

async function mapLimit(items, concurrency, mapper) {
  const output = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      output[index] = await mapper(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  return output;
}

async function launchBrowser(chromium) {
  const preferred = process.env.IDMS_BROWSER_CHANNEL;
  const channels = preferred ? [preferred] : [undefined, 'msedge', 'chrome'];
  let lastError;
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel });
    } catch (error) {
      lastError = error;
      if (!preferred && channel === undefined) {
        console.warn('[IDMS] Playwright Chromium не установлен, пробую Microsoft Edge/Chrome');
      }
    }
  }
  throw new Error(
    'Не найден браузер для сбора IDMS. Установите Chromium: npx playwright install chromium ' +
    '(для службы SYSTEM задайте PLAYWRIGHT_BROWSERS_PATH=C:\\ProgramData\\ms-playwright и установите туда) ' +
    'или установите Microsoft Edge и задайте IDMS_BROWSER_CHANNEL=msedge. ' +
    'Последняя ошибка: ' + (lastError?.message || 'браузер не запущен')
  );
}

async function withSession(work) {
  const account = await readAccount();
  const { chromium } = require('playwright');
  const browser = await launchBrowser(chromium);
  try {
    const context = await browser.newContext({ locale: 'en-US' });
    context.setDefaultTimeout(45000);
    const page = await context.newPage();
    await signIn(page, account);
    return await work(page, async () => {
      await context.clearCookies();
      await signIn(page, account);
    });
  } finally {
    await browser.close();
  }
}

async function fetchClaims() {
  return withSession(async (page, renew) => {
    const claims = await readAllPages((index, size) => fetchPage(page, index, size, renew));
    const concurrency = Math.min(16, Math.max(1, Number(process.env.IDMS_DETAIL_CONCURRENCY) || 8));
    return mapLimit(claims, concurrency, claim => fetchDetail(page, claim, renew));
  });
}

module.exports = { fetchClaims, fetchDetail, fetchPage, readAllPages, mapLimit, withSession, readAccount, browserFetch, SITE };
