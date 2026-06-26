"use client";

import { useState } from "react";
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  IndianRupee,
  ShoppingCart,
  AlertTriangle,
  Layers,
  ChevronDown,
  Package,
  Truck,
  CreditCard,
  Bell,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCard, StatusBadge } from "@/components/shared/page-header";
import {
  dashboardStats,
  salesChartData,
  ordersChartData,
  stockChartData,
  orders,
  recentActivities,
  formatCurrency,
} from "@/lib/data/mock-data";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.35 + i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const listItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.5 + i * 0.08, duration: 0.35 },
  }),
};

function ChartCard({
  title,
  children,
  index,
}: {
  title: string;
  children: React.ReactNode;
  index: number;
}) {
  const [period, setPeriod] = useState("month");

  return (
    <motion.div
      custom={index}
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      className="dashboard-card p-5 lg:p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-foreground">{title}</h3>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="h-8 w-[130px] rounded-lg border-border/60 text-xs font-medium bg-muted/40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {children}
    </motion.div>
  );
}

export default function DashboardPage() {
  const [chartReady, setChartReady] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          index={0}
          title="Total Sales"
          value={formatCurrency(dashboardStats.totalSales)}
          icon={IndianRupee}
          trend={dashboardStats.salesGrowth}
          trendLabel="from last month"
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          index={1}
          title="Total Orders"
          value={dashboardStats.totalOrders.toLocaleString()}
          icon={ShoppingCart}
          trend={dashboardStats.ordersGrowth}
          trendLabel="from last month"
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          index={2}
          title="Total Revenue"
          value={formatCurrency(dashboardStats.totalRevenue)}
          icon={CreditCard}
          trend={dashboardStats.revenueGrowth}
          trendLabel="from last month"
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
        <StatCard
          index={3}
          title="Total Stock Items"
          value={String(dashboardStats.totalStockItems)}
          icon={Layers}
          trend={dashboardStats.stockGrowth}
          trendLabel="from last month"
          negativeTrend
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
        />
        <StatCard
          index={4}
          title="Low Stock Items"
          value={String(dashboardStats.lowStockItems)}
          icon={AlertTriangle}
          link={{ label: "View details", href: "/inventory" }}
          iconBg="bg-cyan-50"
          iconColor="text-cyan-600"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Sales Overview" index={0}>
          <ResponsiveContainer width="100%" height={280} onResize={() => setChartReady(true)}>
            <LineChart data={salesChartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.015 250)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "oklch(0.52 0.02 255)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "oklch(0.52 0.02 255)" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid oklch(0.91 0.015 250)",
                  boxShadow: "0 4px 20px -4px rgba(30,58,138,0.12)",
                }}
                formatter={(value) => [formatCurrency(Number(value)), "Sales"]}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3b82f6"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#3b82f6", strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 6, fill: "#3b82f6", stroke: "#fff", strokeWidth: 2 }}
                isAnimationActive
                animationDuration={chartReady ? 1200 : 0}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Orders Overview" index={1}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ordersChartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.015 250)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "oklch(0.52 0.02 255)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "oklch(0.52 0.02 255)" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid oklch(0.91 0.015 250)",
                  boxShadow: "0 4px 20px -4px rgba(30,58,138,0.12)",
                }}
                formatter={(value) => [value, "Orders"]}
              />
              <Bar
                dataKey="orders"
                fill="#3b82f6"
                radius={[6, 6, 0, 0]}
                isAnimationActive
                animationDuration={1200}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <motion.div
          custom={2}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="dashboard-card p-5 lg:p-6"
        >
          <h3 className="text-base font-bold text-foreground mb-4">Stock Status</h3>
          <div className="relative">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={stockChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                  isAnimationActive
                  animationDuration={1400}
                  animationEasing="ease-out"
                >
                  {stockChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-2xl font-bold text-foreground">{dashboardStats.totalStockItems}</p>
              <p className="text-xs text-muted-foreground font-medium">Total Items</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {stockChartData.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-2 text-xs"
              >
                <div
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-muted-foreground">
                  {item.name} ({item.value}%)
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          custom={3}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="dashboard-card p-5 lg:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-foreground">Recent Orders</h3>
            <Link
              href="/orders"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-0.5"
            >
              View all <ChevronDown className="h-3 w-3 -rotate-90" />
            </Link>
          </div>
          <div className="space-y-3">
            {orders.slice(0, 4).map((order, i) => (
              <motion.div
                key={order.id}
                custom={i}
                variants={listItemVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-muted/20 px-4 py-3 transition-colors hover:bg-muted/40"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">#ORD-{order.id}</p>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {order.date} · {order.customerName}
                  </p>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <p className="text-sm font-bold">{formatCurrency(order.amount)}</p>
                  <StatusBadge status={order.status} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          custom={4}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="dashboard-card p-5 lg:p-6"
        >
          <h3 className="text-base font-bold text-foreground mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, i) => (
              <motion.div
                key={activity.id}
                custom={i}
                variants={listItemVariants}
                initial="hidden"
                animate="visible"
                className="flex gap-3"
              >
                <div className="relative flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activity.color} shadow-sm`}
                  >
                    {i === 0 && <ShoppingCart className="h-3.5 w-3.5 text-white" />}
                    {i === 1 && <Package className="h-3.5 w-3.5 text-white" />}
                    {i === 2 && <Truck className="h-3.5 w-3.5 text-white" />}
                    {i === 3 && <AlertTriangle className="h-3.5 w-3.5 text-white" />}
                    {i === 4 && <Bell className="h-3.5 w-3.5 text-white" />}
                  </motion.div>
                  {i < recentActivities.length - 1 && (
                    <div className="w-px flex-1 bg-border/60 mt-1 min-h-[16px]" />
                  )}
                </div>
                <div className="pb-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground leading-tight">
                    {activity.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {activity.description}
                  </p>
                  <p className="text-[10px] text-muted-foreground/70 mt-1 font-medium">
                    {activity.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
