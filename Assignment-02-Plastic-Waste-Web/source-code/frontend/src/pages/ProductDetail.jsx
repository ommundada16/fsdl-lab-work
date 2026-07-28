import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { getProductById, addToCart } from '../api';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    getProductById(id).then((r) => setProduct(r.data.product)).catch(() => navigate('/marketplace')).finally(() => setLoading(false));
  }, [id]);

  const inCart = cartItems.some((i) => (i.productId?._id || i.productId) === product?._id);
  const canAfford = (user?.coins || 0) >= (product?.coinsRequired || 0);

  const handleAdd = async () => {
    if (!product || product.stock <= 0) { toast.error('Out of stock'); return; }
    if (inCart) { navigate('/cart'); return; }
    setAdding(true);
    try {
      const res = await addToCart(product._id);
      addItem(res.data.item);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return (
    <Layout title="Product Details">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="skeleton h-64 rounded-2xl" />
        <div className="skeleton h-8 w-2/3 rounded" />
        <div className="skeleton h-4 w-full rounded" />
      </div>
    </Layout>
  );

  return (
    <Layout title="Product Details">
      <div className="max-w-2xl mx-auto animate-slide-up">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-eco-green mb-4 transition-colors">
          <FiArrowLeft /> Back
        </button>

        <div className="card p-0 overflow-hidden">
          {/* Product image */}
          <div className="relative h-64">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute top-3 left-3">
              <span className="bg-eco-green text-white text-xs px-3 py-1 rounded-full font-medium">Sustainable Living</span>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
              <p className="text-gray-500 text-sm mt-1">{product.description}</p>
            </div>

            {/* Impact details */}
            {product.impactDetails?.length > 0 && (
              <div className="bg-primary-50 rounded-2xl p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Impact Details</p>
                {product.impactDetails.map((detail, i) => (
                  <div key={i} className="flex items-start gap-2 mt-1">
                    <span className="text-eco-green mt-0.5">✔</span>
                    <p className="text-sm text-gray-700">{detail}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Stock */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className={product.stock > 0 ? 'text-eco-green' : 'text-red-500'}>●</span>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </div>

            {/* Pricing */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs text-gray-400 uppercase font-medium">Redemption Price</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">🪙 {product.coinsRequired} <span className="text-lg text-gray-400">Coins</span></p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-eco-green h-2 rounded-full" style={{ width: `${Math.min(100, ((user?.coins || 0) / product.coinsRequired) * 100)}%` }} />
                </div>
                <p className="text-xs text-gray-500">Your balance: 🪙 {user?.coins || 0}</p>
              </div>
            </div>

            {!canAfford && product.stock > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-2">
                <p className="text-red-600 text-sm font-medium">
                  Not enough balance. You need {product.coinsRequired - (user?.coins || 0)} more coins.
                </p>
                <p className="text-red-400 text-xs mt-0.5">Schedule a pickup to earn more coins!</p>
              </div>
            )}

            <button
              onClick={handleAdd}
              disabled={adding || product.stock <= 0 || !canAfford}
              className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4"
            >
              <FiShoppingCart />
              {product.stock <= 0 ? 'Out of Stock' : inCart ? 'Go to Cart →' : adding ? 'Adding...' : !canAfford ? 'Not Enough Coins' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
