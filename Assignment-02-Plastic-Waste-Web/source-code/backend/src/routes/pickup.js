const router = require('express').Router();
const { protect } = require('../middleware/auth');
const {
  schedulePickup,
  getUserPickups,
  getPickupById,
  updatePickupStatus,
} = require('../controllers/pickupController');

router.use(protect);
router.post('/schedule', schedulePickup);
router.get('/user', getUserPickups);
router.get('/:id', getPickupById);
router.put('/:id/status', updatePickupStatus);

module.exports = router;
