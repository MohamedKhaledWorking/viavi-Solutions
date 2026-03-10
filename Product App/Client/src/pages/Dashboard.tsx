import React, { useEffect, useMemo, useState } from "react";
import { Eye, BarChart3, Package, Layers3, RefreshCw } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { apiGet } from "../lib/api";

type DailyViewsDto = {
  date: string;
  views: number;
};

type TopProductDto = {
  productId: string;
  productName: string;
  views: number;
};

type CategoryViewsDto = {
  categoryName: string;
  views: number;
};

type AnalyticsSummaryDto = {
  totalViews: number;
  viewsOverTime: DailyViewsDto[];
  topViewedProducts: TopProductDto[];
  categoryDistribution: CategoryViewsDto[];
};

const Dashboard: React.FC = () => {
  const [data, setData] = useState<AnalyticsSummaryDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError(null);
      const res = await apiGet<AnalyticsSummaryDto>("/api/analytics/dashboard");
      setData(res);
    } catch (err) {
      console.error("Failed to load analytics dashboard:", err);
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalTopProductsViews = useMemo(() => {
    return (
      data?.topViewedProducts?.reduce((sum, item) => sum + item.views, 0) ?? 0
    );
  }, [data]);

  const totalCategories = data?.categoryDistribution?.length ?? 0;
  const totalTrackedProducts = data?.topViewedProducts?.length ?? 0;

  const pieData = useMemo(() => {
    return data?.categoryDistribution ?? [];
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-500 dark:border-zinc-700 dark:border-t-emerald-500" />
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Loading dashboard...
          </h2>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Fetching analytics from MongoDB
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900/40 dark:bg-red-950/20">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400">
            Failed to load dashboard
          </h2>
          <p className="mt-3 text-sm text-red-600 dark:text-red-300">{error}</p>
          <button
            onClick={() => loadDashboard()}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:scale-[1.02]"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const isEmpty =
    !data ||
    (data.totalViews === 0 &&
      data.viewsOverTime.length === 0 &&
      data.topViewedProducts.length === 0 &&
      data.categoryDistribution.length === 0);

  if (isEmpty) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 ">
        <div className="max-w-lg w-full rounded-3xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900 ">
          <BarChart3 className="mx-auto mb-4 h-12 w-12 text-emerald-500" />
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
            No analytics data yet
          </h2>
          <p className="mt-3 text-zinc-500 dark:text-zinc-400">
            Start viewing product pages in the app and analytics will appear
            here.
          </p>
          <button
            onClick={() => loadDashboard()}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:scale-[1.02]"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 max-w-3/4 mx-auto">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Analytics Dashboard
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Live product analytics powered by MongoDB.
          </p>
        </div>

        <button
          onClick={() => loadDashboard(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-2 self-start rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh Data
        </button>
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Total Views
              </p>
              <h3 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
                {data?.totalViews ?? 0}
              </h3>
            </div>
            <div className="rounded-2xl bg-emerald-100 p-3 dark:bg-emerald-500/10">
              <Eye className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Top Products Tracked
              </p>
              <h3 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
                {totalTrackedProducts}
              </h3>
            </div>
            <div className="rounded-2xl bg-blue-100 p-3 dark:bg-blue-500/10">
              <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Views in Top Products
              </p>
              <h3 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
                {totalTopProductsViews}
              </h3>
            </div>
            <div className="rounded-2xl bg-purple-100 p-3 dark:bg-purple-500/10">
              <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Categories Viewed
              </p>
              <h3 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
                {totalCategories}
              </h3>
            </div>
            <div className="rounded-2xl bg-orange-100 p-3 dark:bg-orange-500/10">
              <Layers3 className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Views Over Time */}
      <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Views Over Time
          </h2>
          <p className="mt-1 text-zinc-500 dark:text-zinc-400">
            Daily product views recorded in analytics events.
          </p>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data?.viewsOverTime ?? []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="views" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 xl:grid-cols-2">
        {/* Top Viewed Products */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Top Viewed Products
            </h2>
            <p className="mt-1 text-zinc-500 dark:text-zinc-400">
              Products with the highest number of view events.
            </p>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.topViewedProducts ?? []} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="productName" width={120} />
                <Tooltip />
                <Bar dataKey="views" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Category Distribution
            </h2>
            <p className="mt-1 text-zinc-500 dark:text-zinc-400">
              How views are distributed across categories.
            </p>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="views"
                  nameKey="categoryName"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Raw summary cards */}
      <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Top Products Summary
        </h2>
        <p className="mt-1 mb-6 text-zinc-500 dark:text-zinc-400">
          Quick list of your most viewed products.
        </p>

        <div className="space-y-3">
          {(data?.topViewedProducts ?? []).length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400">
              No top viewed products yet.
            </p>
          ) : (
            data!.topViewedProducts.map((product, index) => (
              <div
                key={product.productId}
                className="flex items-center justify-between rounded-2xl border border-zinc-200 px-4 py-3 dark:border-zinc-800"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">
                      {product.productName}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Product ID: {product.productId}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-zinc-900 dark:text-white">
                    {product.views}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    views
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
