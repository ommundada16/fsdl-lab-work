import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyOtp } from '../api';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiArrowLeft } from 'react-icons/fi';

export default function VerifyOtp() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);
  const { mobile, setAuth } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (val, idx) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    setError('');
    if (val && idx < 5) inputRefs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) inputRefs.current[idx - 1]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) { setError('Please enter the complete 6-digit OTP'); return; }
    if (!mobile) { navigate('/login'); return; }
    setLoading(true);
    try {
      const res = await verifyOtp({ mobile, otp: code });
      setAuth(res.data.user, res.data.token);
      toast.success('Verified! Welcome to EcoCycle 🌱');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-eco-green mb-6 transition-colors">
          <FiArrowLeft /> Back
        </button>

        <div className="card text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Verify OTP</h1>
          <p className="text-gray-500 text-sm mb-2">
            Enter the 6-digit code sent to your number
          </p>
          <p className="text-eco-green font-semibold text-sm mb-6">+91 {mobile}</p>

          <form onSubmit={handleSubmit}>
            {/* OTP Boxes */}
            <div className="flex gap-2 justify-center mb-4">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className={`w-11 h-12 text-center text-xl font-bold border-2 rounded-xl focus:outline-none focus:ring-2 transition-all
                    ${error ? 'border-red-400 bg-red-50' : digit ? 'border-eco-green bg-primary-50' : 'border-gray-200'}`}
                />
              ))}
            </div>

            {error && (
              <div className="flex items-center justify-center gap-1 text-red-500 text-sm mb-3">
                <span>⚠</span> {error}
              </div>
            )}

            <div className="bg-primary-50 rounded-xl p-2 mb-4">
              <p className="text-eco-green text-xs font-medium">Dev mode: OTP = <strong>123456</strong></p>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Verifying...' : 'VERIFY'}
            </button>
          </form>

          <button className="text-eco-green text-sm font-medium mt-4 hover:underline">Resend Code</button>
          <p className="text-gray-400 text-xs mt-4 italic">
            "Your small act of verification leads to a massive impact for the planet."
          </p>
        </div>
      </div>
    </div>
  );
}
