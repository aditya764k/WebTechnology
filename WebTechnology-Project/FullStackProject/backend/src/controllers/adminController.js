const db = require('../config/db');
const LostItem = require('../models/LostItem');
const FoundItem = require('../models/FoundItem');
const Match = require('../models/Match');
const User = require('../models/User');
const { paginationMeta } = require('../utils/helpers');

// GET /api/admin/dashboard
async function getDashboard(req, res, next) {
  try {
    const [lostStats, foundStats, matchStats] = await Promise.all([
      LostItem.getStats(),
      FoundItem.getStats(),
      Match.getStats(),
    ]);

    // Recent activity (last 10 events across both tables)
    const [recentLost] = await db.query(
      `SELECT 'lost' AS type, title, created_at FROM lost_items ORDER BY created_at DESC LIMIT 5`
    );
    const [recentFound] = await db.query(
      `SELECT 'found' AS type, title, created_at FROM found_items ORDER BY created_at DESC LIMIT 5`
    );
    const recentActivity = [...recentLost, ...recentFound]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 10);

    return res.json({
      success: true,
      data: {
        lostStats,
        foundStats,
        matchStats,
        recentActivity,
      },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/users
async function getUsers(req, res, next) {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 20);
    const { rows, total } = await User.getAll({ page, limit });
    return res.json({ success: true, data: rows, pagination: paginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/admin/users/:id
async function deleteUser(req, res, next) {
  try {
    if (parseInt(req.params.id) === req.user.id) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own admin account.' });
    }
    const deleted = await User.deleteById(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'User not found.' });
    return res.json({ success: true, message: 'User deleted.' });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/matches  (all pending matches)
async function getPendingMatches(req, res, next) {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 20);
    const { rows, total } = await Match.getAll({ status: req.query.status || 'pending', page, limit });
    return res.json({ success: true, data: rows, pagination: paginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboard, getUsers, deleteUser, getPendingMatches };
