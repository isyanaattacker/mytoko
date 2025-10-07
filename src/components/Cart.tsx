import { X, Plus, Minus, Trash2, ShoppingCart, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CartProps {
  onClose: () => void;
}

export const Cart = ({ onClose }: CartProps) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, storeSettings, isDarkMode } = useStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let message = 'Halo! Saya mau order:\n\n';
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.product.emoji} ${item.product.name}\n`;
      message += `   Qty: ${item.quantity}x ${formatPrice(item.product.price)} = ${formatPrice(item.product.price * item.quantity)}\n\n`;
    });
    message += `💰 Total: ${formatPrice(totalPrice)}\n\nTerima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${storeSettings.whatsappNumber}?text=${encodedMessage}`, '_blank');
    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className={`fixed right-0 top-0 h-full w-full max-w-md shadow-2xl transform transition-transform duration-300 ${
        isDarkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="flex flex-col h-full">
          <div className={`flex items-center justify-between p-6 border-b ${
            isDarkMode ? 'border-slate-800' : 'border-purple-200'
          }`}>
            <div className="flex items-center gap-3">
              <ShoppingCart className={isDarkMode ? 'text-purple-400' : 'text-purple-600'} size={24} />
              <div>
                <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  Keranjang Belanja
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {totalItems} item{totalItems !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-full transition-colors ${
                isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
              }`}
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <ShoppingCart size={64} className={isDarkMode ? 'text-slate-700' : 'text-slate-300'} />
                <p className={`text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Keranjang masih kosong nih 🛒
                </p>
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className={`p-4 rounded-xl border ${
                      isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-purple-50 border-purple-200'
                    }`}
                  >
                    <div className="flex gap-4">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className={`font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                          {item.product.emoji} {item.product.name}
                        </h3>
                        <p className={`text-sm ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className={`p-1 rounded-full transition-colors ${
                              isDarkMode ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-purple-200 text-purple-600 hover:bg-purple-300'
                            }`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className={`font-bold min-w-[2rem] text-center ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className={`p-1 rounded-full transition-colors ${
                              isDarkMode ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-purple-200 text-purple-600 hover:bg-purple-300'
                            }`}
                          >
                            <Plus size={14} />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="ml-auto p-1 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`mt-3 pt-3 border-t ${
                      isDarkMode ? 'border-slate-700' : 'border-purple-200'
                    }`}>
                      <div className="flex justify-between">
                        <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                          Subtotal:
                        </span>
                        <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className={`w-full py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isDarkMode ? 'bg-slate-800 text-red-400 hover:bg-slate-700' : 'bg-red-50 text-red-600 hover:bg-red-100'
                    }`}
                  >
                    Kosongkan Keranjang
                  </button>
                )}
              </>
            )}
          </div>

          {cart.length > 0 && (
            <div className={`p-6 border-t ${
              isDarkMode ? 'border-slate-800 bg-slate-800/50' : 'border-purple-200 bg-purple-50/50'
            }`}>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className={`${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    Total Items:
                  </span>
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                    {totalItems}
                  </span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                    Total:
                  </span>
                  <span className="font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <MessageCircle size={24} />
                Checkout via WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
