import { FiBell, FiShoppingCart } from 'react-icons/fi';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ title }) {
  const user = useAuthStore((s) => s.user);
  const cartCount = useCartStore((s) => s.count());
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
      <h1 className="text-lg font-bold text-gray-800 md:hidden">EcoCycle</h1>
      <h1 className="text-lg font-semibold text-gray-700 hidden md:block">{title || 'Dashboard'}</h1>

      <div className="flex items-center gap-3">
        {/* Coin balance */}
        <div className="coin-badge hidden sm:flex">
          <span>🪙</span>
          <span>{user?.coins ?? 0}</span>
        </div>

        {/* Cart */}
        <button
          onClick={() => navigate('/cart')}
          className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <FiShoppingCart className="text-xl text-gray-600" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-eco-green text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        {/* Bell */}
        <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
          <FiBell className="text-xl text-gray-600" />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-eco-green font-bold text-sm cursor-pointer" onClick={() => navigate('/profile')}>
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  );
}
