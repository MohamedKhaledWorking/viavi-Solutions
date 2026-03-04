import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, ChevronDown, Search, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ProductGrid } from '../components/ProductList';
import { cn } from '../lib/utils';

export const ProductListing: React.FC = () => {
  const { products, categories } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter states
  const searchQuery = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || 'all';
  const sortFilter = searchParams.get('sort') || 'Newest';
  const tagFilter = searchParams.get('tag') || 'all';
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      result = result.filter(p => p.categoryId === categoryFilter || p.categoryName.toLowerCase() === categoryFilter.toLowerCase());
    }

    if (tagFilter !== 'all') {
      result = result.filter(p => p.tags.includes(tagFilter));
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortFilter) {
      case 'Price: Low to High':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'Most Viewed':
        result.sort((a, b) => b.views - a.views);
        break;
      case 'Most Bought':
        result.sort((a, b) => b.purchases - a.purchases);
        break;
      case 'Newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [products, searchQuery, categoryFilter, sortFilter, tagFilter, priceRange]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all' || !value) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">All Products</h1>
          <p className="text-zinc-500 dark:text-zinc-400">Showing {filteredProducts.length} results</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 rounded-lg p-1">
            <button
              onClick={() => setLayout('grid')}
              className={cn(
                "p-2 rounded-md transition-all",
                layout === 'grid' ? "bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-white" : "text-zinc-400"
              )}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLayout('list')}
              className={cn(
                "p-2 rounded-md transition-all",
                layout === 'list' ? "bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-white" : "text-zinc-400"
              )}
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          <div className="relative">
            <select
              value={sortFilter}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white outline-none cursor-pointer"
            >
              {['Newest', 'Price: Low to High', 'Price: High to Low', 'Most Viewed', 'Most Bought'].map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
          </div>

          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={cn(
              "md:hidden flex items-center space-x-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
              isFilterOpen ? "bg-zinc-900 text-white border-zinc-900" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white"
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={cn(
          "w-64 shrink-0 space-y-8 md:block",
          isFilterOpen ? "fixed inset-0 z-50 bg-white dark:bg-zinc-950 p-6 overflow-y-auto" : "hidden"
        )}>
          {isFilterOpen && (
            <div className="flex justify-between items-center mb-8 md:hidden">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)}><X className="w-6 h-6" /></button>
            </div>
          )}

          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Categories</h3>
            <div className="space-y-2">
              <button
                onClick={() => updateFilter('category', 'all')}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                  categoryFilter === 'all' ? "bg-zinc-900 text-white font-medium" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                )}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => updateFilter('category', cat.id)}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    categoryFilter === cat.id ? "bg-zinc-900 text-white font-medium" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Price Range</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-zinc-500">
                <span>$0</span>
                <span>$1000</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full accent-zinc-900 dark:accent-white"
              />
              <div className="text-sm font-bold text-zinc-900 dark:text-white">
                Up to ${priceRange[1]}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['New', 'Sale', 'Bestseller', 'Limited Edition'].map(tag => (
                <button
                  key={tag}
                  onClick={() => updateFilter('tag', tagFilter === tag ? 'all' : tag)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                    tagFilter === tag 
                      ? "bg-zinc-900 border-zinc-900 text-white" 
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-900 dark:hover:border-white"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {isFilterOpen && (
            <button
              onClick={() => setIsFilterOpen(false)}
              className="w-full py-4 bg-zinc-900 text-white rounded-xl font-bold mt-8 md:hidden"
            >
              Apply Filters
            </button>
          )}
        </aside>

        {/* Product Grid Area */}
        <main className="flex-1">
          {searchQuery && (
            <div className="mb-6 flex items-center gap-2">
              <span className="text-sm text-zinc-500">Searching for:</span>
              <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-full text-sm font-bold flex items-center gap-2">
                "{searchQuery}"
                <button onClick={() => updateFilter('search', '')}><X className="w-3 h-3" /></button>
              </span>
            </div>
          )}
          <ProductGrid products={filteredProducts} layout={layout} />
        </main>
      </div>
    </div>
  );
};
