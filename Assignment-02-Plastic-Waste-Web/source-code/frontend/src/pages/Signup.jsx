import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup } from '../api';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { GiRecycle } from 'react-icons/gi';
import { FiUser, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Signup() {
  const [form, setForm] = useState({ name: '', mobile: '', address: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const setMobile = useAuthStore((s) => s.setMobile);
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.mobile.trim()) e.mobile = 'Mobile number is required';
    else if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) e.mobile = 'Enter a valid 10-digit Indian mobile number';
    if (!form.address.trim()) e.address = 'Address is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await signup({ name: form.name.trim(), mobile: form.mobile.trim(), address: form.address.trim() });
      setMobile(form.mobile.trim());
      toast.success('OTP sent! Use 123456 to verify.');
      navigate('/verify-otp', { state: { from: 'signup' } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-eco-green p-4 rounded-2xl mb-4">
            <GiRecycle className="text-white text-4xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 mt-1">Join EcoCycle and start earning rewards</p>
        </div>

        {/* Form */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  className={`input-field pl-10 ${errors.name ? 'border-red-400 focus:ring-red-300' : ''}`}
                  placeholder="Arjun Sharma"
                  value={form.name}
                  onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }); }}
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Mobile */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Mobile Number</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">+91</span>
                <input
                  className={`input-field pl-12 ${errors.mobile ? 'border-red-400 focus:ring-red-300' : ''}`}
                  placeholder="98765 43210"
                  value={form.mobile}
                  maxLength={10}
                  onChange={(e) => { setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') }); setErrors({ ...errors, mobile: '' }); }}
                />
              </div>
              {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Address</label>
              <div className="relative">
                <FiMapPin className="absolute left-3 top-3 text-gray-400" />
                <textarea
                  className={`input-field pl-10 resize-none ${errors.address ? 'border-red-400' : ''}`}
                  placeholder="Street, City, Pin Code"
                  rows={2}
                  value={form.address}
                  onChange={(e) => { setForm({ ...form, address: e.target.value }); setErrors({ ...errors, address: '' }); }}
                />
              </div>
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
            </div>

            <p className="text-xs text-gray-400">
              By signing up, you agree to our{' '}
              <span className="text-eco-green cursor-pointer">Terms of Service</span> and{' '}
              <span className="text-eco-green cursor-pointer">Privacy Policy</span>
            </p>

            <button type="submit" disabled={loading} className="btn-primary w-full text-base">
              {loading ? 'Sending OTP...' : 'Sign Up →'}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-500 text-sm mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-eco-green font-semibold hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  );
}
