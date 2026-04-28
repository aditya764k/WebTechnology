const router = require('express').Router();
const { getAll, getOne, create, update, remove, getMy, itemRules } = require('../controllers/foundController');
const auth   = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/',     getAll);
router.get('/me',   auth, getMy);
router.get('/:id',  getOne);
router.post('/',    auth, upload.single('image'), itemRules, create);
router.put('/:id',  auth, upload.single('image'), update);
router.delete('/:id', auth, remove);

module.exports = router;
