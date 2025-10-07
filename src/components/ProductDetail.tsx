import { X, ShoppingCart, Plus, Minus } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export const ProductDetail = ({ product, onClose }: ProductDetailProps) => {
  const { categories, isDarkMode, addToCart, cart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const category = categories.find(c => c.id === product.categoryId);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
    }, 1000);
  };

  const cartItem = cart.find(item => item.product.id === product.id);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

        <div className={`relative w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden ${
          isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white'
        }`}>
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 z-10 p-2 rounded-full transition-colors ${
              isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white/90 text-slate-800 hover:bg-white'
            }`}
          >
            <X size={24} />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 left-4 text-5xl animate-bounce">
                {product.emoji}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${
                  isDarkMode ? 'bg-slate-800 text-purple-400' : 'bg-purple-100 text-purple-600'
                }`}>
                  {category?.emoji} {category?.name}
                </div>
                <h2 className={`text-3xl font-bold mb-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}>
                  {product.name}
                </h2>
                <p className={`text-4xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent`}>
                  {formatPrice(product.price)}
                </p>
              </div>

              <div className={`p-4 rounded-xl ${
                isDarkMode ? 'bg-slate-800/50' : 'bg-purple-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}>
                  Deskripsi Produk
                </h3>
                <p className={`${
                  isDarkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {product.description}
                </p>
              </div>

              {cartItem && (
                <div className={`p-4 rounded-xl border ${
                  isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-blue-50 border-blue-200'
                }`}>
                  <p className={`text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    ✓ Sudah ada {cartItem.quantity} item di keranjang
                  </p>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Jumlah
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className={`p-2 rounded-full transition-colors ${
                        isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                      }`}
                    >
                      <Minus size={20} />
                    </button>
                    <span className={`text-2xl font-bold w-12 text-center ${
                      isDarkMode ? 'text-white' : 'text-slate-800'
                    }`}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className={`p-2 rounded-full transition-colors ${
                        isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                      }`}
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={showSuccess}
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {showSuccess ? (
                    <>✓ Ditambahkan ke Keranjang!</>
                  ) : (
                    <>
                      <ShoppingCart size={24} />
                      Tambah ke Keranjang
                    </>
                  )}
                </button>

                <p className={`text-xs text-center ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Total: {formatPrice(product.price * quantity)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
