const Notification = require('../models/Notification');

// GET /api/notifications
async function getNotifications(req, res, next) {
  try {
    const notifications = await Notification.getByUser(req.user.id);
    const unreadCount   = await Notification.getUnreadCount(req.user.id);
    return res.json({ success: true, data: notifications, unreadCount });
  } catch (err) {
    next(err);
  }
}

// PUT /api/notifications/:id/read
async function markRead(req, res, next) {
  try {
    const updated = await Notification.markRead(req.params.id, req.user.id);
    if (!updated) return res.status(404).json({ success: false, message: 'Notification not found.' });
    return res.json({ success: true, message: 'Notification marked as read.' });
  } catch (err) {
    next(err);
  }
}

// PUT /api/notifications/read-all
async function markAllRead(req, res, next) {
  try {
    await Notification.markAllRead(req.user.id);
    return res.json({ success: true, message: 'All notifications marked as read.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getNotifications, markRead, markAllRead };
