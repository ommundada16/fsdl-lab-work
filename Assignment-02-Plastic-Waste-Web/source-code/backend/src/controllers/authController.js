const User = require('../models/User');
const jwt = require('jsonwebtoken');

const MOCK_OTP = '123456';

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

// POST /api/auth/signup
const signup = async (req, res, next) => {
  try {
    const { name, mobile, address } = req.body;

    // Validations
    if (!name || !name.trim()) return res.status(400).json({ success: false, message: 'Name is required' });
    if (!mobile || !mobile.trim()) return res.status(400).json({ success: false, message: 'Mobile number is required' });
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) return res.status(400).json({ success: false, message: 'Enter a valid 10-digit Indian mobile number' });

    const existingUser = await User.findOne({ mobile: mobile.trim() });
    if (existingUser && existingUser.isVerified) {
      return res.status(400).json({ success: false, message: 'Mobile number already registered. Please login.' });
    }

    // Upsert unverified user
    let user = existingUser || new User({ name: name.trim(), mobile: mobile.trim(), address: address?.trim() || '' });
    user.name = name.trim();
    user.address = address?.trim() || '';
    user.otp = MOCK_OTP; // In production: generate random OTP & send via SMS
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 mins
    user.isVerified = false;
    await user.save();

    // In real app: send SMS here. We return OTP in dev mode.
    res.status(200).json({
      success: true,
      message: 'OTP sent to your mobile number',
      mobile: mobile.trim(),
      devOtp: MOCK_OTP, // remove in production
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { mobile } = req.body;
    if (!mobile || !mobile.trim()) return res.status(400).json({ success: false, message: 'Mobile number is required' });
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) return res.status(400).json({ success: false, message: 'Enter a valid 10-digit mobile number' });

    const user = await User.findOne({ mobile: mobile.trim(), isVerified: true });
    if (!user) return res.status(404).json({ success: false, message: 'No account found with this number. Please sign up.' });

    user.otp = MOCK_OTP;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'OTP sent to your mobile number',
      mobile: mobile.trim(),
      devOtp: MOCK_OTP,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/verify-otp
const verifyOtp = async (req, res, next) => {
  try {
    const { mobile, otp } = req.body;
    if (!mobile || !otp) return res.status(400).json({ success: false, message: 'Mobile and OTP are required' });

    const user = await User.findOne({ mobile: mobile.trim() });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    if (user.otp !== otp.trim()) return res.status(400).json({ success: false, message: 'Invalid OTP. Please try again.' });
    if (!user.otpExpiry || user.otpExpiry < new Date()) return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    const token = generateToken(user._id);
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        address: user.address,
        coins: user.coins,
        totalWaste: user.totalWaste,
        pickupsCompleted: user.pickupsCompleted,
        tier: user.tier,
        referralCode: user.referralCode,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { signup, login, verifyOtp };
