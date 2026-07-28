import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useAuthStore } from '../store/authStore';
import { getUserPickups } from '../api';
import { FiCalendar, FiPackage, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import { GiRecycle } from 'react-icons/gi';

const statusColor = {
  requested: 'bg-blue-100 text-blue-700',
  assigned: 'bg-yellow-100 text-yellow-700',
  on_the_way: 'bg-orange-100 text-orange-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const [pickups, setPickups] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getUserPickups()
      .then((res) => setPickups(res.data.pickups || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const activePickup = pickups.find((p) => p.status !== 'completed' && p.status !== 'cancelled');

  return (
    <Layout title="Dashboard">
      <div className="max-w-4xl mx-auto space-y-6 animate-slide-up">
        {/* Welcome banner */}
        <div className="bg-gradient-to-br from-eco-green to-eco-dark rounded-3xl p-6 text-white">
          <p className="text-primary-200 text-sm">WELCOME BACK</p>
          <h2 className="text-3xl font-bold mt-1">Hello, {user?.name?.split(' ')[0]}! 👋</h2>

          <div className="mt-4 flex items-center gap-3">
            <div className="bg-eco-yellow rounded-2xl px-5 py-3 flex items-center gap-2">
              <span className="text-2xl">🪙</span>
              <div>
                <p className="text-gray-600 text-xs font-medium">YOUR BALANCE</p>
                <p className="text-2xl font-bold text-gray-800">{user?.coins?.toLocaleString() || 0}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-medium">{user?.tier} Member</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-2xl p-3 flex items-center gap-2">
              <GiRecycle className="text-2xl text-primary-200" />
              <div>
                <p className="text-xs text-primary-200">Waste Collected</p>
                <p className="text-xl font-bold">{user?.totalWaste || 0}kg</p>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-3 flex items-center gap-2">
              <FiPackage className="text-2xl text-primary-200" />
              <div>
                <p className="text-xs text-primary-200">Pickups Done</p>
                <p className="text-xl font-bold">{user?.pickupsCompleted || 0}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/schedule')}
            className="mt-4 w-full bg-white text-eco-green font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary-50 transition-all active:scale-95"
          >
            <FiCalendar /> Schedule Pickup
          </button>
        </div>

        {/* Active pickup */}
        {activePickup && (
          <div className="card border-l-4 border-eco-green">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 uppercase font-medium">Active Pickup</p>
                <p className="font-semibold text-gray-800 mt-1">#{activePickup.pickupId} — {activePickup.wasteType}</p>
              </div>
              <span className={`status-badge ${statusColor[activePickup.status]}`}>{activePickup.status.replace('_', ' ')}</span>
            </div>
            <button
              onClick={() => navigate(`/tracking/${activePickup._id}`)}
              className="mt-3 text-eco-green text-sm font-semibold flex items-center gap-1 hover:underline"
            >
              Track Pickup <FiArrowRight />
            </button>
          </div>
        )}

        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <FiTrendingUp className="text-eco-green" /> Recent Activity
            </h3>
            <button onClick={() => navigate('/tracking')} className="text-eco-green text-sm font-medium hover:underline">View all</button>
          </div>

          {loading && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-12 w-full" />
              ))}
            </div>
          )}

          {!loading && pickups.length === 0 && (
            <div className="text-center py-8">
              <GiRecycle className="text-5xl text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No pickups yet. Schedule your first one!</p>
              <button onClick={() => navigate('/schedule')} className="btn-primary mt-4 text-sm py-2 px-5">
                Schedule Now
              </button>
            </div>
          )}

          {!loading && pickups.slice(0, 4).map((p) => (
            <div
              key={p._id}
              onClick={() => navigate(`/tracking/${p._id}`)}
              className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
                  <GiRecycle className="text-eco-green" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{p.wasteType}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(p.scheduledDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · {p.preferredTime}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className={`status-badge ${statusColor[p.status]}`}>{p.status.replace('_', ' ')}</span>
                {p.earnings > 0 && <p className="text-xs text-eco-green font-semibold mt-1">+{p.earnings} coins</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Impact banner */}
        <div className="bg-gradient-to-r from-primary-100 to-eco-bg rounded-2xl p-5 flex items-center gap-4">
          <div className="text-5xl">🌱</div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Your Impact</p>
            <p className="text-lg font-bold text-eco-dark">
              You've saved approximately {Math.round((user?.totalWaste || 0) / 5)} trees this month!
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
