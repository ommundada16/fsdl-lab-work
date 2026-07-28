import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { GiRecycle } from 'react-icons/gi';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const setMobileStore = useAuthStore((s) => s.setMobile);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleaned = mobile.trim();
    if (!cleaned) { setError('Mobile number is required'); return; }
    if (!/^[6-9]\d{9}$/.test(cleaned)) { setError('Enter a valid 10-digit Indian mobile number'); return; }
    setError('');
    setLoading(true);
    try {
      await login({ mobile: cleaned });
      setMobileStore(cleaned);
      toast.success('OTP sent! Use 123456');
      navigate('/verify-otp', { state: { from: 'login' } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-dark via-eco-green to-primary-500 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-white/20 p-5 rounded-3xl mb-4">
            <GiRecycle className="text-white text-5xl" />
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-primary-200 mt-1">Continue your sustainable journey</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Mobile Number</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">+91</span>
                <input
                  className={`input-field pl-12 ${error ? 'border-red-400' : ''}`}
                  placeholder="Please enter a registered number"
                  value={mobile}
                  maxLength={10}
                  onChange={(e) => { setMobile(e.target.value.replace(/\D/g, '')); setError(''); }}
                />
              </div>
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Sending OTP...' : 'Login'}
            </button>
          </form>

          <div className="text-center mt-4 text-sm text-gray-500">
            <p className="text-xs bg-primary-50 rounded-lg p-2 text-eco-green font-medium">
              💡 OTP Login Option: Use <strong>123456</strong>
            </p>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            New to EcoCycle?{' '}
            <Link to="/signup" className="text-eco-green font-semibold hover:underline">Create Account</Link>
          </p>
        </div>

        <p className="text-center text-white/40 text-xs mt-6">EcoCycle © 2024 · Sustainable Future</p>
      </div>
    </div>
  );
}
