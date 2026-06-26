"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Droplets } from "lucide-react";
import { cn } from "@/lib/utils";
import { navSections } from "./sidebar";

export function MobileSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl water-shimmer shadow-lg">
            <Droplets className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-base font-bold text-white">AIYRA AQUA</p>
            <p className="text-[11px] text-sidebar-foreground/55">
              Natural Purity, Trusted Quality
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2">
        {navSections.map((section, sectionIndex) => (
          <div key={section.label} className={cn(sectionIndex > 0 && "mt-5")}>
            <p className="mb-2 px-4 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
              {section.label}
            </p>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300",
                        isActive
                          ? "sidebar-nav-active"
                          : "text-sidebar-foreground/75 hover:bg-white/8 hover:text-white"
                      )}
                    >
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mx-4 mb-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
          <Droplets className="mx-auto h-8 w-8 text-white/80" />
        </motion.div>
        <p className="mt-2 text-xs font-semibold text-white">Aiyra Aqua</p>
        <p className="text-[10px] text-sidebar-foreground/50">Local Purity, Global Trust</p>
      </div>
    </div>
  );
}
