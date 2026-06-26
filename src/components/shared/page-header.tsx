"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" as const },
  }),
};

export function PageHeader({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between", className)}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2 mt-3 sm:mt-0">{children}</div>}
    </div>
  );
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel,
  link,
  iconBg,
  iconColor,
  index = 0,
  negativeTrend,
}: {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: number;
  trendLabel?: string;
  link?: { label: string; href: string };
  iconBg: string;
  iconColor: string;
  index?: number;
  negativeTrend?: boolean;
}) {
  const isNegative = negativeTrend ?? (trend !== undefined && trend < 0);

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="dashboard-card p-5 cursor-default"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2 min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
          {trend !== undefined && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.08 }}
              className={cn(
                "text-xs font-semibold flex items-center gap-0.5",
                isNegative ? "text-red-500" : "text-emerald-600"
              )}
            >
              <span>{isNegative ? "↓" : "↑"}</span>
              {Math.abs(trend)}% {trendLabel}
            </motion.p>
          )}
          {link && (
            <Link
              href={link.href}
              className="inline-block text-xs text-primary font-semibold hover:underline transition-colors"
            >
              {link.label}
            </Link>
          )}
        </div>
        <motion.div
          whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
          transition={{ duration: 0.4 }}
          className={cn("rounded-xl p-3 shrink-0 shadow-sm", iconBg)}
        >
          <Icon className={cn("h-5 w-5", iconColor)} />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Ready for Delivery": "bg-blue-50 text-blue-700 border-blue-200",
    Processing: "bg-blue-50 text-blue-700 border-blue-200",
    Confirmed: "bg-purple-50 text-purple-700 border-purple-200",
    Pending: "bg-orange-50 text-orange-700 border-orange-200",
    Cancelled: "bg-red-50 text-red-700 border-red-200",
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Low Stock": "bg-orange-50 text-orange-700 border-orange-200",
    "Out of Stock": "bg-red-50 text-red-700 border-red-200",
    Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Overdue: "bg-red-50 text-red-700 border-red-200",
    Draft: "bg-gray-50 text-gray-700 border-gray-200",
    Partial: "bg-amber-50 text-amber-700 border-amber-200",
    "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
    Passed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Paused: "bg-amber-50 text-amber-700 border-amber-200",
    Expired: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        styles[status] ?? "bg-gray-50 text-gray-700 border-gray-200"
      )}
    >
      {status}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    Bottle: "bg-blue-50 text-blue-700",
    Can: "bg-purple-50 text-purple-700",
    Package: "bg-orange-50 text-orange-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        styles[category] ?? "bg-gray-50 text-gray-700"
      )}
    >
      {category}
    </span>
  );
}
