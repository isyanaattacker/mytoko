import { Zap, Shield, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Hero = () => {
  const { storeSettings, isDarkMode } = useStore();

  return (
    <div className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-block">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-lg border border-purple-300/30">
              <Zap size={16} className="text-yellow-400" />
              <span
                className={`text-sm font-semibold ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}
              >
                Trusted Digital Store 2024
              </span>
            </span>
          </div>

          <h2
            className={`text-5xl md:text-6xl font-bold leading-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Your Digital Life,{' '}
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Simplified ✨
            </span>
          </h2>

          <p
            className={`text-lg md:text-xl ${
              isDarkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Premium accounts, tools, vouchers & templates. Semua ada di sini!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            {[
              { icon: Zap, title: 'Fast Delivery', desc: 'Instant digital delivery' },
              { icon: Shield, title: 'Trusted Seller', desc: 'Garansi & terpercaya' },
              { icon: Clock, title: '24/7 Support', desc: 'Siap melayani kapan saja' },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl backdrop-blur-lg border transition-all duration-300 hover:scale-105 ${
                  isDarkMode
                    ? 'bg-slate-800/50 border-slate-700/50'
                    : 'bg-white/50 border-purple-200/50'
                }`}
              >
                <item.icon
                  className={`mx-auto mb-3 ${
                    isDarkMode ? 'text-purple-400' : 'text-purple-600'
                  }`}
                  size={32}
                />
                <h3
                  className={`font-bold mb-1 ${
                    isDarkMode ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
