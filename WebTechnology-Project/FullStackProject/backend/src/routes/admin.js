const router = require('express').Router();
const { getDashboard, getUsers, deleteUser, getPendingMatches } = require('../controllers/adminController');
const auth        = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/roleMiddleware');

// All admin routes require JWT + admin role
router.use(auth, requireRole('admin'));

router.get('/dashboard',  getDashboard);
router.get('/users',      getUsers);
router.delete('/users/:id', deleteUser);
router.get('/matches',    getPendingMatches);

module.exports = router;
