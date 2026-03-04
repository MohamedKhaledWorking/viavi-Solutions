import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, ShoppingBag, Eye, DollarSign } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';

interface KpiCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ElementType;
  trend: 'up' | 'down';
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, icon: Icon, trend }) => (
  <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
        <Icon className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
      </div>
      <div className={cn(
        "flex items-center text-xs font-bold px-2 py-1 rounded-full",
        trend === 'up' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
      )}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
        {change}%
      </div>
    </div>
    <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">{title}</h3>
    <p className="text-2xl font-bold text-zinc-900 dark:text-white">{value}</p>
  </div>
);

export const ChartContainer: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
    <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-6">{title}</h3>
    <div className="h-[300px] w-full">
      {children}
    </div>
  </div>
);

const COLORS = ['#18181b', '#3f3f46', '#71717a', '#a1a1aa', '#d4d4d8', '#e4e4e7', '#f4f4f5', '#fafafa'];

export const DashboardCharts: React.FC<{ data: any }> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartContainer title="Views Over Time">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.viewsOverTime}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#18181b" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#18181b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Area type="monotone" dataKey="views" stroke="#18181b" fillOpacity={1} fill="url(#colorViews)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>

      <ChartContainer title="Purchases Over Time">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.purchasesOverTime}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <Tooltip 
              cursor={{ fill: '#f4f4f5' }}
              contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="purchases" fill="#18181b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>

      <ChartContainer title="Category Distribution">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data.categoryDistribution}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {data.categoryDistribution.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>

      <ChartContainer title="Conversion Funnel">
        <div className="flex flex-col justify-center h-full space-y-6">
          {[
            { label: 'Total Views', value: '45,231', color: 'bg-zinc-900' },
            { label: 'Added to Cart', value: '12,450', color: 'bg-zinc-700' },
            { label: 'Purchased', value: '3,120', color: 'bg-zinc-500' }
          ].map((item, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-500">{item.label}</span>
                <span className="text-zinc-900 font-bold">{item.value}</span>
              </div>
              <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full", item.color)} style={{ width: `${100 - (i * 30)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </ChartContainer>
    </div>
  );
};
