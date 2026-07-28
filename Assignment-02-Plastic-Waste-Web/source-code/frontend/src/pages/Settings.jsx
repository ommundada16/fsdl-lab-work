import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiUser, FiBell, FiGlobe, FiHelpCircle, FiLogOut, FiChevronRight } from 'react-icons/fi';

export default function Settings() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const SETTINGS = [
    { icon: FiUser, label: 'Edit Profile', sub: 'Update your personal details', action: () => navigate('/profile') },
    {
      icon: FiBell,
      label: 'Notifications',
      sub: 'Pickup alerts and reward updates',
      toggle: true,
      val: notifications,
      onChange: () => { setNotifications(!notifications); toast.success(`Notifications ${!notifications ? 'enabled' : 'disabled'}`); }
    },
    { icon: FiGlobe, label: 'Language', sub: 'English, Hindi, Marathi', action: () => toast('Language settings coming soon!') },
    { icon: FiHelpCircle, label: 'Help & Support', sub: 'FAQs and direct chat', action: () => toast('Support chat coming soon!') },
  ];

  return (
    <Layout title="Settings">
      <div className="max-w-2xl mx-auto space-y-5 animate-slide-up">
        {/* User banner */}
        <div className="card flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-eco-dark flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-gray-800 text-lg">{user?.name}</p>
            <p className="text-eco-green text-sm font-medium">{user?.tier} Tier</p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 gap-4">
          <div className="card text-center">
            <p className="text-xs text-gray-400 uppercase font-medium">Total Impact</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{user?.totalWaste || 0} kg</p>
          </div>
          <div className="bg-eco-yellow rounded-2xl p-4 text-center">
            <p className="text-xs text-gray-400 uppercase font-medium">Coin Balance</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">🪙 {user?.coins?.toLocaleString() || 0}</p>
          </div>
        </div>

        {/* Settings list */}
        <div className="card divide-y divide-gray-100">
          <p className="text-xs uppercase font-semibold text-gray-400 mb-3 tracking-wider">Account Settings</p>
          {SETTINGS.map((s) => (
            <div key={s.label} className="flex items-center gap-3 py-3 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onClick={s.action}>
              <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                <s.icon className="text-eco-green" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800 text-sm">{s.label}</p>
                <p className="text-xs text-gray-400">{s.sub}</p>
              </div>
              {s.toggle ? (
                <button
                  onClick={(e) => { e.stopPropagation(); s.onChange(); }}
                  className={`w-11 h-6 rounded-full transition-colors ${s.val ? 'bg-eco-green' : 'bg-gray-300'} relative`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${s.val ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              ) : (
                <FiChevronRight className="text-gray-400" />
              )}
            </div>
          ))}
        </div>

        {/* Logout */}
        <button onClick={handleLogout} className="w-full bg-red-50 border border-red-200 text-red-600 font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-all">
          <FiLogOut /> Logout
        </button>

        <p className="text-center text-gray-300 text-xs">Version 2.4.1 (Stable) · Crafted for a cleaner Earth</p>
      </div>
    </Layout>
  );
}
