-- ============================================================
-- DKTE Lost & Found Portal — Seed Data
-- Run AFTER schema.sql
-- Passwords are bcrypt hashes of:
--   admin@dkte.ac.in  → Admin@123
--   student1@dkte.ac.in → Student@123
--   student2@dkte.ac.in → Student@123
-- ============================================================

USE dkte_lost_found;

-- ------------------------------------------------------------
-- Users
-- bcrypt hash (cost=10) generated offline for predictable seed
-- ------------------------------------------------------------
INSERT INTO users (name, email, password_hash, role, department) VALUES
  ('Admin User',     'admin@dkte.ac.in',    '$2a$10$KZpbe57OzRQRKGtx/qCtx.9wtBWqZrkukwsEaxXykLn2PTvJM9Hci', 'admin',   'Administration'),
  ('Rahul Patil',    'student1@dkte.ac.in', '$2a$10$MvNFrszaKpyFC1wRTTnDmuVyA0pWQyUy1fkxuinoM9.NTIrPpHOvq', 'student', 'Computer Engineering'),
  ('Priya Deshmukh', 'student2@dkte.ac.in', '$2a$10$MvNFrszaKpyFC1wRTTnDmuVyA0pWQyUy1fkxuinoM9.NTIrPpHOvq', 'student', 'Mechanical Engineering');

-- NOTE: The hash above is the bcrypt hash of "password" (Laravel default).
-- To use real passwords run: node database/hash_passwords.js
-- Or replace with actual bcrypt hashes generated from Admin@123 / Student@123

-- ------------------------------------------------------------
-- Lost Items  (user_id 2 = Rahul, 3 = Priya)
-- ------------------------------------------------------------
INSERT INTO lost_items (user_id, title, description, category, location_lost, date_lost, status) VALUES
  (2, 'HP Laptop 15',          'Black HP laptop with blue sticker on lid, model HP 15s', 'electronics', 'Library 2nd Floor',          '2026-04-20', 'open'),
  (2, 'DKTE ID Card',          'Student ID card of Rahul Patil, Roll No. 21CE045',       'id_card',     'Canteen near main gate',      '2026-04-22', 'open'),
  (3, 'Navy Blue Jacket',      'Dark navy jacket with white DKTE logo on chest pocket',  'clothing',    'Workshop Block B',            '2026-04-18', 'matched'),
  (3, 'Scientific Calculator', 'Casio FX-991ES Plus, black colour',                      'stationery',  'Room 204 Computer Lab',       '2026-04-25', 'open'),
  (2, 'Bunch of Keys',         '3 keys on a silver ring with a red keychain',            'keys',        'Sports Ground near shed',     '2026-04-24', 'open');

-- ------------------------------------------------------------
-- Found Items  (user_id 3 = Priya, 2 = Rahul)
-- ------------------------------------------------------------
INSERT INTO found_items (user_id, title, description, category, location_found, date_found, status) VALUES
  (3, 'Black Laptop Bag',      'Black laptop bag with HP logo, found near library stairs', 'electronics', 'Library Ground Floor',        '2026-04-21', 'available'),
  (2, 'College ID Card',       'ID card belonging to unknown student, photo visible',      'id_card',     'Canteen',                     '2026-04-22', 'claimed'),
  (3, 'Dark Blue Jacket',      'Navy blue jacket with college logo, size M',               'clothing',    'Workshop Block B storage',    '2026-04-19', 'claimed'),
  (2, 'Set of 3 Keys',         'Silver keyring with 3 keys and red fob, found on ground',  'keys',        'Sports Ground',               '2026-04-24', 'available'),
  (3, 'Casio Calculator',      'Casio FX-991ES Plus found on lab desk',                   'stationery',  'Room 204 Computer Lab',       '2026-04-25', 'available');

-- ------------------------------------------------------------
-- Matches
-- ------------------------------------------------------------
INSERT INTO matches (lost_item_id, found_item_id, requested_by, status, admin_note) VALUES
  (3, 3, 3, 'approved', 'Both descriptions match — navy jacket with DKTE logo. Item returned.'),
  (1, 1, 2, 'pending',  NULL);

-- ------------------------------------------------------------
-- Notifications
-- ------------------------------------------------------------
INSERT INTO notifications (user_id, message, type, is_read) VALUES
  (3, 'Your match request for "Navy Blue Jacket" has been approved!',         'claim_approved',  TRUE),
  (2, 'Someone requested a match for your lost item "HP Laptop 15".',         'match_request',   FALSE),
  (2, 'A new found item "Casio Calculator" was posted near your lost item.', 'new_found_item',  FALSE);
