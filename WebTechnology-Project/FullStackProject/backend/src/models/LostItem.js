const db = require('../config/db');

const LostItem = {
  /**
   * Get paginated list with optional filters.
   * @param {object} filters - { category, status, search, startDate, endDate, page, limit }
   */
  async getAll({ category, status, search, startDate, endDate, page = 1, limit = 12 }) {
    const conditions = ['li.status != ?'];
    const params = ['closed_deleted']; // placeholder so array is never empty

    // We want to show 'closed' items too (soft-delete just sets status)
    // Reset: no default filter except admin may pass status
    conditions.length = 0;
    params.length = 0;

    if (category)  { conditions.push('li.category = ?');          params.push(category); }
    if (status)    { conditions.push('li.status = ?');            params.push(status); }
    if (search)    { conditions.push('(li.title LIKE ? OR li.description LIKE ?)'); params.push(`%${search}%`, `%${search}%`); }
    if (startDate) { conditions.push('li.date_lost >= ?');        params.push(startDate); }
    if (endDate)   { conditions.push('li.date_lost <= ?');        params.push(endDate); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (page - 1) * limit;

    const [rows] = await db.query(
      `SELECT li.*, u.name AS reporter_name, u.department AS reporter_department
       FROM lost_items li
       JOIN users u ON u.id = li.user_id
       ${where}
       ORDER BY li.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM lost_items li ${where}`,
      params
    );

    return { rows, total };
  },

  async findById(id) {
    const [rows] = await db.query(
      `SELECT li.*, u.name AS reporter_name, u.email AS reporter_email, u.department AS reporter_department
       FROM lost_items li
       JOIN users u ON u.id = li.user_id
       WHERE li.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  async create({ user_id, title, description, category, location_lost, date_lost, image_url }) {
    const [result] = await db.query(
      'INSERT INTO lost_items (user_id, title, description, category, location_lost, date_lost, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [user_id, title, description || null, category, location_lost || null, date_lost, image_url || null]
    );
    return result.insertId;
  },

  async update(id, { title, description, category, location_lost, date_lost, status, image_url }) {
    const [result] = await db.query(
      `UPDATE lost_items
       SET title=COALESCE(?,title), description=COALESCE(?,description), category=COALESCE(?,category),
           location_lost=COALESCE(?,location_lost), date_lost=COALESCE(?,date_lost),
           status=COALESCE(?,status), image_url=COALESCE(?,image_url)
       WHERE id = ?`,
      [title, description, category, location_lost, date_lost, status, image_url, id]
    );
    return result.affectedRows > 0;
  },

  // Soft delete: set status to 'closed'
  async softDelete(id) {
    const [result] = await db.query(
      "UPDATE lost_items SET status='closed' WHERE id = ?",
      [id]
    );
    return result.affectedRows > 0;
  },

  async findByUser(userId) {
    const [rows] = await db.query(
      'SELECT * FROM lost_items WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  },

  async getStats() {
    const [[row]] = await db.query(
      `SELECT
        COUNT(*) AS total,
        SUM(status='open') AS open_count,
        SUM(status='matched') AS matched_count,
        SUM(status='closed') AS closed_count
       FROM lost_items`
    );
    return row;
  },
};

module.exports = LostItem;
