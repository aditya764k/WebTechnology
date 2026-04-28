const db = require('../config/db');

const Notification = {
  async create({ user_id, message, type }) {
    const [result] = await db.query(
      'INSERT INTO notifications (user_id, message, type) VALUES (?, ?, ?)',
      [user_id, message, type]
    );
    return result.insertId;
  },

  async getByUser(userId) {
    const [rows] = await db.query(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
      [userId]
    );
    return rows;
  },

  async markRead(id, userId) {
    const [result] = await db.query(
      'UPDATE notifications SET is_read=TRUE WHERE id=? AND user_id=?',
      [id, userId]
    );
    return result.affectedRows > 0;
  },

  async markAllRead(userId) {
    await db.query(
      'UPDATE notifications SET is_read=TRUE WHERE user_id=?',
      [userId]
    );
  },

  async getUnreadCount(userId) {
    const [[{ count }]] = await db.query(
      'SELECT COUNT(*) AS count FROM notifications WHERE user_id=? AND is_read=FALSE',
      [userId]
    );
    return count;
  },
};

module.exports = Notification;
