const db = require('../config/db');

const Match = {
  async create({ lost_item_id, found_item_id, requested_by }) {
    // Prevent duplicate pending match requests
    const [existing] = await db.query(
      "SELECT id FROM matches WHERE lost_item_id=? AND found_item_id=? AND status='pending'",
      [lost_item_id, found_item_id]
    );
    if (existing.length) throw new Error('A pending match request already exists for this pair.');

    const [result] = await db.query(
      'INSERT INTO matches (lost_item_id, found_item_id, requested_by) VALUES (?, ?, ?)',
      [lost_item_id, found_item_id, requested_by]
    );
    return result.insertId;
  },

  async findById(id) {
    const [rows] = await db.query(
      `SELECT m.*,
        li.title AS lost_title, li.user_id AS lost_owner_id,
        fi.title AS found_title, fi.user_id AS found_owner_id,
        u.name AS requester_name
       FROM matches m
       JOIN lost_items  li ON li.id = m.lost_item_id
       JOIN found_items fi ON fi.id = m.found_item_id
       JOIN users       u  ON u.id  = m.requested_by
       WHERE m.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  async getByUser(userId) {
    const [rows] = await db.query(
      `SELECT m.*,
        li.title AS lost_title, li.category AS lost_category,
        fi.title AS found_title, fi.category AS found_category,
        u.name AS requester_name
       FROM matches m
       JOIN lost_items  li ON li.id = m.lost_item_id
       JOIN found_items fi ON fi.id = m.found_item_id
       JOIN users       u  ON u.id  = m.requested_by
       WHERE m.requested_by = ? OR li.user_id = ? OR fi.user_id = ?
       ORDER BY m.created_at DESC`,
      [userId, userId, userId]
    );
    return rows;
  },

  async getAll({ status, page = 1, limit = 20 }) {
    const conditions = status ? ['m.status = ?'] : [];
    const params     = status ? [status] : [];
    const where      = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset     = (page - 1) * limit;

    const [rows] = await db.query(
      `SELECT m.*,
        li.title AS lost_title,
        fi.title AS found_title,
        u.name AS requester_name, u.email AS requester_email
       FROM matches m
       JOIN lost_items  li ON li.id = m.lost_item_id
       JOIN found_items fi ON fi.id = m.found_item_id
       JOIN users       u  ON u.id  = m.requested_by
       ${where}
       ORDER BY m.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM matches m ${where}`,
      params
    );

    return { rows, total };
  },

  async updateStatus(id, { status, admin_note }) {
    const [result] = await db.query(
      'UPDATE matches SET status=?, admin_note=? WHERE id=?',
      [status, admin_note || null, id]
    );
    return result.affectedRows > 0;
  },

  async getStats() {
    const [[row]] = await db.query(
      `SELECT
        COUNT(*) AS total,
        SUM(status='pending')  AS pending_count,
        SUM(status='approved') AS approved_count,
        SUM(status='rejected') AS rejected_count
       FROM matches`
    );
    return row;
  },
};

module.exports = Match;
