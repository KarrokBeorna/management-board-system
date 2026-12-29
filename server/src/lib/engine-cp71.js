"use strict";
const { createHash } = require("node:crypto");
const clean = (value) =>
  typeof value === "string"
    ? value.replace(/[\s\u0000\u200B]+/g, "").toUpperCase()
    : "";
const vinOK = (v) => /^ED[A-Z0-9]{15}$/.test(v);
const engineOK = (v) => /^(?!ED)[A-Z0-9]{15,24}$/.test(v);
const lookupSql = `SELECT d.code_value, DATE_FORMAT(d.gmt_create,'%d.%m.%Y, %H:%i') AS assembly_time,
 d.uloc_no FROM r_mat_scanning_records r
 JOIN r_mat_scanning_detail d ON d.r_mat_scanning_records_id=r.id
 WHERE r.vin=? AND COALESCE(r.is_deleted,0)=0 AND COALESCE(d.is_deleted,0)=0
 AND d.code_value IS NOT NULL AND TRIM(d.code_value)<>''
 ORDER BY (TRIM(COALESCE(d.item_code,'')) IN ('01','1')) DESC,
 (COALESCE(d.data_class,0)=0) DESC, d.gmt_create DESC, d.id DESC LIMIT 200`;

function validate(condition) {
  if (!condition)
    throw Object.assign(new Error("Некорректные данные CP71"), {
      badRequest: true,
    });
}
async function lookup(db, input) {
  const vin = clean(input);
  validate(vinOK(vin));
  const [rows] = await db.query(lookupSql, [vin]);
  const row = rows.find((r) => engineOK(clean(r.code_value)));
  return row
    ? {
        ok: true,
        found: true,
        vin,
        engine: clean(row.code_value),
        time: row.assembly_time,
        uloc: row.uloc_no,
      }
    : { ok: true, found: false, vin };
}
const upsert =
  "INSERT INTO `engine status` (`event_key`,`terminal_id`,`record_id`,`vin`,`vin_suffix`,`status`,`reason`,`quality_engine`,`quality_time`,`assembly_engine`,`assembly_time`,`assembly_source`,`uloc`,`vin_scanned_at`,`last_activity_at`,`rechecked_at`,`assembly_missing`,`export_text`,`payload_json`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE `terminal_id`=VALUES(`terminal_id`),`record_id`=VALUES(`record_id`),`vin`=VALUES(`vin`),`vin_suffix`=VALUES(`vin_suffix`),`status`=VALUES(`status`),`reason`=VALUES(`reason`),`quality_engine`=VALUES(`quality_engine`),`quality_time`=VALUES(`quality_time`),`assembly_engine`=VALUES(`assembly_engine`),`assembly_time`=VALUES(`assembly_time`),`assembly_source`=VALUES(`assembly_source`),`uloc`=VALUES(`uloc`),`vin_scanned_at`=VALUES(`vin_scanned_at`),`last_activity_at`=VALUES(`last_activity_at`),`rechecked_at`=VALUES(`rechecked_at`),`assembly_missing`=VALUES(`assembly_missing`),`export_text`=VALUES(`export_text`),`payload_json`=VALUES(`payload_json`),`updated_at`=CURRENT_TIMESTAMP(3)";
