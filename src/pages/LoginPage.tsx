import { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface LoginPageProps {
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const LoginPage = ({ onClose, onLoginSuccess }: LoginPageProps) => {
  const { login, isDarkMode } = useStore();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      onLoginSuccess();
    } else {
      setError('Password salah! Hint: admin123');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className={`relative w-full max-w-md rounded-2xl p-8 shadow-2xl ${
        isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white'
      }`}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 mb-4">
            <Lock className="text-white" size={32} />
          </div>
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
            Admin Login
          </h2>
          <p className={`text-sm mt-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Enter password to access admin panel
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${
                isDarkMode ? 'bg-slate-800 text-white border-slate-700' : 'bg-gray-50 border-purple-200'
              } focus:outline-none focus:ring-2 focus:ring-purple-500`}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-semibold rounded-full hover:shadow-lg transition-all"
          >
            <LogIn size={20} />
            Login
          </button>

          <button
            type="button"
            onClick={onClose}
            className={`w-full px-6 py-3 rounded-full font-semibold ${
              isDarkMode ? 'bg-slate-800 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Cancel
          </button>
        </form>

        <div className={`mt-6 p-4 rounded-lg ${
          isDarkMode ? 'bg-slate-800' : 'bg-purple-50'
        }`}>
          <p className={`text-xs text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Demo Password: <span className="font-mono font-bold">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
};
