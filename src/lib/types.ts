export type CustomerType = "Retail" | "Wholesale" | "Corporate";
export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Ready for Delivery"
  | "Delivered"
  | "Cancelled";
export type PaymentMode = "Cash" | "UPI" | "Card" | "Bank Transfer";
export type PaymentStatus = "Paid" | "Pending" | "Partial";
export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Draft";
export type ProductCategory = "Bottle" | "Can" | "Package";
export type SubscriptionFrequency = "Daily" | "Weekly" | "Monthly";
export type UserRole =
  | "Super Admin"
  | "Admin Manager"
  | "Production Manager"
  | "Delivery Staff"
  | "Sales Staff";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  location: string;
  type: CustomerType;
  gstNumber?: string;
  registrationDate: string;
  status: "Active" | "Inactive";
  totalOrders: number;
  totalSpent: number;
  outstandingBalance: number;
  creditLimit: number;
  activeSubscriptions: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  sku: string;
  size: string;
  price: number;
  gst: number;
  stock: number;
  maxStock: number;
  status: "Active" | "Low Stock" | "Out of Stock";
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  items: { product: string; quantity: number }[];
  amount: number;
  status: OrderStatus;
}

export interface Payment {
  id: string;
  customerId: string;
  date: string;
  amount: number;
  mode: PaymentMode;
  status: PaymentStatus;
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  orderId?: string;
  date: string;
  dueDate: string;
  amount: number;
  gst: number;
  status: InvoiceStatus;
  items: { description: string; quantity: number; rate: number }[];
}

export interface Delivery {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  items: string;
  driver: string;
  vehicle: string;
  status: "Delivered" | "In Progress" | "Pending";
}

export interface Subscription {
  id: string;
  customerId: string;
  customerName: string;
  product: string;
  quantity: number;
  frequency: SubscriptionFrequency;
  amount: number;
  status: "Active" | "Paused" | "Expired";
  nextDelivery: string;
}

export interface ProductionBatch {
  id: string;
  batchNo: string;
  product: string;
  quantity: number;
  manufacturingDate: string;
  expiryDate: string;
  qualityCheck: "Passed" | "Pending" | "Failed";
}

export interface RawMaterial {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  minStock: number;
  supplier: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  materials: string[];
  pendingPayment: number;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  phone: string;
  department: string;
  status: "Active" | "On Leave";
  salary: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "Active" | "Inactive";
}

export interface InventoryItem {
  product: string;
  openingStock: number;
  sold: number;
  remaining: number;
  maxCapacity: number;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  vendor?: string;
  paymentMode?: PaymentMode;
  notes?: string;
}

export interface ReportDefinition {
  slug: string;
  title: string;
  description: string;
  category: string;
  metrics: { label: string; value: string }[];
}
