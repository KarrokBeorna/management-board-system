-- MBS CPA, MySQL 8. Схема применяется к уже выбранной NOTES_NAME.
-- Создаются только собственные таблицы с префиксом agm_cpa_.
SET NAMES utf8mb4;

-- ----------------------------------------------------------------------------
-- 1. AutoCarsDb: история, планы смен, каталог, API-ключи (6 таблиц)
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `agm_cpa_custom_defects` (
  `code`        VARCHAR(32)  NOT NULL,
  `zone`        VARCHAR(32)  NOT NULL,
  `category`    VARCHAR(64)  NOT NULL,
  `category_ru` VARCHAR(64)  NOT NULL,
  `title`       VARCHAR(255) NOT NULL,
  `scores_json` VARCHAR(128) NOT NULL,
  `hints_json`  TEXT         NOT NULL,
  `created_at`  VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_shift_plans` (
  `id`            VARCHAR(80)  NOT NULL,
  `plan_date`     VARCHAR(32)  NOT NULL,
  `shift_code`    VARCHAR(8)   NOT NULL,
  `total_fact`    INT          NOT NULL DEFAULT 0,
  `total_points`  INT          NOT NULL DEFAULT 0,
  `auditor_names` VARCHAR(255) NOT NULL DEFAULT '',
  `payload_json`  LONGTEXT     NOT NULL,
  `updated_at`    VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_agm_cpa_shift_plans_date_shift` (`plan_date`, `shift_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_deleted_catalog_codes` (
  `code`       VARCHAR(32) NOT NULL,
  `deleted_at` VARCHAR(40) NOT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_documents` (
  `id`               VARCHAR(80)  NOT NULL,
  `doc_type`         ENUM('reaction','report','shift_plan') NOT NULL,
  `status`           ENUM('draft','completed') NOT NULL DEFAULT 'draft',
  `doc_date`         VARCHAR(40)  NOT NULL DEFAULT '',
  `vin`              VARCHAR(64)  NOT NULL DEFAULT '',
  `model_code`       VARCHAR(64)  NOT NULL DEFAULT '',
  `audit_type`       VARCHAR(64)  NOT NULL DEFAULT '',
  `shift_code`       VARCHAR(8)   NOT NULL DEFAULT '',
  `auditor_name`     VARCHAR(200) NOT NULL DEFAULT '',
  `responsible_name` VARCHAR(120) NOT NULL DEFAULT '',
  `workshop`         VARCHAR(64)  NOT NULL DEFAULT '',
  `defect_code`      VARCHAR(64)  NOT NULL DEFAULT '',
  `defect_level`     VARCHAR(16)  NOT NULL DEFAULT '',
  `total_points`     INT          NOT NULL DEFAULT 0,
  `defects_count`    INT          NOT NULL DEFAULT 0,
  `fact_vehicles`    INT          NOT NULL DEFAULT 0,
  `title`            VARCHAR(255) NOT NULL DEFAULT '',
  `subtitle`         VARCHAR(500) NOT NULL DEFAULT '',
  `search_text`      TEXT         NOT NULL,
  `payload_json`     LONGTEXT     NOT NULL,
  `created_at`       VARCHAR(40)  NOT NULL,
  `updated_at`       VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agm_cpa_docs_type_status_upd` (`doc_type`, `status`, `updated_at`),
  KEY `idx_agm_cpa_docs_vin` (`vin`),
  KEY `idx_agm_cpa_docs_date` (`doc_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_audit_defects` (
  `id`               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `document_id`      VARCHAR(80)  NOT NULL,
  `doc_date`         VARCHAR(40)  NOT NULL DEFAULT '',
  `vin`              VARCHAR(64)  NOT NULL DEFAULT '',
  `model_code`       VARCHAR(64)  NOT NULL DEFAULT '',
  `audit_type`       VARCHAR(64)  NOT NULL DEFAULT '',
  `standard_code`    VARCHAR(64)  NOT NULL DEFAULT '',
  `defect_level`     VARCHAR(16)  NOT NULL DEFAULT '',
  `score`            INT          NOT NULL DEFAULT 0,
  `category`         VARCHAR(64)  NOT NULL DEFAULT '',
  `workshop`         VARCHAR(64)  NOT NULL DEFAULT '',
  `defect_area`      VARCHAR(255) NOT NULL DEFAULT '',
  `description`      TEXT         NOT NULL,
  `auditor_name`     VARCHAR(200) NOT NULL DEFAULT '',
  `responsible_name` VARCHAR(120) NOT NULL DEFAULT '',
  `status`           ENUM('draft','completed') NOT NULL DEFAULT 'draft',
  `created_at`       VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agm_cpa_defects_doc_id` (`document_id`),
  CONSTRAINT `fk_agm_cpa_audit_defects_document`
    FOREIGN KEY (`document_id`) REFERENCES `agm_cpa_documents` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_api_keys` (
  `id`           VARCHAR(48)  NOT NULL,
  `name`         VARCHAR(120) NOT NULL,
  `key_prefix`   VARCHAR(32)  NOT NULL,
  `key_hash`     CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `scope`        ENUM('read','read_write') NOT NULL DEFAULT 'read',
  `created_at`   VARCHAR(40)  NOT NULL,
  `last_used_at` VARCHAR(40)  NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_agm_cpa_api_keys_hash` (`key_hash`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. CpaStore: CPA-контур (13 таблиц)
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `agm_cpa_meta` (
  `key`        VARCHAR(128) NOT NULL,
  `value`      TEXT         NOT NULL,
  `updated_at` VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_control_plan` (
  `id`             VARCHAR(32)  NOT NULL,
  `sort_order`     INT          NOT NULL DEFAULT 0,
  `activity`       VARCHAR(255) NOT NULL,
  `indicator`      TEXT         NOT NULL,
  `phases_json`    LONGTEXT     NOT NULL,
  `mass_frequency` TEXT         NOT NULL,
  `active`         TINYINT(1)   NOT NULL DEFAULT 1,
  `updated_at`     VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_specs` (
  `id`         VARCHAR(64)  NOT NULL,
  `kind`       VARCHAR(32)  NOT NULL,
  `parameter`  VARCHAR(64)  NOT NULL,
  `label`      VARCHAR(255) NOT NULL DEFAULT '',
  `spec_min`   DOUBLE       NULL,
  `spec_max`   DOUBLE       NULL,
  `target`     DOUBLE       NULL,
  `unit`       VARCHAR(16)  NOT NULL DEFAULT '',
  `active`     TINYINT(1)   NOT NULL DEFAULT 1,
  `updated_at` VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_agm_cpa_specs_kind_parameter` (`kind`, `parameter`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_registry` (
  `id`                   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `discovered_at`        VARCHAR(40)  NOT NULL DEFAULT '',
  `model`                VARCHAR(64)  NOT NULL DEFAULT '',
  `vin`                  VARCHAR(64)  NOT NULL DEFAULT '',
  `found_by`             VARCHAR(64)  NOT NULL DEFAULT '',
  `description`          TEXT         NOT NULL,
  `defect_class`         VARCHAR(16)  NOT NULL DEFAULT '',
  `workshop`             VARCHAR(64)  NOT NULL DEFAULT '',
  `responsible`          VARCHAR(120) NOT NULL DEFAULT '',
  `status`               VARCHAR(32)  NOT NULL DEFAULT 'В работе',
  `closed_at`            VARCHAR(40)  NULL,
  `category_group`       VARCHAR(64)  NOT NULL DEFAULT '',
  `category_name`        VARCHAR(160) NOT NULL DEFAULT '',
  `source_document_id`   VARCHAR(80)  NULL,
  `source_defect_id`     VARCHAR(80)  NULL,
  `reaction_document_id` VARCHAR(80)  NULL,
  `photo_json`           LONGTEXT     NULL,
  `created_at`           VARCHAR(40)  NOT NULL,
  `updated_at`           VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agm_cpa_registry_date` (`discovered_at`, `status`),
  KEY `idx_agm_cpa_registry_model` (`model`, `defect_class`),
  KEY `idx_agm_cpa_registry_workshop` (`workshop`, `status`),
  -- Аналог частичного UNIQUE из SQLite: NULL-значения не конфликтуют.
  UNIQUE KEY `idx_agm_cpa_registry_source` (`source_document_id`, `source_defect_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_report_finalizations` (
  `report_id`      VARCHAR(80) NOT NULL,
  `finalized_at`   VARCHAR(40) NOT NULL,
  `reaction_count` INT         NOT NULL DEFAULT 0,
  PRIMARY KEY (`report_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_auto_reactions` (
  `source_document_id`   VARCHAR(80) NOT NULL,
  `source_defect_id`     VARCHAR(80) NOT NULL,
  `reaction_document_id` VARCHAR(80) NOT NULL,
  `registry_id`          BIGINT UNSIGNED NULL,
  `mail_queue_id`        VARCHAR(80) NULL,
  `created_at`           VARCHAR(40) NOT NULL,
  PRIMARY KEY (`source_document_id`, `source_defect_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_checklists` (
  `id`          VARCHAR(80)  NOT NULL,
  `audit_type`  VARCHAR(64)  NOT NULL,
  `model`       VARCHAR(32)  NOT NULL DEFAULT 'All',
  `name`        VARCHAR(255) NOT NULL,
  `version`     INT          NOT NULL DEFAULT 1,
  `source_file` VARCHAR(500) NOT NULL DEFAULT '',
  `items_json`  LONGTEXT     NOT NULL,
  `item_count`  INT          NOT NULL DEFAULT 0,
  `checksum`    VARCHAR(64)  NOT NULL DEFAULT '',
  `active`      TINYINT(1)   NOT NULL DEFAULT 1,
  `created_at`  VARCHAR(40)  NOT NULL,
  `updated_at`  VARCHAR(40)  NOT NULL,
  -- Замена частичного UNIQUE (audit_type, model) WHERE active = 1:
  -- у неактивных версий active_key = NULL, поэтому они не конфликтуют.
  `active_key`  VARCHAR(160)
    GENERATED ALWAYS AS (
      IF(`active` = 1, CONCAT(`audit_type`, ':', `model`), NULL)
    ) STORED,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_agm_cpa_checklists_active` (`active_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_service_files` (
  `id`            VARCHAR(80)  NOT NULL,
  `service_code`  VARCHAR(64)  NOT NULL,
  `service_title` VARCHAR(180) NOT NULL,
  `top_folder`    VARCHAR(255) NOT NULL,
  `relative_path` VARCHAR(512) NOT NULL,
  `file_name`     VARCHAR(255) NOT NULL,
  `extension`     VARCHAR(16)  NOT NULL,
  `size`          BIGINT UNSIGNED NOT NULL,
  `created_at`    VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_agm_cpa_service_files_path` (`service_code`, `relative_path`),
  KEY `idx_agm_cpa_service_files_service` (`service_code`, `relative_path`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_service_records` (
  `id`           VARCHAR(80)  NOT NULL,
  `service_code` VARCHAR(64)  NOT NULL,
  `form_code`    VARCHAR(64)  NOT NULL,
  `entry_date`   VARCHAR(40)  NOT NULL DEFAULT '',
  `model`        VARCHAR(64)  NOT NULL DEFAULT '',
  `vin`          VARCHAR(64)  NOT NULL DEFAULT '',
  `title`        VARCHAR(255) NOT NULL DEFAULT '',
  `payload_json` LONGTEXT     NOT NULL,
  `created_at`   VARCHAR(40)  NOT NULL,
  `updated_at`   VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agm_cpa_service_records_service` (`service_code`, `form_code`, `updated_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_checklist_runs` (
  `id`                VARCHAR(80)  NOT NULL,
  `checklist_id`      VARCHAR(80)  NOT NULL,
  `checklist_version` INT          NOT NULL DEFAULT 1,
  `audit_type`        VARCHAR(64)  NOT NULL,
  `model`             VARCHAR(64)  NOT NULL DEFAULT '',
  `vin`               VARCHAR(64)  NOT NULL DEFAULT '',
  `audit_date`        VARCHAR(40)  NOT NULL DEFAULT '',
  `auditor`           VARCHAR(120) NOT NULL DEFAULT '',
  `status`            VARCHAR(16)  NOT NULL DEFAULT 'draft',
  `result`            VARCHAR(16)  NOT NULL DEFAULT '',
  `ng_count`          INT          NOT NULL DEFAULT 0,
  `comment`           TEXT         NOT NULL,
  `answers_json`      LONGTEXT     NOT NULL,
  `created_at`        VARCHAR(40)  NOT NULL,
  `updated_at`        VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agm_cpa_checklist_runs_date` (`audit_date`, `audit_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_measurements` (
  `id`          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `kind`        VARCHAR(32)  NOT NULL,
  `parameter`   VARCHAR(32)  NOT NULL,
  `audit_date`  VARCHAR(32)  NOT NULL,
  `model`       VARCHAR(64)  NOT NULL DEFAULT '',
  `vin`         VARCHAR(64)  NOT NULL DEFAULT '',
  `auditor`     VARCHAR(120) NOT NULL DEFAULT '',
  `value`       DOUBLE       NOT NULL,
  `unit`        VARCHAR(16)  NOT NULL DEFAULT '',
  `note`        VARCHAR(500) NOT NULL DEFAULT '',
  `source_file` VARCHAR(255) NOT NULL DEFAULT '',
  `created_at`  VARCHAR(40)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_agm_cpa_measurements_point` (`kind`, `parameter`, `audit_date`, `vin`),
  KEY `idx_agm_cpa_measurements_kind` (`kind`, `parameter`, `audit_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_mail_queue` (
  `id`                  VARCHAR(80)  NOT NULL,
  `kind`                VARCHAR(32)  NOT NULL,
  `to_json`             LONGTEXT     NOT NULL,
  `cc_json`             LONGTEXT     NOT NULL,
  `subject`             VARCHAR(500) NOT NULL,
  `html`                LONGTEXT     NOT NULL,
  `text`                LONGTEXT     NOT NULL,
  `attachments_json`    LONGTEXT     NOT NULL,
  `status`              VARCHAR(16)  NOT NULL DEFAULT 'pending',
  `attempts`            INT          NOT NULL DEFAULT 0,
  `last_error`          VARCHAR(1000) NOT NULL DEFAULT '',
  `created_at`          VARCHAR(40)  NOT NULL,
  `updated_at`          VARCHAR(40)  NOT NULL,
  `sent_at`             VARCHAR(40)  NULL,
  `related_document_id` VARCHAR(80)  NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agm_cpa_mail_queue_status` (`status`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `agm_cpa_scheduled_runs` (
  `job`      VARCHAR(64)  NOT NULL,
  `run_date` VARCHAR(32)  NOT NULL,
  `ran_at`   VARCHAR(40)  NOT NULL,
  `status`   VARCHAR(32)  NOT NULL,
  `error`    VARCHAR(1000) NOT NULL DEFAULT '',
  PRIMARY KEY (`job`, `run_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
