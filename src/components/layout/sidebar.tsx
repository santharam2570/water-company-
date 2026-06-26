"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  Truck,
  RefreshCw,
  Factory,
  Warehouse,
  Boxes,
  CreditCard,
  FileText,
  Receipt,
  UserCog,
  BarChart3,
  Settings,
  Droplets,
  Building2,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Customer Management", icon: Users },
  { href: "/users", label: "User Management", icon: UserPlus },
  { href: "/employees", label: "Employee Management", icon: UserCog },
  { href: "/orders", label: "Sales Management", icon: ShoppingCart },
  { href: "/production", label: "Production Management", icon: Factory },
  { href: "/delivery", label: "Delivery Management", icon: Truck },
  { href: "/inventory", label: "Inventory Management", icon: Warehouse },
  { href: "/products", label: "Product Management", icon: Package },
  { href: "/subscriptions", label: "Subscriptions", icon: RefreshCw },
  { href: "/raw-materials", label: "Raw Materials", icon: Boxes },
  { href: "/suppliers", label: "Suppliers", icon: Building2 },
  { href: "/billing", label: "Billing & Payments", icon: CreditCard },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/expenses", label: "Expenses", icon: Receipt },
  { href: "/reports", label: "Reports & Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

const navSections = [
  {
    label: "Main",
    items: navItems.slice(0, 6),
  },
  {
    label: "Operations",
    items: navItems.slice(6, 11),
  },
  {
    label: "Finance",
    items: navItems.slice(11, 14),
  },
  {
    label: "Management",
    items: navItems.slice(14),
  },
];

function SidebarNavLink({
  href,
  label,
  icon: Icon,
  isActive,
  index,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      <Link
        href={href}
        className={cn(
          "group relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300",
          isActive
            ? "text-white"
            : "text-sidebar-foreground/75 hover:bg-white/8 hover:text-white"
        )}
      >
        {isActive && (
          <motion.span
            layoutId="sidebar-active"
            className="absolute inset-0 rounded-xl bg-[oklch(0.48_0.18_255)]"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        <Icon
          className={cn(
            "relative z-10 h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:scale-110",
            isActive ? "text-white" : "text-sidebar-foreground/60 group-hover:text-white"
          )}
        />
        <span className="relative z-10 truncate">{label}</span>
      </Link>
    </motion.li>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-[270px] flex-col bg-sidebar text-sidebar-foreground shrink-0 shadow-[4px_0_24px_-4px_rgba(15,23,42,0.25)]">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-5 pt-6 pb-5"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl water-shimmer shadow-lg shadow-blue-900/40"
          >
            <Droplets className="h-6 w-6 text-white drop-shadow-sm" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-sidebar" />
          </motion.div>
          <div>
            <p className="text-base font-bold tracking-wide text-white">AIYRA AQUA</p>
            <p className="text-[11px] text-sidebar-foreground/55 leading-snug">
              Natural Purity, Trusted Quality
            </p>
          </div>
        </div>
      </motion.div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
        {navSections.map((section, sectionIndex) => {
          let linkIndex = navSections
            .slice(0, sectionIndex)
            .reduce((sum, s) => sum + s.items.length, 0);

          return (
            <div key={section.label} className={cn(sectionIndex > 0 && "mt-5")}>
              <p className="mb-2 px-4 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
                {section.label}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/dashboard" && pathname.startsWith(item.href));
                  const index = linkIndex++;
                  return (
                    <SidebarNavLink
                      key={item.href}
                      {...item}
                      isActive={isActive}
                      index={index}
                    />
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mx-4 mb-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5"
      >
        <div className="relative h-24 water-shimmer opacity-80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.25),transparent_70%)]" />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2"
          >
            <Droplets className="h-10 w-10 text-white/90 drop-shadow-lg" />
          </motion.div>
        </div>
        <div className="px-4 py-3 text-center">
          <p className="text-xs font-semibold text-white">Aiyra Aqua</p>
          <p className="text-[10px] text-sidebar-foreground/50 mt-0.5">
            Local Purity, Global Trust
          </p>
        </div>
      </motion.div>
    </aside>
  );
}
export { navSections };

