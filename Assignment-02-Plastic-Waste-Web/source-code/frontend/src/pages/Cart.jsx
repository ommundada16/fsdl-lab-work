import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { getCart, removeFromCart, redeemCart } from '../api';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';

export default function Cart() {
  const { items, setItems, removeItem, clearCart, total } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const [loading, setLoading] = useState(true);
  const [redeeming, setRedeeming] = useState(false);
  const [removing, setRemoving] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getCart().then((r) => setItems(r.data.items || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleRemove = async (itemId) => {
    setRemoving(itemId);
    try {
      await removeFromCart(itemId);
      removeItem(itemId);
      toast.success('Removed from cart');
    } catch {
      toast.error('Failed to remove');
    } finally {
      setRemoving(null);
    }
  };

  const handleRedeem = async () => {
    if (items.length === 0) { toast.error('Your cart is empty'); return; }
    const totalCoins = total();
    if ((user?.coins || 0) < totalCoins) {
      toast.error(`Not enough coins! You need ${totalCoins} but have ${user?.coins}.`);
      return;
    }
    setRedeeming(true);
    try {
      const res = await redeemCart();
      clearCart();
      updateUser({ ...user, coins: res.data.remainingCoins });
      toast.success('🎉 Redeemed successfully!');
      navigate('/rewards');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Redemption failed');
    } finally {
      setRedeeming(false);
    }
  };

  const totalCoins = total();
  const remaining = (user?.coins || 0) - totalCoins;
  const canAfford = remaining >= 0;

  return (
    <Layout title="Redeem Rewards">
      <div className="max-w-xl mx-auto space-y-5 animate-slide-up">
        {/* Balance */}
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 uppercase font-medium">Available Balance</p>
            <p className="text-2xl font-bold text-gray-800">🪙 {user?.coins?.toLocaleString() || 0} <span className="text-sm font-normal text-gray-400">Coins</span></p>
          </div>
          <div className="bg-eco-yellow p-3 rounded-2xl">
            <span className="text-2xl">💰</span>
          </div>
        </div>

        {/* Cart items */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Your Selection</h3>
            <span className="text-xs text-gray-400">{items.length} ITEMS</span>
          </div>

          {loading && <div className="space-y-3">{[1, 2].map(i => <div key={i} className="skeleton h-16" />)}</div>}

          {!loading && items.length === 0 && (
            <div className="text-center py-10">
              <span className="text-5xl">🛒</span>
              <p className="text-gray-500 mt-3">Your cart is empty</p>
              <button onClick={() => navigate('/marketplace')} className="btn-primary mt-4 text-sm py-2 px-5">
                Browse Products
              </button>
            </div>
          )}

          {!loading && items.map((item) => {
            const p = item.productId;
            return (
              <div key={item._id} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
                <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.category}</p>
                  <p className="text-eco-green font-bold text-sm mt-1">🪙 {p.coinsRequired} Coins</p>
                </div>
                <button
                  onClick={() => handleRemove(item._id)}
                  disabled={removing === item._id}
                  className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <FiTrash2 />
                </button>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="card space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-semibold">{totalCoins} Coins</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Processing Fee</span>
              <span className="font-semibold text-eco-green">Free</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex justify-between">
              <span className="font-bold text-gray-800">Total to Redeem</span>
              <div className="text-right">
                <p className="font-bold text-xl text-gray-800">🪙 {totalCoins}</p>
                <p className={`text-xs ${canAfford ? 'text-gray-400' : 'text-red-500'}`}>
                  Remaining Balance: {remaining} Coins
                </p>
              </div>
            </div>

            {!canAfford && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-600 text-sm">
                ⚠ Not enough coins. Need {Math.abs(remaining)} more coins.
              </div>
            )}

            <button onClick={handleRedeem} disabled={redeeming || !canAfford || items.length === 0} className="btn-primary w-full mt-2 flex items-center justify-center gap-2">
              {redeeming ? 'Processing...' : '✅ Confirm Redeem'}
            </button>
          </div>
        )}

        <p className="text-center text-gray-400 text-xs italic">
          "Your recycling efforts today have just planted the equivalent of 2 trees. The Earth is grateful."
        </p>
      </div>
    </Layout>
  );
}
