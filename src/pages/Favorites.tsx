import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ProductGrid } from '../components/ProductList';
import { motion } from 'motion/react';

export const FavoritesPage: React.FC = () => {
  const { favorites, products } = useAppContext();
  
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-8">
          <Heart className="w-12 h-12 text-zinc-400" />
        </div>
        <h1 className="text-4xl font-bold mb-4 tracking-tighter">No favorites yet</h1>
        <p className="text-zinc-500 mb-12 font-medium">Save items you love to your favorites list.</p>
        <Link 
          to="/products" 
          className="inline-flex items-center space-x-2 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold transition-transform hover:scale-105 shadow-xl shadow-emerald-500/20"
        >
          <span>Explore Products</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h1 className="text-6xl font-bold mb-4 tracking-tighter">Your Favorites</h1>
          <p className="text-zinc-500 font-medium text-lg">A curated list of items you've saved for later.</p>
        </div>
        <div className="px-6 py-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl font-bold text-sm">
          {favoriteProducts.length} Items Saved
        </div>
      </div>
      
      <ProductGrid products={favoriteProducts} />
    </div>
  );
};
