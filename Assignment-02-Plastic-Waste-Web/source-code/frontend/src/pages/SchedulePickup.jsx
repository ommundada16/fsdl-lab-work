import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { schedulePickup } from '../api';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiMapPin, FiCalendar, FiClock, FiMinus, FiPlus } from 'react-icons/fi';
import { GiRecycle } from 'react-icons/gi';

// Each waste type has its own coin rate per kg
const WASTE_TYPES = [
  {
    label: 'Plastic Bottles',
    desc: 'PET, HDPE, Clear plastic',
    icon: '🍶',
    coinsPerKg: 50,
    color: 'from-blue-400 to-blue-600',
    badge: 'bg-blue-100 text-blue-700',
  },
  {
    label: 'Bags',
    desc: 'LDPE, Carry bags, Multilayer',
    icon: '🛍️',
    coinsPerKg: 40,
    color: 'from-purple-400 to-purple-600',
    badge: 'bg-purple-100 text-purple-700',
  },
  {
    label: 'Mixed Waste',
    desc: 'Household plastic scraps',
    icon: '♻️',
    coinsPerKg: 30,
    color: 'from-gray-400 to-gray-600',
    badge: 'bg-gray-100 text-gray-700',
  },
  {
    label: 'E-Waste',
    desc: 'Electronics, cables, batteries',
    icon: '📱',
    coinsPerKg: 80,
    color: 'from-red-400 to-red-600',
    badge: 'bg-red-100 text-red-700',
  },
  {
    label: 'Paper',
    desc: 'Newspapers, cardboard, books',
    icon: '📦',
    coinsPerKg: 35,
    color: 'from-yellow-400 to-yellow-600',
    badge: 'bg-yellow-100 text-yellow-700',
  },
  {
    label: 'Metal',
    desc: 'Cans, foil, scrap metal',
    icon: '🥫',
    coinsPerKg: 60,
    color: 'from-green-400 to-green-600',
    badge: 'bg-green-100 text-green-700',
  },
];

const TIMES = ['10 AM', '2 PM', '5 PM'];
const MIN_KG = 0.5;
const MAX_KG = 100;
const STEP = 0.5;

