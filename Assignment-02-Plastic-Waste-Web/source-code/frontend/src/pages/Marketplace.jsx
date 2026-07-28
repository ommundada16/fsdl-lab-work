import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { getProducts } from '../api';
import { addToCart } from '../api';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';

const CATEGORIES = ['All', 'Daily Essentials', 'Eco Products', 'Vouchers'];

export default function Marketplace() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [adding, setAdding] = useState(null);
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    getProducts().then((r) => {
      setProducts(r.data.products || []);
      setFiltered(r.data.products || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let list = [...products];
    if (category !== 'All') list = list.filter((p) => p.category === category);
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    setFiltered(list);
  }, [search, category, products]);

  const handleAddToCart = async (product) => {
    if (product.stock <= 0) { toast.error('Out of stock'); return; }
    const alreadyInCart = cartItems.some((i) => i.productId._id === product._id || i.productId === product._id);
    if (alreadyInCart) { toast('Already in cart!', { icon: '🛒' }); return; }
    setAdding(product._id);
    try {
      const res = await addToCart(product._id);
      addItem(res.data.item);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    } finally {
      setAdding(null);
    }
  };

  const featured = products.filter((p) => p.isFeatured);

  return (
    <Layout title="Eco Store">
      <div className="max-w-4xl mx-auto space-y-6 animate-slide-up">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Eco Store</h2>
          <p className="text-gray-500 text-sm">Turn your recycled plastic into high-quality sustainable lifestyle products.</p>
        </div>

        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input-field pl-10"
            placeholder="Find a Bug... Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                category === c ? 'bg-eco-green text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-eco-green'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Featured Banner */}
        {featured.length > 0 && !search && category === 'All' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800">Daily Essentials</h3>
              <span className="text-eco-green text-sm cursor-pointer">View All</span>
            </div>
            <div
              className="relative rounded-3xl overflow-hidden h-44 cursor-pointer group"
              onClick={() => navigate(`/marketplace/${featured[0]._id}`)}
            >
              <img src={featured[0].image} alt={featured[0].name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-xs bg-eco-green px-2 py-1 rounded-full mb-2 inline-block">Sustainable Living</span>
                <p className="font-bold text-lg">{featured[0].name}</p>
                <p className="text-sm">🪙 {featured[0].coinsRequired} Coins</p>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">
            {category === 'All' ? 'Eco Products' : category}
            <span className="text-gray-400 font-normal text-sm ml-2">({filtered.length})</span>
          </h3>

          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton h-52 rounded-2xl" />
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <span className="text-4xl">🔍</span>
              <p className="mt-2">No products found</p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((product) => {
              const inCart = cartItems.some((i) => (i.productId?._id || i.productId) === product._id);
              return (
                <div key={product._id} className="card p-0 overflow-hidden group cursor-pointer hover:shadow-md transition-shadow">
                  <div className="relative h-36 overflow-hidden" onClick={() => navigate(`/marketplace/${product._id}`)}>
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    {product.stock <= 0 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white text-xs font-bold bg-red-500 px-2 py-1 rounded">Out of Stock</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-gray-800 line-clamp-1" onClick={() => navigate(`/marketplace/${product._id}`)}>
                      {product.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{product.category}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-eco-green font-bold text-sm">🪙 {product.coinsRequired}</span>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={adding === product._id || product.stock <= 0}
                        className={`p-2 rounded-xl transition-all ${
                          inCart ? 'bg-primary-100 text-eco-green' : 'bg-eco-green text-white hover:bg-eco-dark'
                        } disabled:opacity-50`}
                      >
                        <FiShoppingCart className="text-sm" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Referral Banner */}
        <div className="bg-gradient-to-br from-primary-600 to-eco-dark rounded-2xl p-5 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg">Refer a Friend, Get 500 Coins</h3>
            <p className="text-primary-200 text-sm mt-1">Share the community and earn rewards for every successful signup</p>
          </div>
          <button className="bg-white text-eco-green font-semibold px-5 py-2 rounded-xl text-sm hover:bg-primary-50 transition-all whitespace-nowrap">
            Invite Now
          </button>
        </div>
      </div>
    </Layout>
  );
}
