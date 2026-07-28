const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    coinsRequired: { type: Number, required: true },
    stock: { type: Number, required: true, default: 100 },
    image: { type: String, default: '' },
    category: {
      type: String,
      enum: ['Daily Essentials', 'Eco Products', 'Vouchers'],
      default: 'Eco Products',
    },
    impactDetails: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
