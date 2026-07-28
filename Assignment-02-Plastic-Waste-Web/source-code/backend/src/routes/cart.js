const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { getCart, addToCart, removeFromCart, redeemCart } = require('../controllers/cartController');

router.use(protect);
router.get('/', getCart);
router.post('/', addToCart);
router.post('/redeem', redeemCart);
router.delete('/:id', removeFromCart);

module.exports = router;
