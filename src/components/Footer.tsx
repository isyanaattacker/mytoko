import { Instagram, Music2, Twitter, Youtube, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer = () => {
  const { storeSettings, isDarkMode } = useStore();

  const socialLinks = [
    { icon: Instagram, url: storeSettings.instagramUrl, label: 'Instagram' },
    { icon: Music2, url: storeSettings.tiktokUrl, label: 'TikTok' },
    { icon: Twitter, url: storeSettings.twitterUrl, label: 'Twitter' },
    { icon: Youtube, url: storeSettings.youtubeUrl, label: 'YouTube' },
  ];

  return (
    <footer
      className={`border-t mt-20 ${
        isDarkMode
          ? 'bg-slate-900/50 border-slate-800'
          : 'bg-white/50 border-purple-200/50'
      }`}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="text-center space-y-6">
          <h3
            className={`text-2xl font-bold ${
              isDarkMode ? 'text-white' : 'text-slate-800'
            }`}
          >
            {storeSettings.storeName}
          </h3>

          <p
            className={`${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {storeSettings.tagline}
          </p>

          <div className="flex justify-center gap-4">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                  isDarkMode
                    ? 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                    : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                }`}
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>

          <div
            className={`pt-6 border-t ${
              isDarkMode ? 'border-slate-800' : 'border-purple-200'
            }`}
          >
            <p
              className={`text-sm flex items-center justify-center gap-2 ${
                isDarkMode ? 'text-slate-500' : 'text-slate-500'
              }`}
            >
              Made with <Heart size={16} className="text-pink-500" /> for Gen Z
              shoppers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
