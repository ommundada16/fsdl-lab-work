const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        coinsRequired: Number,
        quantity: { type: Number, default: 1 },
      },
    ],
    totalCoins: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'delivered'], default: 'confirmed' },
    transactionId: { type: String, unique: true },
  },
  { timestamps: true }
);

orderSchema.pre('save', function (next) {
  if (!this.transactionId) {
    this.transactionId = 'TXN' + Date.now().toString(36).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
