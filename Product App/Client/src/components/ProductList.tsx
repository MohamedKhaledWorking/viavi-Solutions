import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Eye, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const isGrid = layout === 'grid';
  const { toggleFavorite, favorites, addToCart } = useAppContext();
  const isFavorite = favorites.includes(product.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -12 }}
      className={cn(
        "group relative bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 overflow-hidden transition-all duration-500 shadow-sm hover:shadow-3xl hover:shadow-emerald-500/10",
        isGrid ? "rounded-[40px] flex flex-col h-[600px]" : "rounded-3xl flex flex-row h-72"
      )}
    >
      {/* Image Container */}
      <div className={cn(
        "relative overflow-hidden bg-zinc-50 dark:bg-zinc-800/50",
        isGrid ? "aspect-[3/4] w-full" : "w-72 h-full shrink-0"
      )}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          {product.oldPrice && (
            <span className="px-4 py-1.5 bg-red-500 text-white text-[11px] font-bold rounded-full shadow-xl">
              {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
            </span>
          )}
          {product.tags.includes('New') && (
            <span className="px-4 py-1.5 bg-emerald-500 text-white text-[11px] font-bold rounded-full uppercase tracking-widest shadow-xl">
              New
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product.id);
          }}
          className={cn(
            "absolute top-6 right-6 p-3 rounded-full backdrop-blur-xl transition-all duration-300 shadow-xl",
            isFavorite 
              ? "bg-red-500 text-white" 
              : "bg-white/90 dark:bg-zinc-900/90 text-zinc-400 hover:text-red-500"
          )}
        >
          <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
        </button>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4 backdrop-blur-[2px]">
          <Link
            to={`/products/${product.id}`}
            className="p-5 bg-white text-zinc-900 rounded-2xl hover:scale-110 transition-transform shadow-2xl"
          >
            <Eye className="w-7 h-7" />
          </Link>
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, 1);
            }}
            className="p-5 bg-emerald-500 text-white rounded-2xl hover:scale-110 transition-transform shadow-2xl"
          >
            <ShoppingCart className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={cn(
        "p-8 flex flex-col flex-1",
        !isGrid && "justify-center"
      )}>
        <div className="flex justify-between items-start mb-3">
          <span className="text-[11px] font-bold text-emerald-500 uppercase tracking-[0.25em]">
            {product.brand || product.categoryName}
          </span>
          <div className="flex items-center space-x-1.5 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-xl">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-bold text-zinc-900 dark:text-white">{product.rating}</span>
          </div>
        </div>

        <Link to={`/products/${product.id}`} className="block group-hover:text-emerald-500 transition-colors">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white line-clamp-2 mb-4 tracking-tight leading-tight">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tighter">
              {formatCurrency(product.price, product.currency)}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-zinc-400 line-through font-medium">
                {formatCurrency(product.oldPrice, product.currency)}
              </span>
            )}
          </div>
          
          <button 
            onClick={() => addToCart(product, 1)}
            className="p-4 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 rounded-2xl hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white transition-all shadow-lg shadow-zinc-900/10"
          >
            <ShoppingCart className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const ProductGrid: React.FC<{ products: Product[]; layout?: 'grid' | 'list' }> = ({ products, layout = 'grid' }) => {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 mb-6">
          <ShoppingCart className="w-10 h-10 text-zinc-400" />
        </div>
        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">No products found</h3>
        <p className="text-zinc-500 dark:text-zinc-400">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className={cn(
      "grid gap-10",
      layout === 'grid' 
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4" 
        : "grid-cols-1"
    )}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} layout={layout} />
      ))}
    </div>
  );
};
