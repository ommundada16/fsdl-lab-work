const mongoose = require('mongoose');

const pickupSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    wasteType: {
      type: String,
      required: true,
      enum: ['Plastic Bottles', 'Bags', 'Mixed Waste', 'E-Waste', 'Paper', 'Metal'],
    },
    scheduledDate: { type: Date, required: true },
    preferredTime: { type: String, required: true, enum: ['10 AM', '2 PM', '5 PM'] },
    pickupAddress: { type: String, required: true },
    estimatedWeight: { type: Number, default: 1 }, // kg, declared at scheduling
    coinsPerKg: { type: Number, default: 50 },     // rate used for calculation
    status: {
      type: String,
      enum: ['requested', 'assigned', 'on_the_way', 'completed', 'cancelled'],
      default: 'requested',
    },
    pickupId: { type: String, unique: true },
    weight: { type: Number, default: 0 }, // kg, confirmed on completion
    earnings: { type: Number, default: 0 }, // coins earned
    driverName: { type: String, default: 'Rajesh Kumar' },
    driverRating: { type: Number, default: 4.9 },
  },
  { timestamps: true }
);

// Auto-generate pickup ID
pickupSchema.pre('save', function (next) {
  if (!this.pickupId) {
    this.pickupId = 'PC' + Math.floor(10000 + Math.random() * 90000);
  }
  next();
});

module.exports = mongoose.model('Pickup', pickupSchema);
