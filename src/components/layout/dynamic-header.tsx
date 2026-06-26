"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/customers": "Customer Management",
  "/products": "Product Management",
  "/orders": "Sales Management",
  "/delivery": "Delivery Management",
  "/subscriptions": "Subscriptions",
  "/production": "Production Management",
  "/inventory": "Inventory Management",
  "/raw-materials": "Raw Materials",
  "/suppliers": "Suppliers",
  "/billing": "Billing & Payments",
  "/invoices": "Invoices",
  "/expenses": "Expenses",
  "/employees": "Employee Management",
  "/users": "User Management",
  "/reports": "Reports & Analytics",
  "/settings": "Settings",
};

const detailTitles: Record<string, string> = {
  customers: "Customer Details",
  orders: "Order Details",
  products: "Product Details",
  users: "User Details",
  employees: "Employee Details",
  delivery: "Delivery Details",
  subscriptions: "Subscription Details",
  production: "Batch Details",
  "raw-materials": "Material Details",
  suppliers: "Supplier Details",
  billing: "Payment Details",
  invoices: "Invoice Details",
  expenses: "Expense Details",
  inventory: "Inventory Details",
  reports: "Report Details",
  settings: "Settings",
};

const newPageTitles: Record<string, string> = {
  customers: "Add Customer",
  orders: "Create Order",
  products: "Add Product",
  employees: "Add Employee",
  users: "Add User",
};

function getPageTitle(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length >= 3 && segments[0] === "invoices" && segments[2] === "preview") {
    return "Invoice Preview";
  }

  if (segments.length >= 2) {
    const section = segments[0];
    const sub = segments[1];

    if (sub === "new") {
      const newTitle = newPageTitles[section];
      if (newTitle) return newTitle;
    }

    const detailTitle = detailTitles[section];
    if (detailTitle) return detailTitle;
  }

  for (const [path, title] of Object.entries(pageTitles)) {
    if (pathname === path || pathname.startsWith(path + "/")) return title;
  }
  return "Dashboard";
}

export function DynamicHeader() {
  const pathname = usePathname();
  return <Header title={getPageTitle(pathname)} />;
}