const fields = [
  "event_key",
  "terminal_id",
  "record_id",
  "vin",
  "vin_suffix",
  "status",
  "reason",
  "quality_engine",
  "quality_time",
  "assembly_engine",
  "assembly_time",
  "assembly_source",
  "uloc",
  "vin_scanned_at",
  "last_activity_at",
  "rechecked_at",
  "assembly_missing",
  "export_text",
  "payload_json",
];
function normalize(item, terminal) {
  validate(item && typeof item === "object" && !Array.isArray(item));
  const vin = clean(item.vin),
    quality = clean(item.qualityEngine),
    assembly = clean(item.assemblyEngine);
  validate(
    vinOK(vin) && engineOK(quality) && (!assembly || engineOK(assembly)),
  );
  validate(
    item.status === "WAITING" ||
      item.status ===
        (!assembly ? "TECH_ERROR" : quality === assembly ? "OK" : "NOK"),
  );
  validate(Number.isSafeInteger(item.id) && item.id >= 0);
  function value(key, max) {
    const v = item[key] ?? "";
    validate(typeof v === "string" && v.length <= max);
    return v;
  }
  function stamp(k) {
    const v = value(k, 40);
    if (!v && k !== "vinScannedAt") return null;
    validate(Number.isFinite(Date.parse(v)));
    return new Date(v).toISOString();
  }
  const record = {
    event_key: createHash("sha256")
      .update(vin + "|" + quality)
      .digest("hex"),
    terminal_id: terminal,
    record_id: item.id,
    vin,
    vin_suffix: vin.slice(-6),
    status: item.status,
    reason: value("reason", 512),
    quality_engine: quality,
    quality_time: value("qualityTime", 64),
    assembly_engine: assembly,
    assembly_time: value("assemblyTime", 64),
    assembly_source: value("assemblySource", 32),
    uloc: value("uloc", 32),
    vin_scanned_at: stamp("vinScannedAt"),
    last_activity_at: stamp("lastActivityAt"),
    rechecked_at: stamp("recheckedAt"),
    assembly_missing: item.assemblyMissing ? 1 : 0,
    export_text: value("exportText", 4096),
  };
  record.payload_json = JSON.stringify(item);
  validate(record.payload_json.length <= 12000);
  return record;
}
const table = "`engine status`";
async function sync(pool, body) {
  const { terminalId, records } = body || {};
  validate(
    typeof terminalId === "string" &&
      /^[A-Za-z0-9._:-]{1,64}$/.test(terminalId),
  );
  validate(
    Array.isArray(records) && records.length > 0 && records.length <= 80,
  );
  const rows = records
    .map((r) => normalize(r, terminalId))
    .sort((a, b) => a.event_key.localeCompare(b.event_key));
  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    try {
      for (const row of rows) {
        // Reuse an existing EXE key regardless of its original serialization.
        const [existing] = await db.query(
          "SELECT event_key,vin_scanned_at,rechecked_at FROM " +
            table +
            " WHERE vin=? AND quality_engine=? ORDER BY id DESC LIMIT 1 FOR UPDATE",
          [row.vin, row.quality_engine],
        );
        const old = existing[0];
        if (old) {
          if (
            Date.parse(old.rechecked_at || old.vin_scanned_at) >
            Date.parse(row.rechecked_at || row.vin_scanned_at)
          )
            continue;
          row.event_key = old.event_key;
        }
        await db.query(
          upsert,
          fields.map((k) => row[k]),
        );
      }
      await db.commit();
    } catch (e) {
      await db.rollback();
      throw e;
    }
    return { ok: true, saved: rows.length };
  } finally {
    db.release();
  }
}
function register(app, { mesPool, notesPool }) {
  const base = "/api/engine-status/cp71";
  const handler = (fn) => async (req, res) => {
    res.set("Cache-Control", "no-store");
    try {
      res.json(await fn(req));
    } catch (e) {
      if (!e.badRequest)
        console.error("Engine CP71", req.path, e.code || e.name);
      res
        .status(e.badRequest ? 400 : 503)
        .json({
          ok: false,
          connected: false,
          error: e.badRequest
            ? e.message
            : e.code === "ER_NO_SUCH_TABLE" && req.path.includes("/notes/")
              ? "В базе NOTES не найдена таблица engine status. Проверьте подключение MBS."
              : "Сервис CP71 недоступен. Проверьте подключение и схему БД.",
        });
    }
  };
  app.get(
    base + "/mes/status",
    handler(async () => {
      await mesPool.query(
        "SELECT r.vin,d.code_value FROM r_mat_scanning_records r JOIN r_mat_scanning_detail d ON d.r_mat_scanning_records_id=r.id LIMIT 1",
      );
      return { ok: true, connected: true };
    }),
  );
  app.post(
    base + "/mes/lookup",
    handler((req) => lookup(mesPool, req.body?.vin)),
  );
  app.get(
    base + "/notes/status",
    handler(async () => {
      const [rows] = await notesPool.query("SELECT COUNT(*) AS n FROM " + table);
      return { ok: true, connected: true, total: Number(rows[0].n) };
    }),
  );
  app.post(
    base + "/notes/sync",
    handler((req) => sync(notesPool, req.body)),
  );
}
module.exports = { register, lookup, normalize, sync };
