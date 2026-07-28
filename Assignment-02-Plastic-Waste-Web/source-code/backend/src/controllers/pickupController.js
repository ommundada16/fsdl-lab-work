const Pickup = require('../models/Pickup');
const User = require('../models/User');

// POST /api/pickup/schedule
const schedulePickup = async (req, res, next) => {
  try {
    const { wasteType, scheduledDate, preferredTime, pickupAddress, estimatedWeight, coinsPerKg } = req.body;

    if (!wasteType) return res.status(400).json({ success: false, message: 'Please select a waste category' });
    if (!scheduledDate) return res.status(400).json({ success: false, message: 'Please select a date' });
    if (!preferredTime) return res.status(400).json({ success: false, message: 'Please select a preferred time' });
    if (!pickupAddress || !pickupAddress.trim()) return res.status(400).json({ success: false, message: 'Pickup address is required' });

    const dateObj = new Date(scheduledDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dateObj < today) return res.status(400).json({ success: false, message: 'Cannot schedule a pickup for a past date' });

    const pickup = await Pickup.create({
      userId: req.user._id,
      wasteType,
      scheduledDate: dateObj,
      preferredTime,
      pickupAddress: pickupAddress.trim(),
      estimatedWeight: estimatedWeight || 1,
      coinsPerKg: coinsPerKg || 50,
    });

    res.status(201).json({ success: true, message: 'Pickup scheduled successfully', pickup });
  } catch (err) {
    next(err);
  }
};

// GET /api/pickup/user
const getUserPickups = async (req, res, next) => {
  try {
    const pickups = await Pickup.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, pickups });
  } catch (err) {
    next(err);
  }
};

// GET /api/pickup/:id
const getPickupById = async (req, res, next) => {
  try {
    const pickup = await Pickup.findOne({ _id: req.params.id, userId: req.user._id });
    if (!pickup) return res.status(404).json({ success: false, message: 'Pickup not found' });
    res.json({ success: true, pickup });
  } catch (err) {
    next(err);
  }
};

// PUT /api/pickup/:id/status  (admin / demo use)
const updatePickupStatus = async (req, res, next) => {
  try {
    const { status, weight } = req.body;
    const validStatuses = ['requested', 'assigned', 'on_the_way', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });

    const pickup = await Pickup.findById(req.params.id);
    if (!pickup) return res.status(404).json({ success: false, message: 'Pickup not found' });

    pickup.status = status;

    if (status === 'completed') {
      const confirmedWeight = weight || pickup.estimatedWeight || 1;
      const rate = pickup.coinsPerKg || 50;
      const coins = Math.round(confirmedWeight * rate);
      pickup.weight = confirmedWeight;
      pickup.earnings = coins;
      // Credit coins & stats to user
      await User.findByIdAndUpdate(pickup.userId, {
        $inc: { coins, totalWaste: confirmedWeight, pickupsCompleted: 1 },
      });
    }

    await pickup.save();
    res.json({ success: true, message: 'Status updated', pickup });
  } catch (err) {
    next(err);
  }
};

module.exports = { schedulePickup, getUserPickups, getPickupById, updatePickupStatus };
