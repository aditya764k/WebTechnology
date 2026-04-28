const router = require('express').Router();
const cookieParser = require('cookie-parser');
const { register, login, refreshToken, logout, me, registerRules, loginRules } = require('../controllers/authController');
const auth = require('../middlewares/authMiddleware');

router.post('/register', registerRules, register);
router.post('/login',    loginRules,    login);
router.post('/refresh',                 refreshToken);
router.post('/logout',                  logout);
router.get('/me',       auth,           me);

module.exports = router;
