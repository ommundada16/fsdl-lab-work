const router = require('express').Router();
const { getProducts, getProductById } = require('../controllers/productsController');

router.get('/', getProducts);
router.get('/:id', getProductById);

module.exports = router;
