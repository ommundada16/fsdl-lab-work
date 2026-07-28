import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { getProfile } from '../api';
import { useAuthStore } from '../store/authStore';

export default function Rewards() {
  const user = useAuthStore((s) => s.user);
  const [orders, setOrders] = useState([]);
  const [pickups, setPickups] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getProfile().then((r) => {
      setOrders(r.data.recentOrders || []);
      setPickups(r.data.recentPickups?.filter(p => p.earnings > 0) || []);
    }).catch(() => {});
  }, []);

  const QUICK_ACTIONS = [
    { icon: '🏦', label: 'Transfer to Bank', color: 'bg-blue-50 text-blue-700' },
    { icon: '🎁', label: 'Shop Vouchers', color: 'bg-purple-50 text-purple-700', onClick: () => navigate('/marketplace') },
    { icon: '🌿', label: 'Donate to NGO', color: 'bg-green-50 text-green-700' },
    { icon: '⚡', label: 'Pay Utility Bills', color: 'bg-yellow-50 text-yellow-700' },
  ];

  const BADGES = [
    { name: 'Earth Warrior', icon: '🌍', earned: true },
    { name: 'Fast Sort', icon: '⚡', earned: (user?.pickupsCompleted || 0) >= 5 },
    { name: 'Pro Recycler', icon: '♻️', earned: (user?.pickupsCompleted || 0) >= 10 },
  ];

  return (
    <Layout title="Rewards Wallet">
      <div className="max-w-2xl mx-auto space-y-5 animate-slide-up">
        {/* Balance card */}
        <div className="bg-gradient-to-br from-eco-green to-eco-dark rounded-3xl p-6 text-white">
          <p className="text-primary-200 text-xs uppercase font-medium tracking-widest">Rewards Dashboard</p>
          <h2 className="text-2xl font-bold mt-2">Your Rewards</h2>
          <div className="bg-white/10 rounded-2xl p-4 mt-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-primary-200">Available Balance</p>
              <p className="text-4xl font-bold mt-1">{user?.coins?.toLocaleString() || 0}</p>
              <p className="text-primary-200 text-sm">Coins</p>
            </div>
            <div className="text-right text-sm text-primary-200">
              <p>100 Coins = ₹10</p>
              <p className="font-bold text-white text-lg mt-1">≈ ₹{((user?.coins || 0) / 10).toFixed(0)}</p>
            </div>
          </div>
          <button onClick={() => navigate('/marketplace')} className="mt-4 w-full bg-white text-eco-green font-semibold py-3 rounded-2xl hover:bg-primary-50 transition-all">
            🎁 Redeem Now
          </button>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map((a) => (
              <button key={a.label} onClick={a.onClick} className={`flex flex-col items-center gap-2 py-4 rounded-2xl ${a.color} hover:opacity-90 transition-all`}>
                <span className="text-2xl">{a.icon}</span>
                <span className="text-xs font-semibold">{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-3">🏅 Badges</h3>
          <div className="flex gap-4">
            {BADGES.map((b) => (
              <div key={b.name} className={`flex flex-col items-center gap-1 flex-1 py-3 rounded-2xl ${b.earned ? 'bg-primary-50' : 'bg-gray-50 opacity-40'}`}>
                <span className="text-3xl">{b.icon}</span>
                <p className="text-xs font-semibold text-gray-700 text-center">{b.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">History</h3>
            <p className="text-xs text-gray-400">YOUR ACTIVITY</p>
          </div>

          {pickups.length === 0 && orders.length === 0 && (
            <p className="text-gray-400 text-sm text-center py-4">No activity yet. Complete a pickup to earn coins!</p>
          )}

          {pickups.map((p) => (
            <div key={p._id} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">♻️</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Plastic Pickup Rewards</p>
                <p className="text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString()} · {p.weight}kg recovered</p>
              </div>
              <p className="text-eco-green font-bold text-sm">+{p.earnings}</p>
            </div>
          ))}

          {orders.map((o) => (
            <div key={o._id} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
              <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">🛍️</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Marketplace Redeem</p>
                <p className="text-xs text-gray-400">{new Date(o.createdAt).toLocaleDateString()} · #{o.transactionId}</p>
              </div>
              <p className="text-red-500 font-bold text-sm">-{o.totalCoins}</p>
            </div>
          ))}
        </div>

        {/* Referral */}
        <div className="bg-gradient-to-br from-primary-600 to-eco-dark rounded-2xl p-5 text-white">
          <h3 className="font-bold text-lg">Refer a Friend, get 200!</h3>
          <p className="text-primary-200 text-sm mt-1">Share your code and earn rewards for every successful referral</p>
          <div className="bg-white/20 rounded-xl px-4 py-2 mt-3 font-mono font-bold text-lg tracking-widest">
            {user?.referralCode}
          </div>
          <button
            onClick={() => { navigator.clipboard.writeText(user?.referralCode || ''); alert('Referral code copied!'); }}
            className="mt-3 bg-white text-eco-green font-semibold px-5 py-2 rounded-xl text-sm hover:bg-primary-50 transition-all"
          >
            Share Link
          </button>
        </div>
      </div>
    </Layout>
  );
}
