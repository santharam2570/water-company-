"use client";

import { Bell, ChevronDown, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MobileSidebar } from "./mobile-sidebar";

function getSubtitle(title: string): string {
  if (title === "Dashboard") return "Welcome back, Admin!";
  if (title.startsWith("Add ") || title.startsWith("Create ")) {
    return "Fill in the details below";
  }
  if (title.endsWith("Details")) {
    return `View and manage ${title.toLowerCase()}`;
  }
  return `Manage your ${title.toLowerCase()}`;
}

export function Header({ title }: { title: string }) {
  const isDashboard = title === "Dashboard";
  const subtitle = getSubtitle(title);

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
      <div className="flex h-[72px] items-center gap-4 px-4 lg:px-8">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden shrink-0 rounded-xl">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[270px] p-0 border-0">
            <MobileSidebar />
          </SheetContent>
        </Sheet>

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 min-w-0"
        >
          <h2 className="text-xl lg:text-2xl font-bold text-[oklch(0.28_0.06_260)] truncate">
            {isDashboard ? "Admin Dashboard" : title}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5 hidden sm:block">
            {subtitle}
          </p>
        </motion.div>

        <div className="flex items-center gap-2 lg:gap-4 shrink-0">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-xl h-10 w-10 hover:bg-primary/5"
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white shadow-sm"
              >
                3
              </motion.span>
            </Button>
          </motion.div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-white px-2 py-1.5 pl-1.5 shadow-sm transition-shadow hover:shadow-md"
              >
                <Avatar className="h-9 w-9 ring-2 ring-primary/20">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-[oklch(0.45_0.15_270)] text-primary-foreground text-xs font-bold">
                    AD
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:block text-sm font-semibold text-foreground pr-1">
                  Admin
                </span>
                <ChevronDown className="hidden md:block h-4 w-4 text-muted-foreground" />
              </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
