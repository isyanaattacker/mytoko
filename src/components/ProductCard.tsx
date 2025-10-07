import { Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  isDarkMode: boolean;
}

export const ProductCard = ({ product, onClick, isDarkMode }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div
      onClick={() => onClick(product)}
      className={`group relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer ${
        isDarkMode
          ? 'bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg border border-slate-700/50'
          : 'bg-gradient-to-br from-white/80 to-purple-50/50 backdrop-blur-lg border border-purple-200/50'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="absolute top-3 right-3 text-3xl animate-bounce">
          {product.emoji}
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/90 rounded-full text-slate-800 font-semibold">
            <Eye size={20} />
            Lihat Detail
          </div>
        </div>
      </div>

      <div className="relative p-5 space-y-3">
        <h3
          className={`font-bold text-lg line-clamp-1 ${
            isDarkMode ? 'text-white' : 'text-slate-800'
          }`}
        >
          {product.name}
        </h3>

        <p
          className={`text-sm line-clamp-2 ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {product.description}
        </p>

        <div className="pt-2">
          <span
            className={`text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent`}
          >
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </div>
  );
};