export default function SchedulePickup() {
  const user = useAuthStore((s) => s.user);
  const [form, setForm] = useState({
    wasteType: '',
    scheduledDate: '',
    preferredTime: '',
    pickupAddress: user?.address || '',
  });
  const [weight, setWeight] = useState(1); // in kg
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const selectedType = WASTE_TYPES.find((w) => w.label === form.wasteType);
  const estimatedCoins = selectedType ? Math.round(weight * selectedType.coinsPerKg) : null;

  const adjustWeight = (delta) => {
    setWeight((prev) => {
      const next = Math.round((prev + delta) * 10) / 10;
      return Math.min(MAX_KG, Math.max(MIN_KG, next));
    });
  };

  const handleWeightInput = (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) setWeight(Math.min(MAX_KG, Math.max(MIN_KG, val)));
  };

  const validate = () => {
    const e = {};
    if (!form.wasteType) e.wasteType = 'Please select a waste category';
    if (!form.scheduledDate) e.scheduledDate = 'Please select a date';
    else {
      const d = new Date(form.scheduledDate);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (d < today) e.scheduledDate = 'Cannot select a past date';
    }
    if (!form.preferredTime) e.preferredTime = 'Please select a time slot';
    if (!form.pickupAddress.trim()) e.pickupAddress = 'Pickup address is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await schedulePickup({
        ...form,
        estimatedWeight: weight,
        coinsPerKg: selectedType?.coinsPerKg || 50,
      });
      toast.success('Pickup scheduled!');
      navigate(`/pickup/confirm/${res.data.pickup._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to schedule pickup');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Layout title="Schedule Pickup">
      <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Waste Category — shown first so rate is visible before weight */}
          <div className="card">
            <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
              <GiRecycle className="text-eco-green" /> Waste Category
            </h3>
            <p className="text-xs text-gray-400 mb-3">Select type to see your coins per kg rate</p>
            {errors.wasteType && <p className="text-red-500 text-xs mb-2">{errors.wasteType}</p>}
            <div className="space-y-2">
              {WASTE_TYPES.map((w) => {
                const isSelected = form.wasteType === w.label;
                return (
                  <button
                    key={w.label}
                    type="button"
                    onClick={() => { setForm({ ...form, wasteType: w.label }); setErrors({ ...errors, wasteType: '' }); }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                      isSelected
                        ? 'border-eco-green bg-primary-50'
                        : 'border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl">{w.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm">{w.label}</p>
                      <p className="text-xs text-gray-400">{w.desc}</p>
                    </div>
                    {/* Per-kg rate badge */}
                    <div className="flex flex-col items-end shrink-0">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${isSelected ? 'bg-eco-green text-white' : w.badge}`}>
                        🪙 {w.coinsPerKg}/kg
                      </span>
                      {isSelected && (
                        <span className="text-xs text-eco-green font-medium mt-0.5">Selected ✓</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weight Selector */}
          <div className="card">
            <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
              ⚖️ Estimated Weight (kg)
            </h3>
            <p className="text-xs text-gray-400 mb-4">
              How much plastic / waste are you giving for pickup?
            </p>

            {/* Stepper control */}
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => adjustWeight(-STEP)}
                disabled={weight <= MIN_KG}
                className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-eco-green hover:text-eco-green transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
              >
                <FiMinus className="text-lg" />
              </button>

              <div className="flex flex-col items-center">
                <input
                  type="number"
                  min={MIN_KG}
                  max={MAX_KG}
                  step={STEP}
                  value={weight}
                  onChange={handleWeightInput}
                  className="w-24 text-center text-3xl font-bold text-gray-800 border-b-2 border-eco-green bg-transparent outline-none pb-1"
                />
                <span className="text-sm text-gray-400 mt-1">kilograms</span>
              </div>

              <button
                type="button"
                onClick={() => adjustWeight(STEP)}
                disabled={weight >= MAX_KG}
                className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-eco-green hover:text-eco-green transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
              >
                <FiPlus className="text-lg" />
              </button>
            </div>

            {/* Quick weight presets */}
            <div className="flex gap-2 mt-4 justify-center flex-wrap">
              {[0.5, 1, 2, 5, 10, 20].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setWeight(preset)}
                  className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${
                    weight === preset
                      ? 'bg-eco-green border-eco-green text-white'
                      : 'border-gray-200 text-gray-500 hover:border-eco-green hover:text-eco-green'
                  }`}
                >
                  {preset} kg
                </button>
              ))}
            </div>
          </div>

          {/* Live Earnings Estimate — updates as user picks type & weight */}
          <div className={`rounded-2xl p-4 transition-all ${estimatedCoins !== null ? 'bg-eco-yellow' : 'bg-gray-100'}`}>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🪙</span>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Estimated Reward</p>
                {estimatedCoins !== null ? (
                  <>
                    <p className="text-2xl font-bold text-gray-800">
                      {estimatedCoins.toLocaleString()} coins
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {weight} kg × {selectedType.coinsPerKg} coins/kg ({selectedType.label})
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-gray-400 mt-1">
                    Select a waste type above to see your estimated coins
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Date Picker */}
          <div className="card">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FiCalendar className="text-eco-green" /> Select Date
            </h3>
            <input
              type="date"
              min={today}
              className={`input-field ${errors.scheduledDate ? 'border-red-400' : ''}`}
              value={form.scheduledDate}
              onChange={(e) => { setForm({ ...form, scheduledDate: e.target.value }); setErrors({ ...errors, scheduledDate: '' }); }}
            />
            {errors.scheduledDate && <p className="text-red-500 text-xs mt-1">{errors.scheduledDate}</p>}
          </div>

          {/* Time Slots */}
          <div className="card">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FiClock className="text-eco-green" /> Preferred Time
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {TIMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => { setForm({ ...form, preferredTime: t }); setErrors({ ...errors, preferredTime: '' }); }}
                  className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all ${
                    form.preferredTime === t
                      ? 'border-eco-green bg-eco-green text-white'
                      : 'border-gray-200 text-gray-600 hover:border-eco-green'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {errors.preferredTime && <p className="text-red-500 text-xs mt-1">{errors.preferredTime}</p>}
          </div>

          {/* Address */}
          <div className="card">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FiMapPin className="text-eco-green" /> Pickup Address
            </h3>
            <textarea
              className={`input-field resize-none ${errors.pickupAddress ? 'border-red-400' : ''}`}
              rows={2}
              placeholder="Enter pickup address"
              value={form.pickupAddress}
              onChange={(e) => { setForm({ ...form, pickupAddress: e.target.value }); setErrors({ ...errors, pickupAddress: '' }); }}
            />
            {errors.pickupAddress && <p className="text-red-500 text-xs mt-1">{errors.pickupAddress}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full text-base py-4">
            {loading ? 'Scheduling...' : `📅 Confirm Pickup${estimatedCoins ? ` · Earn ~${estimatedCoins} 🪙` : ''}`}
          </button>
        </form>
      </div>
    </Layout>
  );
}
