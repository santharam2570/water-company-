import { Sidebar } from "@/components/layout/sidebar";
import { DynamicHeader } from "@/components/layout/dynamic-header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[oklch(0.965_0.01_250)]">
      <Sidebar />
      <div className="flex flex-1 flex-col min-w-0">
        <DynamicHeader />
        <main className="flex-1 overflow-auto px-4 py-5 lg:px-8 lg:py-6">{children}</main>
        <footer className="border-t border-border/40 bg-white/50 px-4 py-4 text-center text-xs text-muted-foreground lg:px-8">
          © {new Date().getFullYear()} Aiyra Aqua. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
