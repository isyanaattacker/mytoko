import { useState } from 'react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { ProductDetail } from '../components/ProductDetail';
import { Footer } from '../components/Footer';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface HomePageProps {
  onCartClick?: () => void;
}

export const HomePage = ({ onCartClick }: HomePageProps) => {
  const { products, categories, isDarkMode } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const displayedProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(p => p.categoryId === selectedCategory);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? 'bg-slate-900'
          : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50'
      }`}
    >
      <Hero />

      <section className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          <div className="flex items-center justify-center gap-3">
            <h2
              className={`text-3xl font-bold ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}
            >
              All Products
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white shadow-lg scale-105'
                  : isDarkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-white text-slate-600 hover:bg-purple-100'
              }`}
            >
              All 🎯
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white shadow-lg scale-105'
                    : isDarkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-white text-slate-600 hover:bg-purple-100'
                }`}
              >
                {category.name} {category.emoji}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={handleProductClick}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};
