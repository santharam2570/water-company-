import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  Factory,
  Warehouse,
  Truck,
  Users,
  Receipt,
  Download,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { reportDefinitions } from "@/lib/data/mock-data";

const iconMap: Record<string, typeof BarChart3> = {
  "daily-sales": TrendingUp,
  "monthly-revenue": BarChart3,
  production: Factory,
  stock: Warehouse,
  "delivery-performance": Truck,
  "customer-growth": Users,
  expense: Receipt,
};

const colorMap: Record<string, { color: string; bg: string }> = {
  Sales: { color: "text-blue-600", bg: "bg-blue-50" },
  Finance: { color: "text-emerald-600", bg: "bg-emerald-50" },
  Operations: { color: "text-purple-600", bg: "bg-purple-50" },
  Inventory: { color: "text-cyan-600", bg: "bg-cyan-50" },
  Delivery: { color: "text-orange-600", bg: "bg-orange-50" },
  Customers: { color: "text-indigo-600", bg: "bg-indigo-50" },
};

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Generate and download business reports</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reportDefinitions.map((report) => {
          const Icon = iconMap[report.slug] ?? BarChart3;
          const colors = colorMap[report.category] ?? { color: "text-blue-600", bg: "bg-blue-50" };
          return (
            <Link
              key={report.slug}
              href={`/reports/${report.slug}`}
              className="dashboard-card p-5 group block"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-xl p-2.5 ${colors.bg}`}>
                  <Icon className={`h-5 w-5 ${colors.color}`} />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <h3 className="text-base font-bold mt-4 group-hover:text-primary transition-colors">{report.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">
                View Report <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
