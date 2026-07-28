import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { getPickupById, getUserPickups, updatePickupStatus, getProfile } from '../api';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiPhone } from 'react-icons/fi';

const STEPS = [
  { key: 'requested', label: 'Requested', desc: 'Your recycling pickup request was received' },
  { key: 'assigned', label: 'Assigned', desc: 'A collector has been assigned to your location' },
  { key: 'on_the_way', label: 'On the Way', desc: 'Driver is on the way to your location' },
  { key: 'completed', label: 'Completed', desc: 'Eco-reward points will be credited post-validation' },
];
const STATUS_ORDER = ['requested', 'assigned', 'on_the_way', 'completed'];

export default function Tracking() {
  const { id } = useParams();
  const [pickup, setPickup] = useState(null);
  const [allPickups, setAllPickups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [advancing, setAdvancing] = useState(false);
  const navigate = useNavigate();
  const updateUser = useAuthStore((s) => s.updateUser);

  const fetchPickup = () => {
    const p = id
      ? getPickupById(id).then((r) => setPickup(r.data.pickup))
      : getUserPickups().then((r) => {
          const active = r.data.pickups.find((p) => p.status !== 'completed' && p.status !== 'cancelled');
          setAllPickups(r.data.pickups);
          if (active) setPickup(active);
        });
    p.catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchPickup(); }, [id]);

  const currentStepIdx = STATUS_ORDER.indexOf(pickup?.status);

  // Demo: advance status
  const advanceStatus = async () => {
    if (!pickup || currentStepIdx >= STATUS_ORDER.length - 1) return;
    const nextStatus = STATUS_ORDER[currentStepIdx + 1];
    setAdvancing(true);
    try {
      const res = await updatePickupStatus(pickup._id, {
        status: nextStatus,
      });
      setPickup(res.data.pickup);
      if (nextStatus === 'completed') {
        // Sync updated coins/stats from backend into the Zustand store
        try {
          const profileRes = await getProfile();
          updateUser(profileRes.data.user);
        } catch (_) {}
        toast.success('🎉 Pickup completed! Coins credited to your wallet.');
      } else {
        toast.success(`Status updated to: ${nextStatus.replace('_', ' ')}`);
      }
    } catch (e) {
      toast.error('Failed to update status');
    } finally {
      setAdvancing(false);
    }
  };

  if (loading) return (
    <Layout title="Track Pickup">
      <div className="max-w-2xl mx-auto space-y-4">
        {[1, 2, 3].map(i => <div key={i} className="skeleton h-24 w-full" />)}
      </div>
    </Layout>
  );

  if (!pickup) return (
    <Layout title="Track Pickup">
      <div className="max-w-2xl mx-auto">
        <div className="card text-center py-12">
          <span className="text-5xl">📦</span>
          <p className="text-gray-500 mt-4 text-lg">No active pickup found</p>
          <p className="text-gray-400 text-sm mt-1">Schedule a pickup to start tracking</p>
          <button onClick={() => navigate('/schedule')} className="btn-primary mt-6">Schedule Now</button>
        </div>

        {allPickups.length > 0 && (
          <div className="card mt-4">
            <h3 className="font-semibold text-gray-800 mb-3">Past Pickups</h3>
            {allPickups.map((p) => (
              <div key={p._id} onClick={() => navigate(`/tracking/${p._id}`)}
                className="flex items-center justify-between py-2 cursor-pointer hover:bg-gray-50 px-2 rounded-lg">
                <p className="text-sm font-medium">#{p.pickupId} — {p.wasteType}</p>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">{p.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );

  return (
    <Layout title="Track Pickup">
      <div className="max-w-2xl mx-auto space-y-5 animate-slide-up">
        {/* Map placeholder */}
        <div className="rounded-3xl overflow-hidden h-52 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center border border-primary-200 relative">
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/OpenStreetMap_Mumbai.svg/800px-OpenStreetMap_Mumbai.svg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="relative z-10 text-center">
            <div className="bg-eco-green text-white rounded-full p-3 inline-flex mb-2 animate-pulse-green">
              <span className="text-2xl">📍</span>
            </div>
            <p className="text-eco-dark font-semibold text-sm">Live Tracking Map</p>
            <p className="text-gray-500 text-xs">Driver location updating...</p>
          </div>
        </div>

        {/* Driver info */}
        <div className="card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-eco-green font-bold text-lg">R</div>
            <div>
              <p className="font-semibold text-gray-800">{pickup.driverName}</p>
              <p className="text-xs text-yellow-500">★ {pickup.driverRating} · Eco-Warrior Gold</p>
            </div>
          </div>
          <button className="btn-outline py-2 px-4 text-sm flex items-center gap-1">
            <FiPhone /> Call Driver
          </button>
        </div>

        {/* Pickup summary */}
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-3">📋 Pickup Summary</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400">Pickup ID</p>
              <p className="font-semibold">#{pickup.pickupId}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400">Waste Type</p>
              <p className="font-semibold">{pickup.wasteType}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400">Scheduled</p>
              <p className="font-semibold">{new Date(pickup.scheduledDate).toLocaleDateString('en-IN')} · {pickup.preferredTime}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400">Earnings</p>
              <p className="font-semibold text-eco-green">{pickup.earnings > 0 ? `+${pickup.earnings} 🪙` : 'Post completion'}</p>
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Current Progress</h3>
          <div className="space-y-4">
            {STEPS.map((step, idx) => {
              const isDone = idx <= currentStepIdx;
              const isCurrent = idx === currentStepIdx;
              return (
                <div key={step.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      isDone ? 'bg-eco-green text-white' : 'bg-gray-100 text-gray-400'
                    } ${isCurrent ? 'ring-4 ring-primary-200' : ''}`}>
                      {isDone ? '✓' : idx + 1}
                    </div>
                    {idx < STEPS.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 ${isDone ? 'bg-eco-green' : 'bg-gray-200'}`} />
                    )}
                  </div>
                  <div className={`pt-1 ${isCurrent ? 'text-gray-800' : isDone ? 'text-gray-600' : 'text-gray-300'}`}>
                    <p className="font-semibold text-sm">{step.label}</p>
                    <p className="text-xs">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Demo advance button */}
        {pickup.status !== 'completed' && pickup.status !== 'cancelled' && (
          <button onClick={advanceStatus} disabled={advancing} className="btn-outline w-full text-sm">
            {advancing ? 'Updating...' : `🔄 Simulate Next Step (Demo)`}
          </button>
        )}
      </div>
    </Layout>
  );
}
