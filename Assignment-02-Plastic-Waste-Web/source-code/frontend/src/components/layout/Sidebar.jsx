import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
  FiHome, FiGift, FiShoppingBag, FiUser, FiCalendar,
  FiMapPin, FiSettings, FiLogOut, FiShoppingCart
} from 'react-icons/fi';
import { GiRecycle } from 'react-icons/gi';
import { useCartStore } from '../../store/cartStore';

const navItems = [
  { to: '/dashboard', icon: FiHome, label: 'Home' },
  { to: '/schedule', icon: FiCalendar, label: 'Schedule Pickup' },
  { to: '/tracking', icon: FiMapPin, label: 'Track Pickup' },
  { to: '/rewards', icon: FiGift, label: 'Rewards' },
  { to: '/marketplace', icon: FiShoppingBag, label: 'Marketplace' },
  { to: '/cart', icon: FiShoppingCart, label: 'Cart' },
  { to: '/profile', icon: FiUser, label: 'Profile' },
  { to: '/settings', icon: FiSettings, label: 'Settings' },
];

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const cartCount = useCartStore((s) => s.count());
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-white border-r border-gray-100 fixed left-0 top-0 z-30">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-5 border-b border-gray-100">
        <div className="bg-eco-green p-2 rounded-xl">
          <GiRecycle className="text-white text-2xl" />
        </div>
        <span className="text-xl font-bold text-eco-green">EcoCycle</span>
      </div>

      {/* User mini card */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-eco-green font-bold text-sm">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-400">{user?.tier || 'Bronze'}</p>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Icon className="text-lg flex-shrink-0" />
            <span>{label}</span>
            {to === '/cart' && cartCount > 0 && (
              <span className="ml-auto bg-eco-green text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-gray-100">
        <button onClick={handleLogout} className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600">
          <FiLogOut className="text-lg" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
