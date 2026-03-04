import React from 'react';
import { ShoppingBag, Users, Globe, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h1 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">Redefining the Digital Catalog Experience.</h1>
        <p className="text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Lumina was founded on the principle that shopping should be as beautiful as the products themselves. We combine cutting-edge technology with a curated aesthetic to bring you the finest collection of modern essentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="aspect-video rounded-3xl overflow-hidden bg-zinc-100">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
            alt="Office" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">Our Mission</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">
            To provide a seamless, transparent, and inspiring platform for discovering high-quality products. We believe in the power of good design to enhance daily life, and we're committed to bringing that design to your doorstep.
          </p>
          <ul className="space-y-4">
            {[
              "Curated selection of premium brands",
              "Real-time analytics for informed decisions",
              "Commitment to sustainable practices",
              "Exceptional customer support"
            ].map((item, i) => (
              <li key={i} className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: ShoppingBag, label: "Products Sold", value: "1.2M+" },
          { icon: Users, label: "Happy Customers", value: "850K+" },
          { icon: Globe, label: "Countries Served", value: "45+" },
          { icon: Award, label: "Design Awards", value: "12" }
        ].map((stat, i) => (
          <div key={i} className="p-8 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 text-center">
            <div className="inline-flex p-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm mb-4">
              <stat.icon className="w-6 h-6 text-zinc-900 dark:text-white" />
            </div>
            <h3 className="text-3xl font-bold text-zinc-900 dark:text-white mb-1">{stat.value}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
