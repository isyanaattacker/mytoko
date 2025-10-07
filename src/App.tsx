import { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';
import { Cart } from './components/Cart';
import { Shield } from 'lucide-react';

function AppContent() {
  const { isAdmin } = useStore();
  const [showAdmin, setShowAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const handleAdminClick = () => {
    if (isAdmin) {
      setShowAdmin(true);
    } else {
      setShowLogin(true);
    }
  };

  const handleLoginSuccess = () => {
    setShowLogin(false);
    setShowAdmin(true);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  return (
    <>
      <Header onAdminClick={handleAdminClick} onCartClick={handleCartClick} />
      <HomePage onCartClick={handleCartClick} />

      {showCart && <Cart onClose={() => setShowCart(false)} />}

      {showAdmin && isAdmin && (
        <AdminPage onClose={() => setShowAdmin(false)} />
      )}

      {showLogin && (
        <LoginPage
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      <button
        onClick={handleAdminClick}
        className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 z-40"
        title="Admin Login"
      >
        <Shield size={24} />
      </button>
    </>
  );
}

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
