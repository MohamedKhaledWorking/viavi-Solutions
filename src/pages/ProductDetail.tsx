import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, 
  ChevronRight, ChevronLeft, Plus, Minus, Share2, Heart 
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ProductGrid } from '../components/ProductList';
import { formatCurrency, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToRecentlyViewed, incrementView, addToCart, toggleFavorite, favorites, recentlyViewed } = useAppContext();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'shipping'>('specs');

  const product = useMemo(() => products.find(p => p.id === id), [products, id]);
  const isFavorite = favorites.includes(product?.id || '');

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product);
      incrementView(product.id);
      // Only scroll to top when the product ID changes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [id]); // Only run when ID changes

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product?.name,
          text: product?.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/products" className="text-zinc-900 font-bold hover:underline">Back to catalog</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-zinc-500 mb-8">
        <Link to="/" className="hover:text-zinc-900">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-zinc-900">Products</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to={`/categories/${product.categoryId}`} className="hover:text-zinc-900">{product.categoryName}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-zinc-900 dark:text-white font-bold truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="relative aspect-square rounded-[40px] overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setActiveImage(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                className="p-4 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl shadow-2xl hover:scale-110 transition-transform"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setActiveImage(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                className="p-4 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl shadow-2xl hover:scale-110 transition-transform"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={cn(
                  "aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300",
                  activeImage === i 
                    ? "border-indigo-500 scale-105 shadow-lg" 
                    : "border-transparent opacity-40 hover:opacity-100"
                )}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
                {product.brand}
              </span>
              <div className="flex space-x-3">
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  className={cn(
                    "p-3 rounded-2xl transition-all duration-300 shadow-lg",
                    isFavorite ? "bg-red-500 text-white" : "bg-white dark:bg-zinc-900 text-zinc-400 hover:text-red-500"
                  )}
                >
                  <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
                </button>
                <button 
                  onClick={handleShare}
                  className="p-3 bg-white dark:bg-zinc-900 text-zinc-400 hover:text-emerald-500 rounded-2xl transition-all duration-300 shadow-lg"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <h1 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tighter leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-xl">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-zinc-300")} />
                ))}
                <span className="ml-2 text-sm font-bold text-zinc-900 dark:text-white">{product.rating}</span>
              </div>
              <span className="text-zinc-300">|</span>
              <span className="text-sm font-bold text-zinc-500">{product.reviewsCount} Verified Reviews</span>
              <span className="text-zinc-300">|</span>
              <span className={cn("text-sm font-bold", product.stock > 0 ? "text-emerald-500" : "text-red-500")}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
            <div className="flex items-baseline space-x-4">
              <span className="text-4xl font-bold text-zinc-900 dark:text-white tracking-tighter">
                {formatCurrency(product.price, product.currency)}
              </span>
              {product.oldPrice && (
                <span className="text-2xl text-zinc-400 line-through font-medium">
                  {formatCurrency(product.oldPrice, product.currency)}
                </span>
              )}
              {product.oldPrice && (
                <span className="text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-lg">
                  Save {formatCurrency(product.oldPrice - product.price)}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-8 mb-10">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-16 text-center font-bold text-lg text-zinc-900 dark:text-white">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <button 
                onClick={() => addToCart(product, quantity)}
                className="flex-1 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-zinc-900/20 dark:shadow-white/10"
              >
                <ShoppingCart className="w-6 h-6" />
                <span>Add to Shopping Bag</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-zinc-100 dark:border-zinc-800 mb-10">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <Truck className="w-5 h-5 text-zinc-900 dark:text-white" />
              </div>
              <span className="text-xs font-bold text-zinc-500 leading-tight">Free express shipping on all orders</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <RotateCcw className="w-5 h-5 text-zinc-900 dark:text-white" />
              </div>
              <span className="text-xs font-bold text-zinc-500 leading-tight">30-day hassle-free returns policy</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-zinc-900 dark:text-white" />
              </div>
              <span className="text-xs font-bold text-zinc-500 leading-tight">Authenticity guaranteed by Lumina</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">The Story</h3>
            <div className={cn("text-zinc-600 dark:text-zinc-400 text-base leading-relaxed font-medium", !isDescriptionExpanded && "line-clamp-4")}>
              {product.description}
            </div>
            <button 
              onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
              className="text-sm font-bold text-emerald-500 hover:underline"
            >
              {isDescriptionExpanded ? 'Read Less' : 'Read Full Story'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mb-24">
        <div className="flex space-x-12 border-b border-zinc-200 dark:border-zinc-800 mb-12">
          {[
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: `Reviews (${product.reviewsCount})` },
            { id: 'shipping', label: 'Shipping & Returns' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "pb-6 text-sm font-bold uppercase tracking-widest transition-all relative",
                activeTab === tab.id 
                  ? "text-zinc-900 dark:text-white" 
                  : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-full" 
                />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            {activeTab === 'specs' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
                      <span className="block text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-2">{key}</span>
                      <span className="text-lg font-bold text-zinc-900 dark:text-white">{value}</span>
                    </div>
                  ))}
                  <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
                    <span className="block text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-2">SKU</span>
                    <span className="text-lg font-bold text-zinc-900 dark:text-white">{product.sku}</span>
                  </div>
                </div>
                
                <div className="p-8 bg-zinc-900 text-white rounded-[40px] relative overflow-hidden">
                  <div className="relative z-10">
                    <h4 className="text-2xl font-black mb-4">Why choose {product.brand}?</h4>
                    <p className="text-zinc-400 font-medium leading-relaxed mb-6">
                      Every {product.name} is a testament to our commitment to excellence. We source only the finest materials and employ master craftsmen to ensure that your purchase lasts a lifetime.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {product.tags.map(tag => (
                        <span key={tag} className="px-4 py-2 bg-white/10 rounded-xl text-xs font-black uppercase tracking-widest">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[100px] -mr-32 -mt-32" />
                </div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-black">Customer Feedback</h3>
                  <button className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-black text-sm">Write a Review</button>
                </div>
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center font-black text-zinc-500">
                          JD
                        </div>
                        <div>
                          <h4 className="font-black text-zinc-900 dark:text-white">John Doe</h4>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, j) => (
                              <Star key={j} className={cn("w-3 h-3", j < 5 ? "text-yellow-400 fill-yellow-400" : "text-zinc-300")} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-zinc-400">2 weeks ago</span>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
                      Absolutely incredible product! The quality of the {product.name} exceeded my expectations. The attention to detail is remarkable, and it feels much more premium than other brands I've tried.
                    </p>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="prose dark:prose-invert max-w-none">
                <h3 className="text-2xl font-black mb-6">Shipping Information</h3>
                <p className="text-zinc-600 dark:text-zinc-400 font-medium mb-8">
                  We offer worldwide shipping with tracking on all orders. Your {product.name} will be carefully packaged and dispatched within 24 hours of purchase.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl">
                    <h4 className="font-black mb-2">Standard Delivery</h4>
                    <p className="text-sm text-zinc-500">3-5 business days. Free for all orders.</p>
                  </div>
                  <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl">
                    <h4 className="font-black mb-2">Express Delivery</h4>
                    <p className="text-sm text-zinc-500">1-2 business days. $15.00 or free over $200.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <aside className="space-y-8">
            <div className="p-8 bg-emerald-500 rounded-[40px] text-white">
              <h4 className="text-xl font-bold mb-4">Need Help?</h4>
              <p className="text-emerald-100 text-sm font-medium mb-6 leading-relaxed">
                Our customer support team is available 24/7 to assist you with any questions about the {product.name}.
              </p>
              <button className="w-full py-4 bg-white text-emerald-500 rounded-2xl font-bold text-sm hover:scale-105 transition-all">
                Contact Support
              </button>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <h4 className="text-xl font-black mb-6">Product Tags</h4>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-xs font-black text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mb-24">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tighter">Related Products</h2>
              <p className="text-zinc-500 dark:text-zinc-400 font-medium">You might also like these items from {product.categoryName}.</p>
            </div>
            <Link to={`/categories/${product.categoryId}`} className="px-6 py-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-sm font-bold text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all">View All</Link>
          </div>
          <ProductGrid products={relatedProducts} />
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 1 && (
        <section>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-zinc-900 dark:text-white mb-3 tracking-tighter">Recently Viewed</h2>
              <p className="text-zinc-500 dark:text-zinc-400 font-medium">Items you've looked at recently.</p>
            </div>
          </div>
          <ProductGrid products={recentlyViewed.filter(p => p.id !== product.id).slice(0, 4)} />
        </section>
      )}
    </div>
  );
};
