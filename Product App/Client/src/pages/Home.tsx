import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Zap,
  Shield,
  Truck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { ProductGrid } from "../components/ProductList";
import { motion, AnimatePresence } from "motion/react";
import { apiGet } from "../lib/api";

const HERO_SLIDES = [
  {
    id: 1,
    title: "Elevate Your Digital Lifestyle",
    subtitle: "Spring Collection 2024",
    description:
      "Discover a curated collection of premium electronics, fashion, and home essentials designed for the modern individual.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000",
    color: "from-emerald-600/40",
  },
  {
    id: 2,
    title: "The Future of Home Living",
    subtitle: "New Arrivals",
    description:
      "Experience comfort and style with our latest furniture and decor collection. Crafted for elegance and durability.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=2000",
    color: "from-teal-600/40",
  },
  {
    id: 3,
    title: "Modern Fashion for Everyone",
    subtitle: "Limited Edition",
    description:
      "Trendy apparel and accessories that define your unique style. Shop the most sought-after pieces of the season.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2000",
    color: "from-cyan-600/40",
  },
];

export const Home: React.FC = () => {
  const { products, categories } = useAppContext();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [mostViewed, setMostViewed] = useState<Product[]>([]);
  const [loadingMostViewed, setLoadingMostViewed] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    apiGet<Product[]>("/api/products/most-viewed?limit=4")
      .then((data) => {
        setMostViewed(data);
        console.log(data);
      })
      .catch((err) => {
        console.error("Failed to load most viewed:", err);
        setMostViewed([]);
      })
      .finally(() => {
        setLoadingMostViewed(false);
      });
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentSlide(
      (prev) => (prev + newDirection + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const featuredProducts = products.slice(0, 8);
  // const newArrivals = products
  //   .filter((p) => p.tags.includes("New"))
  //   .slice(0, 4);
  const bestSellers = products
    .sort((a, b) => b.purchases - a.purchases)
    .slice(0, 4);
  const allProducts = products.slice(0, 12);

  return (
    <div className="space-y-20 pb-20 bg-modern-gradient">
      {/* Hero Slider */}
      <section className="relative h-[90vh] min-h-[700px] overflow-hidden bg-zinc-950">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.5 },
            }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-r ${HERO_SLIDES[currentSlide].color} via-zinc-950/60 to-zinc-950/80`}
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 h-full max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md text-white text-xs font-semibold rounded-full uppercase tracking-widest mb-6 border border-white/20">
              {HERO_SLIDES[currentSlide].subtitle}
            </span>
            <h1 className="text-5xl md:text-8xl font-bold text-white leading-tight mb-8 tracking-tighter">
              {HERO_SLIDES[currentSlide].title.split(" ").map((word, i) => (
                <span key={i} className={i === 2 ? "text-gradient" : ""}>
                  {word}{" "}
                </span>
              ))}
            </h1>
            <p className="text-xl text-zinc-300 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
              {HERO_SLIDES[currentSlide].description}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/products"
                className="px-10 py-5 bg-emerald-500 text-white rounded-2xl font-bold hover:scale-105 transition-all flex items-center space-x-3 shadow-2xl shadow-emerald-500/20"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-6 h-6" />
              </Link>
              <Link
                to="/categories"
                className="px-10 py-5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                View Categories
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-4">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > currentSlide ? 1 : -1);
                setCurrentSlide(i);
              }}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentSlide === i ? "w-12 bg-emerald-500" : "w-3 bg-white/30"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(-1)}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-white transition-all hidden md:block"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => paginate(1)}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-white transition-all hidden md:block"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </section>

      {/* Features */}
      {/* <section className="max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Fast Delivery",
              desc: "Get your products delivered within 48 hours.",
            },
            {
              icon: Shield,
              title: "Secure Payment",
              desc: "Your transactions are protected by industry-standard encryption.",
            },
            {
              icon: Truck,
              title: "Free Shipping",
              desc: "On all orders over $100. No hidden fees.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="flex items-start space-x-4 p-8 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-3xl border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 transition-all group"
            >
              <div className="p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* Categories Grid */}
      {/* <section className="max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">
              Find exactly what you're looking for.
            </p>
          </div>
          <Link
            to="/categories"
            className="px-6 py-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-sm font-bold text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all flex items-center space-x-2"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(0, 4).map((cat, i) => (
            <Link
              key={cat.id}
              to={`/categories/${cat.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-100"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {cat.name}
                </h3>
                <p className="text-sm text-zinc-300 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Explore Collection
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section> */}

      {/* Featured Products */}
      <section className="max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tight">
              🔥 Most Viewed Products
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">
              Products customers are viewing the most.
            </p>
          </div>
        </div>

        {loadingMostViewed ? (
          <p className="text-zinc-500 dark:text-zinc-400">
            Loading most viewed products...
          </p>
        ) : mostViewed.length === 0 ? (
          <p className="text-zinc-500 dark:text-zinc-400">
            No viewing activity yet. Most viewed products will appear here soon.
          </p>
        ) : (
          <ProductGrid products={mostViewed} />
        )}
      </section>

      {/* All Products Section */}
      <section className="max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tight">
              Our Collection
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">
              Explore our wide range of premium products.
            </p>
          </div>
          <Link
            to="/products"
            className="text-sm font-bold text-emerald-500 hover:underline flex items-center space-x-2"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={allProducts} />
      </section>

      {/* Banner Section */}
      <section className="max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-[500px] rounded-[40px] overflow-hidden bg-zinc-900 flex items-center justify-center text-center">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=2000"
            alt="Banner"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 px-8 max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tighter">
              Join the Lumina Community
            </h2>
            <p className="text-xl text-zinc-300 mb-10 font-medium">
              Get exclusive access to new drops, special discounts, and early
              access to sales.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:w-80 px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
              <button className="w-full sm:w-auto px-10 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:scale-105 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-3/4 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tight">
              Best Sellers
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">
              Our most popular products right now.
            </p>
          </div>
          <Link
            to="/products?sort=Most+Bought"
            className="text-sm font-bold text-emerald-500 hover:underline flex items-center space-x-2"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={bestSellers} />
      </section>
    </div>
  );
};
