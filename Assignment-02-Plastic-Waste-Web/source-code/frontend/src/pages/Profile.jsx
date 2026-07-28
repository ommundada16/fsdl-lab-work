import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout';
import { getProfile, updateProfile } from '../api';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiEdit2, FiMapPin } from 'react-icons/fi';
import { GiRecycle } from 'react-icons/gi';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', address: user?.address || '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    getProfile().then((r) => setProfileData(r.data)).catch(() => {});
    setForm({ name: user?.name || '', address: user?.address || '' });
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name cannot be empty';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const res = await updateProfile({ name: form.name.trim(), address: form.address.trim() });
      updateUser(res.data.user);
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const BADGES = [
    { name: 'Earth Warrior', icon: '🌍', earned: true },
    { name: 'Fast Sort', icon: '⚡', earned: (user?.pickupsCompleted || 0) >= 5 },
    { name: 'Pro Recycler', icon: '♻️', earned: (user?.pickupsCompleted || 0) >= 10 },
  ];

  return (
    <Layout title="Profile">
      <div className="max-w-2xl mx-auto space-y-5 animate-slide-up">
        {/* Profile header */}
        <div className="card text-center py-8">
          <div className="relative inline-block">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-eco-dark flex items-center justify-center text-white text-3xl font-bold mx-auto">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-eco-green rounded-full p-1">
              <span className="text-white text-xs">✓</span>
            </div>
          </div>

          {editing ? (
            <div className="mt-4 space-y-3">
              <div>
                <input
                  className={`input-field text-center font-bold text-lg ${errors.name ? 'border-red-400' : ''}`}
                  value={form.name}
                  onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }); }}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <textarea
                className="input-field resize-none text-sm"
                rows={2}
                placeholder="Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <div className="flex gap-2 justify-center">
                <button onClick={handleSave} disabled={saving} className="btn-primary py-2 px-6 text-sm">
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button onClick={() => setEditing(false)} className="btn-outline py-2 px-6 text-sm">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mt-3">{user?.name}</h2>
              <p className="text-gray-500 text-sm">+91 {user?.mobile}</p>
              <div className="flex items-center justify-center gap-1 text-gray-400 text-sm mt-1">
                <FiMapPin className="text-xs" /> {user?.address || 'No address set'}
              </div>
              <button onClick={() => setEditing(true)} className="btn-primary mt-4 py-2 px-6 text-sm flex items-center gap-2 mx-auto">
                <FiEdit2 /> Edit Profile
              </button>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="card text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <GiRecycle className="text-eco-green text-xl" />
            </div>
            <p className="text-2xl font-bold text-gray-800">{user?.totalWaste || 0}kg</p>
            <p className="text-xs text-gray-400 mt-1">Total Waste</p>
          </div>
          <div className="bg-eco-yellow rounded-2xl p-5 text-center">
            <p className="text-2xl font-bold text-gray-800">🪙 {user?.coins?.toLocaleString() || 0}</p>
            <p className="text-xs text-gray-400 mt-1">Coins Earned</p>
          </div>
        </div>

        {/* Account details */}
        <div className="card space-y-3">
          <h3 className="font-semibold text-gray-800 mb-2">Account Details</h3>
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
            <FiMapPin className="text-eco-green mt-0.5" />
            <div>
              <p className="text-xs text-gray-400 uppercase font-medium">Primary Address</p>
              <p className="text-sm text-gray-800 mt-0.5">{user?.address || 'Not set'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <span className="text-eco-green">🏅</span>
            <div>
              <p className="text-xs text-gray-400 uppercase font-medium">Member Tier</p>
              <p className="text-sm text-gray-800 font-semibold">{user?.tier}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <span className="text-eco-green">📦</span>
            <div>
              <p className="text-xs text-gray-400 uppercase font-medium">Pickups Completed</p>
              <p className="text-sm text-gray-800 font-semibold">{user?.pickupsCompleted || 0}</p>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-800">Badges</h3>
            <span className="text-eco-green text-sm cursor-pointer">View Gallery</span>
          </div>
          <div className="flex gap-3">
            {BADGES.map((b) => (
              <div key={b.name} className={`flex flex-col items-center gap-1 flex-1 py-4 rounded-2xl ${b.earned ? 'bg-primary-50' : 'bg-gray-50 opacity-40 grayscale'}`}>
                <span className="text-3xl">{b.icon}</span>
                <p className="text-xs font-semibold text-gray-600 text-center">{b.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
