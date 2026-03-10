import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category } from '../types';
import { apiGet, apiPost } from '../lib/api';

type ProductListResponse = {
  items: Product[];
  page: number;
  size: number;
  total: number;
  totalPages: number;
};

interface AppContextType {
  products: Product[];
  categories: Category[];
  recentlyViewed: Product[];
  cart: { product: Product; quantity: number }[];
  favorites: string[];
  addToRecentlyViewed: (product: Product) => void;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  incrementView: (productId: string) => void;
  incrementPurchase: (productId: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // theme + favorites (can load immediately)
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));

    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initialTheme =
      savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  // fetch backend data once
  useEffect(() => {
    (async () => {
      const [cats, productsRes] = await Promise.all([
        apiGet<Category[]>('/api/categories'),
        apiGet<ProductListResponse>('/api/products?page=1&size=100&sort=newest'),
      ]);

      setCategories(cats);
      setProducts(productsRes.items);
    })().catch((e) => {
      console.error('Failed to load data:', e);
    });
  }, []);

  // load recentlyViewed + cart AFTER products are loaded
  useEffect(() => {
    if (products.length === 0) return;

    const savedRecentlyViewed = localStorage.getItem('recentlyViewed');
    if (savedRecentlyViewed) {
      const ids = JSON.parse(savedRecentlyViewed) as string[];
      const found = ids.map(id => products.find(p => p.id === id)).filter(Boolean) as Product[];
      setRecentlyViewed(found);
    }

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const cartData = JSON.parse(savedCart) as { id: string; quantity: number }[];
      const items = cartData.map(item => {
        const product = products.find(p => p.id === item.id);
        return product ? { product, quantity: item.quantity } : null;
      }).filter(Boolean) as { product: Product; quantity: number }[];
      setCart(items);
    }
  }, [products]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const addToRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 10);
      localStorage.setItem('recentlyViewed', JSON.stringify(updated.map(p => p.id)));
      return updated;
    });
  };

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        updated = [...prev, { product, quantity }];
      }
      localStorage.setItem('cart', JSON.stringify(updated.map(item => ({ id: item.product.id, quantity: item.quantity }))));
      return updated;
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.id !== productId);
      localStorage.setItem('cart', JSON.stringify(updated.map(item => ({ id: item.product.id, quantity: item.quantity }))));
      return updated;
    });
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const updated = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const incrementView = (productId: string) => {
    // UI optimistic update
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, views: p.views + 1 } : p));

    // Backend update
    apiPost(`/api/products/${productId}/view`).catch(err => {
      console.error('Failed to increment view:', err);
    });
  };

  // purchases will be implemented later when orders/cart are connected
  const incrementPurchase = (productId: string) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, purchases: p.purchases + 1 } : p));
  };

  return (
    <AppContext.Provider value={{
      products,
      categories,
      recentlyViewed,
      cart,
      favorites,
      addToRecentlyViewed,
      addToCart,
      removeFromCart,
      toggleFavorite,
      incrementView,
      incrementPurchase,
      theme,
      toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};