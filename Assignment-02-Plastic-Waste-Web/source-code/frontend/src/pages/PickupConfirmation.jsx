import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { getPickupById } from '../api';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { GiRecycle } from 'react-icons/gi';

export default function PickupConfirmation() {
  const { id } = useParams();
  const [pickup, setPickup] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getPickupById(id)
      .then((res) => setPickup(res.data.pickup))
      .catch(() => navigate('/dashboard'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <Layout title="Pickup Confirmed">
      <div className="max-w-lg mx-auto space-y-4">
        {[1, 2, 3].map(i => <div key={i} className="skeleton h-20 w-full" />)}
      </div>
    </Layout>
  );

  return (
    <Layout title="Pickup Confirmed">
      <div className="max-w-lg mx-auto space-y-5 animate-slide-up">
        {/* Success header */}
        <div className="bg-gradient-to-br from-eco-green to-eco-dark rounded-3xl p-8 text-white text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✅</span>
          </div>
          <p className="text-primary-200 text-sm uppercase font-medium">Status: Confirmed</p>
          <h2 className="text-2xl font-bold mt-1">Pickup Confirmed</h2>
          <p className="text-primary-200 text-sm mt-2">Your request has been booked. Our collector will arrive as scheduled.</p>
        </div>

        {/* Pickup ID */}
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 uppercase font-medium">Pickup ID</p>
            <p className="text-xl font-bold text-gray-800 mt-1">#{pickup?.pickupId}</p>
          </div>
          <GiRecycle className="text-4xl text-eco-green opacity-30" />
        </div>

        {/* Earnings estimate */}
        <div className="bg-eco-yellow rounded-2xl p-4">
          <p className="text-xs text-gray-500 uppercase font-medium">Est. Earnings</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">
            🪙 {pickup?.estimatedWeight && pickup?.coinsPerKg
              ? `${Math.round(pickup.estimatedWeight * pickup.coinsPerKg).toLocaleString()} coins`
              : '30–80 coins/kg'}
          </p>
          {pickup?.estimatedWeight && pickup?.coinsPerKg && (
            <p className="text-xs text-gray-500 mt-1">
              {pickup.estimatedWeight} kg × {pickup.coinsPerKg} coins/kg · credited on completion
            </p>
          )}
        </div>

        {/* Schedule info */}
        <div className="card space-y-3">
          <div className="flex items-center gap-3">
            <FiCalendar className="text-eco-green text-xl" />
            <div>
              <p className="text-xs text-gray-400 uppercase font-medium">Scheduled For</p>
              <p className="font-semibold text-gray-800">
                {new Date(pickup?.scheduledDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} · {pickup?.preferredTime}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiMapPin className="text-eco-green text-xl" />
            <div>
              <p className="text-xs text-gray-400 uppercase font-medium">Pickup Address</p>
              <p className="font-semibold text-gray-800">{pickup?.pickupAddress}</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate(`/tracking/${pickup?._id}`)}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          📍 Track Pickup
        </button>
        <button onClick={() => navigate('/dashboard')} className="btn-outline w-full">
          Back to Home
        </button>
        <p className="text-center text-gray-400 text-xs italic">*The Earth is waiting for your first pickup*</p>
      </div>
    </Layout>
  );
}
