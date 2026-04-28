-- ============================================================
-- DKTE Lost & Found Portal — Database Schema
-- MySQL 8.0+
-- ============================================================

CREATE DATABASE IF NOT EXISTS dkte_lost_found CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dkte_lost_found;

-- ------------------------------------------------------------
-- 1. Users
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100)  NOT NULL,
  email         VARCHAR(150)  NOT NULL UNIQUE,
  password_hash VARCHAR(255)  NOT NULL,
  role          ENUM('student','staff','admin') NOT NULL DEFAULT 'student',
  department    VARCHAR(100)  DEFAULT NULL,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_role  (role)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 2. Lost Items
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS lost_items (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id        INT UNSIGNED NOT NULL,
  title          VARCHAR(200) NOT NULL,
  description    TEXT         DEFAULT NULL,
  category       ENUM('electronics','clothing','stationery','id_card','keys','other') NOT NULL DEFAULT 'other',
  location_lost  VARCHAR(200) DEFAULT NULL,
  date_lost      DATE         NOT NULL,
  status         ENUM('open','matched','closed') NOT NULL DEFAULT 'open',
  image_url      VARCHAR(500) DEFAULT NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_lost_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_lost_user     (user_id),
  INDEX idx_lost_status   (status),
  INDEX idx_lost_category (category),
  INDEX idx_lost_date     (date_lost)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 3. Found Items
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS found_items (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id        INT UNSIGNED NOT NULL,
  title          VARCHAR(200) NOT NULL,
  description    TEXT         DEFAULT NULL,
  category       ENUM('electronics','clothing','stationery','id_card','keys','other') NOT NULL DEFAULT 'other',
  location_found VARCHAR(200) DEFAULT NULL,
  date_found     DATE         NOT NULL,
  status         ENUM('available','claimed','closed') NOT NULL DEFAULT 'available',
  image_url      VARCHAR(500) DEFAULT NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_found_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_found_user     (user_id),
  INDEX idx_found_status   (status),
  INDEX idx_found_category (category),
  INDEX idx_found_date     (date_found)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 4. Matches
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS matches (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  lost_item_id   INT UNSIGNED NOT NULL,
  found_item_id  INT UNSIGNED NOT NULL,
  requested_by   INT UNSIGNED NOT NULL,
  status         ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  admin_note     TEXT         DEFAULT NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_match_lost  FOREIGN KEY (lost_item_id)  REFERENCES lost_items(id)  ON DELETE CASCADE,
  CONSTRAINT fk_match_found FOREIGN KEY (found_item_id) REFERENCES found_items(id) ON DELETE CASCADE,
  CONSTRAINT fk_match_user  FOREIGN KEY (requested_by)  REFERENCES users(id)       ON DELETE CASCADE,
  INDEX idx_match_lost     (lost_item_id),
  INDEX idx_match_found    (found_item_id),
  INDEX idx_match_requester(requested_by),
  INDEX idx_match_status   (status)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 5. Notifications
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    INT UNSIGNED NOT NULL,
  message    TEXT         NOT NULL,
  type       ENUM('match_request','claim_approved','new_found_item') NOT NULL,
  is_read    BOOLEAN      NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notif_user    (user_id),
  INDEX idx_notif_is_read (is_read)
) ENGINE=InnoDB;
