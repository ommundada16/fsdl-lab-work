const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, unique: true, trim: true },
    address: { type: String, trim: true, default: '' },
    coins: { type: Number, default: 0 },
    totalWaste: { type: Number, default: 0 }, // in kg
    pickupsCompleted: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpiry: { type: Date },
    referralCode: { type: String, unique: true },
    referredBy: { type: String, default: null },
    tier: { type: String, enum: ['Bronze', 'Silver', 'Gold', 'Eco Guardian'], default: 'Bronze' },
  },
  { timestamps: true }
);

// Generate referral code before save
userSchema.pre('save', function (next) {
  if (!this.referralCode) {
    this.referralCode = 'ECO' + Math.random().toString(36).substr(2, 6).toUpperCase();
  }
  // Auto tier
  if (this.coins >= 5000) this.tier = 'Eco Guardian';
  else if (this.coins >= 2000) this.tier = 'Gold';
  else if (this.coins >= 500) this.tier = 'Silver';
  else this.tier = 'Bronze';
  next();
});

module.exports = mongoose.model('User', userSchema);
