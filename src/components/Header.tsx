import { Moon, Sun, ShoppingBag, Settings, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface HeaderProps {
  onAdminClick: () => void;
  onCartClick: () => void;
}

export const Header = ({ onAdminClick, onCartClick }: HeaderProps) => {
  const { storeSettings, cart, isDarkMode, toggleDarkMode, isAdmin } = useStore();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-lg border-b transition-all duration-300 ${
        isDarkMode
          ? 'bg-slate-900/80 border-slate-800'
          : 'bg-white/80 border-purple-200/50'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center">
              <ShoppingBag className="text-white" size={20} />
            </div>
            <div>
              <h1
                className={`font-bold text-xl ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}
              >
                {storeSettings.storeName}
              </h1>
              <p
                className={`text-xs ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {storeSettings.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onCartClick}
              className={`relative p-2 rounded-full transition-all duration-300 ${
                isDarkMode
                  ? 'bg-slate-800 text-white hover:bg-slate-700'
                  : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
              }`}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode
                  ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
                  : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
              }`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {isAdmin && (
              <button
                onClick={onAdminClick}
                className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-all duration-300"
              >
                <Settings size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
