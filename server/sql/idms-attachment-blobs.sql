-- IDMS attachment BLOB storage. Safe to run repeatedly.
-- Metadata stays in kd_claim_attachments_idms; binary content is stored here.

CREATE TABLE IF NOT EXISTS kd_claim_attachment_blobs_idms (
  file_id VARCHAR(64) NOT NULL PRIMARY KEY,
  content LONGBLOB NOT NULL,
  size_bytes BIGINT UNSIGNED NOT NULL DEFAULT 0,
  sha256 CHAR(64) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_idms_attachment_blob
    FOREIGN KEY (file_id) REFERENCES kd_claim_attachments_idms (file_id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
