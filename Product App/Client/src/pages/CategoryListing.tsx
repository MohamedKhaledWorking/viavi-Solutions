import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ProductGrid } from '../components/ProductList';

export const CategoryListing: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { categories, products } = useAppContext();

  const category = categories.find(c => c.slug === slug);

  if (slug && !category) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Category not found</h2>
          <Link to="/categories" className="text-zinc-900 font-bold hover:underline">View all categories</Link>
        </div>
      </div>
    );
  }

  if (category) {
    const categoryProducts = products.filter(p => p.categoryId === category.id);
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="flex items-center space-x-2 text-sm text-zinc-500 mb-8">
          <Link to="/" className="hover:text-zinc-900">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/categories" className="hover:text-zinc-900">Categories</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-900 dark:text-white font-medium">{category.name}</span>
        </nav>

        <div className="relative h-64 rounded-3xl overflow-hidden mb-12">
          <img src={category.image} alt={category.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-black/40 flex items-center px-12">
            <div className="max-w-xl">
              <h1 className="text-4xl font-bold text-white mb-4">{category.name}</h1>
              <p className="text-zinc-200">{category.description}</p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Products in {category.name}</h2>
            <p className="text-sm text-zinc-500">{categoryProducts.length} items found</p>
          </div>
          <ProductGrid products={categoryProducts} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">All Categories</h1>
      <p className="text-zinc-500 dark:text-zinc-400 mb-12">Explore our diverse range of product collections.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map(cat => (
          <Link
            key={cat.id}
            to={`/categories/${cat.slug}`}
            className="group relative h-80 rounded-3xl overflow-hidden bg-zinc-100"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
              <p className="text-zinc-300 text-sm line-clamp-2 mb-4">{cat.description}</p>
              <div className="flex items-center space-x-2 text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                <span>View Collection</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
