const db = require('../config/db');

const FoundItem = {
  async getAll({ category, status, search, startDate, endDate, page = 1, limit = 12 }) {
    const conditions = [];
    const params = [];

    if (category)  { conditions.push('fi.category = ?');           params.push(category); }
    if (status)    { conditions.push('fi.status = ?');             params.push(status); }
    if (search)    { conditions.push('(fi.title LIKE ? OR fi.description LIKE ?)'); params.push(`%${search}%`, `%${search}%`); }
    if (startDate) { conditions.push('fi.date_found >= ?');        params.push(startDate); }
    if (endDate)   { conditions.push('fi.date_found <= ?');        params.push(endDate); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (page - 1) * limit;

    const [rows] = await db.query(
      `SELECT fi.*, u.name AS reporter_name, u.department AS reporter_department
       FROM found_items fi
       JOIN users u ON u.id = fi.user_id
       ${where}
       ORDER BY fi.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM found_items fi ${where}`,
      params
    );

    return { rows, total };
  },

  async findById(id) {
    const [rows] = await db.query(
      `SELECT fi.*, u.name AS reporter_name, u.email AS reporter_email, u.department AS reporter_department
       FROM found_items fi
       JOIN users u ON u.id = fi.user_id
       WHERE fi.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  async create({ user_id, title, description, category, location_found, date_found, image_url }) {
    const [result] = await db.query(
      'INSERT INTO found_items (user_id, title, description, category, location_found, date_found, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [user_id, title, description || null, category, location_found || null, date_found, image_url || null]
    );
    return result.insertId;
  },

  async update(id, { title, description, category, location_found, date_found, status, image_url }) {
    const [result] = await db.query(
      `UPDATE found_items
       SET title=COALESCE(?,title), description=COALESCE(?,description), category=COALESCE(?,category),
           location_found=COALESCE(?,location_found), date_found=COALESCE(?,date_found),
           status=COALESCE(?,status), image_url=COALESCE(?,image_url)
       WHERE id = ?`,
      [title, description, category, location_found, date_found, status, image_url, id]
    );
    return result.affectedRows > 0;
  },

  async softDelete(id) {
    const [result] = await db.query(
      "UPDATE found_items SET status='closed' WHERE id = ?",
      [id]
    );
    return result.affectedRows > 0;
  },

  async findByUser(userId) {
    const [rows] = await db.query(
      'SELECT * FROM found_items WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  },

  async getRecentItems(limit = 6) {
    const [rows] = await db.query(
      `SELECT fi.*, u.name AS reporter_name FROM found_items fi
       JOIN users u ON u.id = fi.user_id
       WHERE fi.status = 'available'
       ORDER BY fi.created_at DESC LIMIT ?`,
      [limit]
    );
    return rows;
  },

  async getStats() {
    const [[row]] = await db.query(
      `SELECT
        COUNT(*) AS total,
        SUM(status='available') AS available_count,
        SUM(status='claimed') AS claimed_count,
        SUM(status='closed') AS closed_count
       FROM found_items`
    );
    return row;
  },
};

module.exports = FoundItem;
