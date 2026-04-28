const router = require('express').Router();
const { getNotifications, markRead, markAllRead } = require('../controllers/notificationController');
const auth = require('../middlewares/authMiddleware');

router.get('/',               auth, getNotifications);
router.put('/read-all',       auth, markAllRead);
router.put('/:id/read',       auth, markRead);

module.exports = router;
