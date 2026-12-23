import mysql from 'mysql2/promise';
import { parentPort, workerData } from 'node:worker_threads';

const { config, sab } = workerData;
const control = new Int32Array(sab, 0, 2);
const data = new Uint8Array(sab, 8);
const encoder = new TextEncoder();

function reply(status, payload) {
  let bytes = encoder.encode(JSON.stringify(payload ?? null));
  if (bytes.length > data.length) {
    bytes = encoder.encode(JSON.stringify({
      error: `MySQL response is too large for the synchronous bridge (${bytes.length} bytes)`,
    }));
  }
  data.set(bytes);
  Atomics.store(control, 1, bytes.length);
  Atomics.store(control, 0, status);
  Atomics.notify(control, 0);
}

let connection;
try {
  connection = await mysql.createConnection({
    ...config,
    charset: 'utf8mb4',
    multipleStatements: true,
    dateStrings: true,
    supportBigNumbers: true,
    bigNumberStrings: false,
  });
  Atomics.store(control, 0, 3);
  Atomics.notify(control, 0);
} catch (error) {
  reply(4, { error: error?.message || String(error) });
  parentPort?.close();
}

if (connection) {
  parentPort.on('message', async (message) => {
    if (message.method === 'close') {
      try { await connection.end(); } catch { /* already closed */ }
      reply(1, null);
      parentPort.close();
      return;
    }
    try {
      if (message.method === 'exec') {
        await connection.query(message.sql);
        reply(1, []);
        return;
      }
      const [result] = await connection.query(message.sql, message.params || []);
      if (message.method === 'get') {
        reply(1, Array.isArray(result) ? (result[0] ?? null) : null);
      } else if (message.method === 'run') {
        reply(1, {
          changes: Number(result?.affectedRows) || 0,
          lastInsertRowid: Number(result?.insertId) || 0,
        });
      } else {
        reply(1, result);
      }
    } catch (error) {
      reply(2, { error: error?.message || String(error) });
    }
  });
}
