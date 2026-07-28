const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

// GET /api/cart
const getCart = async (req, res, next) => {
  try {
    const items = await CartItem.find({ userId: req.user._id }).populate('productId');
    res.json({ success: true, items });
  } catch (err) {
    next(err);
  }
};

// POST /api/cart
const addToCart = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ success: false, message: 'Product ID is required' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    if (product.stock <= 0) return res.status(400).json({ success: false, message: 'Product is out of stock' });

    // Prevent duplicate — just return success if already in cart
    const existing = await CartItem.findOne({ userId: req.user._id, productId });
    if (existing) return res.status(400).json({ success: false, message: 'Item already in cart' });

    const item = await CartItem.create({ userId: req.user._id, productId });
    await item.populate('productId');
    res.status(201).json({ success: true, message: 'Added to cart', item });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/cart/:id
const removeFromCart = async (req, res, next) => {
  try {
    const item = await CartItem.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!item) return res.status(404).json({ success: false, message: 'Cart item not found' });
    res.json({ success: true, message: 'Removed from cart' });
  } catch (err) {
    next(err);
  }
};

// POST /api/cart/redeem
const redeemCart = async (req, res, next) => {
  try {
    const items = await CartItem.find({ userId: req.user._id }).populate('productId');
    if (items.length === 0) return res.status(400).json({ success: false, message: 'Your cart is empty' });

    const totalCoins = items.reduce((sum, i) => sum + i.productId.coinsRequired * i.quantity, 0);
    const user = await User.findById(req.user._id);
    if (user.coins < totalCoins) {
      return res.status(400).json({ success: false, message: `Not enough coins. You need ${totalCoins} coins but have ${user.coins}.` });
    }

    // Check stock & deduct
    for (const item of items) {
      if (item.productId.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `${item.productId.name} is out of stock` });
      }
    }

    // Create order
    const order = await Order.create({
      userId: user._id,
      items: items.map((i) => ({
        productId: i.productId._id,
        name: i.productId.name,
        coinsRequired: i.productId.coinsRequired,
        quantity: i.quantity,
      })),
      totalCoins,
    });

    // Deduct coins, reduce stock, clear cart
    user.coins -= totalCoins;
    await user.save();
    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
    }
    await CartItem.deleteMany({ userId: user._id });

    res.json({ success: true, message: 'Redeemed successfully!', order, remainingCoins: user.coins });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, removeFromCart, redeemCart };
