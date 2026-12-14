'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { readAccount } = require('../src/services/idms/source');

test('reads IDMS account from the configured plain-file directory', async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'idms-account-'));
  t.after(async () => {
    delete process.env.IDMS_ACCOUNT_DIR;
    delete process.env.IDMS_ACCOUNT_KEY;
    await fs.rm(dir, { recursive: true, force: true });
  });
  process.env.IDMS_ACCOUNT_DIR = dir;
  delete process.env.IDMS_ACCOUNT_KEY;
  await Promise.all([
    fs.writeFile(path.join(dir, 'business number.txt'), '43115'),
    fs.writeFile(path.join(dir, 'user name.txt'), 'account'),
    fs.writeFile(path.join(dir, 'password.txt'), 'secret'),
  ]);
  assert.deepEqual(await readAccount(), ['43115', 'account', 'secret']);
});

test('falls back to the tracked config/idms/account directory', async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'idms-account-empty-'));
  t.after(async () => {
    delete process.env.IDMS_ACCOUNT_DIR;
    delete process.env.IDMS_ACCOUNT_KEY;
    await fs.rm(dir, { recursive: true, force: true });
  });
  process.env.IDMS_ACCOUNT_DIR = dir;
  delete process.env.IDMS_ACCOUNT_KEY;
  const account = await readAccount();
  assert.equal(account.length, 3);
});
