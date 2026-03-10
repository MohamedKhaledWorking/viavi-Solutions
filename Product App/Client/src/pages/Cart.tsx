import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const CartPage: React.FC = () => {
  const { cart, removeFromCart, addToCart } = useAppContext();

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="w-12 h-12 text-zinc-400" />
        </div>
        <h1 className="text-4xl font-bold mb-4 tracking-tighter">Your bag is empty</h1>
        <p className="text-zinc-500 mb-12 font-medium">Looks like you haven't added anything to your bag yet.</p>
        <Link 
          to="/products" 
          className="inline-flex items-center space-x-2 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold transition-transform hover:scale-105 shadow-xl shadow-emerald-500/20"
        >
          <span>Start Shopping</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-12 tracking-tighter">Shopping Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col sm:flex-row gap-6 p-6 bg-white dark:bg-zinc-900 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm group"
              >
                <div className="w-full sm:w-40 aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 shrink-0">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-1 block">
                        {item.product.brand}
                      </span>
                      <Link to={`/products/${item.product.id}`} className="text-xl font-bold hover:text-emerald-500 transition-colors tracking-tight">
                        {item.product.name}
                      </Link>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center bg-zinc-50 dark:bg-zinc-800 rounded-xl overflow-hidden border border-zinc-100 dark:border-zinc-700">
                      <button 
                        onClick={() => addToCart(item.product, -1)}
                        className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart(item.product, 1)}
                        className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <span className="block text-lg font-bold tracking-tighter">
                        {formatCurrency(item.product.price * item.quantity)}
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">
                        {formatCurrency(item.product.price)} each
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 text-white p-10 rounded-[40px] sticky top-24 shadow-2xl">
            <h2 className="text-2xl font-bold mb-8 tracking-tight">Order Summary</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex justify-between text-zinc-400 font-medium">
                <span>Subtotal</span>
                <span className="text-white">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400 font-medium">
                <span>Shipping</span>
                <span className="text-white">{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between">
                <span className="text-xl font-bold">Total</span>
                <span className="text-2xl font-bold tracking-tighter">{formatCurrency(total)}</span>
              </div>
            </div>
            
            <button className="w-full py-5 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-emerald-500/20">
              Checkout Now
            </button>
            
            <p className="text-center text-[10px] text-zinc-500 mt-6 font-bold uppercase tracking-widest">
              Secure payment powered by Lumina
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
