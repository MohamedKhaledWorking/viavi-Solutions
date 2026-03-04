import { Product, Category } from '../types';
import { subDays, format } from 'date-fns';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', description: 'Cutting-edge gadgets and devices.', image: 'https://picsum.photos/seed/electronics/800/600' },
  { id: '2', name: 'Home & Living', slug: 'home-living', description: 'Modern furniture and decor for your home.', image: 'https://picsum.photos/seed/home/800/600' },
  { id: '3', name: 'Fashion', slug: 'fashion', description: 'Trendy apparel and accessories.', image: 'https://picsum.photos/seed/fashion/800/600' },
  { id: '4', name: 'Beauty', slug: 'beauty', description: 'Skincare, makeup, and wellness products.', image: 'https://picsum.photos/seed/beauty/800/600' },
  { id: '5', name: 'Sports', slug: 'sports', description: 'Gear and equipment for active lifestyles.', image: 'https://picsum.photos/seed/sports/800/600' },
  { id: '6', name: 'Books', slug: 'books', description: 'A vast collection of literature and knowledge.', image: 'https://picsum.photos/seed/books/800/600' },
  { id: '7', name: 'Toys', slug: 'toys', description: 'Fun and educational toys for all ages.', image: 'https://picsum.photos/seed/toys/800/600' },
  { id: '8', name: 'Automotive', slug: 'automotive', description: 'Parts and accessories for your vehicle.', image: 'https://picsum.photos/seed/automotive/800/600' },
];

const BRANDS = ['Lumina', 'Zenith', 'Apex', 'Nova', 'Quantum', 'Echo', 'Prism', 'Orbit'];
const TAGS = ['New', 'Sale', 'Bestseller', 'Limited Edition', 'Eco-friendly', 'Premium'];

const generateProducts = (count: number): Product[] => {
  const products: Product[] = [];
  for (let i = 1; i <= count; i++) {
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const brand = BRANDS[Math.floor(Math.random() * BRANDS.length)];
    const price = Math.floor(Math.random() * 900) + 50;
    const oldPrice = Math.random() > 0.7 ? price + Math.floor(Math.random() * 200) + 20 : undefined;
    const views = Math.floor(Math.random() * 5000) + 100;
    const purchases = Math.floor(views * (Math.random() * 0.1 + 0.01));
    const createdAt = format(subDays(new Date(), Math.floor(Math.random() * 60)), 'yyyy-MM-dd');

    products.push({
      id: i.toString(),
      name: `${brand} ${category.name.slice(0, -1)} ${i}`,
      price,
      oldPrice,
      currency: 'USD',
      images: [
        `https://picsum.photos/seed/prod${i}-1/800/800`,
        `https://picsum.photos/seed/prod${i}-2/800/800`,
        `https://picsum.photos/seed/prod${i}-3/800/800`,
      ],
      categoryId: category.id,
      categoryName: category.name,
      brand,
      rating: Number((Math.random() * 1.5 + 3.5).toFixed(1)),
      reviewsCount: Math.floor(Math.random() * 200) + 10,
      stock: Math.floor(Math.random() * 100),
      sku: `SKU-${category.id}-${brand.slice(0, 3).toUpperCase()}-${i}`,
      tags: [TAGS[Math.floor(Math.random() * TAGS.length)], TAGS[Math.floor(Math.random() * TAGS.length)]].filter((v, i, a) => a.indexOf(v) === i),
      views,
      purchases,
      createdAt,
      description: `Experience the ultimate in ${category.name.toLowerCase()} with the ${brand} ${category.name.slice(0, -1)}. This premium product combines innovative design with exceptional performance, making it a must-have for enthusiasts and professionals alike. Crafted with the finest materials and attention to detail, it offers unparalleled quality and reliability. Whether you're looking to upgrade your current setup or starting fresh, the ${brand} series delivers the results you need.`,
      specs: {
        'Weight': `${(Math.random() * 5 + 0.5).toFixed(1)} kg`,
        'Dimensions': `${Math.floor(Math.random() * 50 + 10)} x ${Math.floor(Math.random() * 50 + 10)} x ${Math.floor(Math.random() * 50 + 10)} cm`,
        'Material': 'Premium Composite',
        'Color Options': 'Midnight Black, Arctic White, Silver Mist',
        'Warranty': '2 Years Limited',
      }
    });
  }
  return products;
};

export const MOCK_PRODUCTS = generateProducts(60);

export const getAnalyticsData = () => {
  const viewsOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: format(subDays(new Date(), 29 - i), 'MMM dd'),
    views: Math.floor(Math.random() * 1000) + 500,
  }));

  const purchasesOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: format(subDays(new Date(), 29 - i), 'MMM dd'),
    purchases: Math.floor(Math.random() * 50) + 10,
  }));

  const categoryDistribution = CATEGORIES.map(cat => ({
    name: cat.name,
    value: MOCK_PRODUCTS.filter(p => p.categoryId === cat.id).length,
  }));

  return { viewsOverTime, purchasesOverTime, categoryDistribution };
};
