const User = require('../models/User');
const Order = require('../models/Order');
const Pickup = require('../models/Pickup');

// GET /api/user/profile
const getProfile = async (req, res, next) => {
  try {
    const user = req.user;
    const recentPickups = await Pickup.find({ userId: user._id }).sort({ createdAt: -1 }).limit(5);
    const recentOrders = await Order.find({ userId: user._id }).sort({ createdAt: -1 }).limit(5);
    res.json({ success: true, user, recentPickups, recentOrders });
  } catch (err) {
    next(err);
  }
};

// PUT /api/user/update
const updateProfile = async (req, res, next) => {
  try {
    const { name, address } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ success: false, message: 'Name cannot be empty' });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name: name.trim(), address: address?.trim() || req.user.address },
      { new: true, runValidators: true }
    ).select('-otp -otpExpiry');

    res.json({ success: true, message: 'Profile updated', user });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile };
