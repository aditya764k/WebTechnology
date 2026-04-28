const router = require('express').Router();
const { requestMatch, getMatches, updateMatch, matchRules } = require('../controllers/matchController');
const auth        = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/roleMiddleware');

router.post('/',    auth, matchRules, requestMatch);
router.get('/',     auth, getMatches);
router.put('/:id',  auth, requireRole('admin'), updateMatch);

module.exports = router;
