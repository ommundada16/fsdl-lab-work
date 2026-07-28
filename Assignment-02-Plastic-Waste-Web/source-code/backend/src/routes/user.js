const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { getProfile, updateProfile } = require('../controllers/userController');

router.use(protect);
router.get('/profile', getProfile);
router.put('/update', updateProfile);

module.exports = router;
