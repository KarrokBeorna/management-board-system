-- ----------------------------------------------------------------------------
-- 3. Необязательное представление для внешней аналитики (как в старой схеме).
--    Использует только таблицы истории; CPA-таблицы сюда не входят.
-- ----------------------------------------------------------------------------

CREATE OR REPLACE VIEW `agm_cpa_analytics_defects` AS
SELECT
  d.id            AS defect_row_id,
  d.document_id,
  doc.doc_type,
  d.doc_date,
  d.vin,
  d.model_code,
  d.audit_type,
  d.standard_code,
  d.defect_level,
  d.score,
  d.category,
  d.workshop,
  d.defect_area,
  d.description,
  d.auditor_name,
  d.responsible_name,
  doc.updated_at
FROM agm_cpa_audit_defects AS d
JOIN agm_cpa_documents AS doc ON doc.id = d.document_id
WHERE d.status = 'completed';
