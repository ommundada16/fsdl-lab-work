import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { GiRecycle } from 'react-icons/gi';

export default function Splash() {
  const { user, token } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(user && token ? '/dashboard' : '/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [user, token, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-green via-primary-600 to-eco-dark flex flex-col items-center justify-center text-white">
      <div className="animate-coin-pop">
        <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl mb-6">
          <GiRecycle className="text-7xl text-white" />
        </div>
      </div>
      <h1 className="text-5xl font-bold mt-2 animate-slide-up">EcoCycle</h1>
      <p className="text-primary-200 mt-3 text-lg animate-fade-in">Turn Waste into Wealth</p>

      <div className="mt-12 w-48 h-1 bg-white/20 rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full animate-[growWidth_2s_ease-out_forwards]"
          style={{ animation: 'growWidth 2s ease-out forwards' }} />
      </div>
      <p className="text-white/60 text-sm mt-4">Premium Sustainable Recovery v1.0</p>
      <style>{`@keyframes growWidth { from { width: 0% } to { width: 100% }}`}</style>
    </div>
  );
}
