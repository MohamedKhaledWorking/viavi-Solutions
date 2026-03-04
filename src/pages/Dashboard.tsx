import React, { useMemo } from 'react';
import { 
  Users, ShoppingBag, Eye, DollarSign, 
  TrendingUp, Calendar, Download, Filter 
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { KpiCard, DashboardCharts } from '../components/DashboardComponents';
import { getAnalyticsData } from '../lib/mock-data';
import { formatCurrency, cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
  const { products } = useAppContext();
  
  const analyticsData = useMemo(() => getAnalyticsData(), []);

  const totalViews = products.reduce((sum, p) => sum + p.views, 0);
  const totalPurchases = products.reduce((sum, p) => sum + p.purchases, 0);
  const totalRevenue = products.reduce((sum, p) => sum + (p.purchases * p.price), 0);
  const conversionRate = ((totalPurchases / totalViews) * 100).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">Analytics Dashboard</h1>
          <p className="text-zinc-500 dark:text-zinc-400">Real-time performance metrics for your catalog.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
            <Calendar className="w-4 h-4" />
            <span>Last 30 Days</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <KpiCard 
          title="Total Products" 
          value={products.length} 
          change={12} 
          icon={ShoppingBag} 
          trend="up" 
        />
        <KpiCard 
          title="Total Views" 
          value={totalViews.toLocaleString()} 
          change={8.4} 
          icon={Eye} 
          trend="up" 
        />
        <KpiCard 
          title="Total Revenue" 
          value={formatCurrency(totalRevenue)} 
          change={15.2} 
          icon={DollarSign} 
          trend="up" 
        />
        <KpiCard 
          title="Conversion Rate" 
          value={`${conversionRate}%`} 
          change={2.1} 
          icon={TrendingUp} 
          trend="up" 
        />
      </div>

      {/* Charts Section */}
      <div className="mb-12">
        <DashboardCharts data={analyticsData} />
      </div>

      {/* Top Products Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Top Performing Products</h3>
          <button className="text-sm font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900/50">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Views</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Sales</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {products.sort((a, b) => b.purchases - a.purchases).slice(0, 5).map((p) => (
                <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                      <span className="text-sm font-bold text-zinc-900 dark:text-white">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">{p.categoryName}</td>
                  <td className="px-6 py-4 text-sm text-zinc-900 dark:text-white font-medium">{p.views.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-zinc-900 dark:text-white font-medium">{p.purchases.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-zinc-900 dark:text-white font-bold">{formatCurrency(p.purchases * p.price)}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      p.stock > 20 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                    )}>
                      {p.stock > 20 ? 'In Stock' : 'Low Stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
