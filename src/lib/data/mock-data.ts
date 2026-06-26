import type {
  Customer,
  Delivery,
  Employee,
  Expense,
  InventoryItem,
  Invoice,
  Order,
  Payment,
  Product,
  ProductionBatch,
  RawMaterial,
  ReportDefinition,
  Subscription,
  Supplier,
  User,
} from "../types";

export const dashboardStats = {
  totalSales: 245680,
  salesGrowth: 12.5,
  totalOrders: 258,
  ordersGrowth: 8.4,
  totalProduction: 12450,
  productionGrowth: 10.3,
  lowStockItems: 18,
  totalStockItems: 320,
  stockGrowth: -3.2,
  revenueGrowth: 15.7,
  totalCustomers: 1245,
  customersGrowth: 15.6,
  totalRevenue: 245680,
  totalPayments: 210300,
  pendingPayments: 35380,
  activeSubscriptions: 320,
};

export const salesChartData = [
  { day: "May 1", sales: 6200 },
  { day: "May 5", sales: 8100 },
  { day: "May 10", sales: 7400 },
  { day: "May 15", sales: 9800 },
  { day: "May 20", sales: 11200 },
  { day: "May 25", sales: 10500 },
  { day: "May 31", sales: 12800 },
];

export const ordersChartData = [
  { day: "May 1", orders: 32 },
  { day: "May 5", orders: 45 },
  { day: "May 10", orders: 38 },
  { day: "May 15", orders: 52 },
  { day: "May 20", orders: 48 },
  { day: "May 25", orders: 61 },
  { day: "May 31", orders: 55 },
];

export const stockChartData = [
  { name: "In Stock", value: 56, color: "#22c55e" },
  { name: "Available", value: 28, color: "#3b82f6" },
  { name: "Low Stock", value: 6, color: "#f97316" },
  { name: "Out of Stock", value: 10, color: "#ef4444" },
];

export const recentActivities = [
  {
    id: "1",
    title: "New order received",
    description: "Order #ORD-1256 from ABC Hotel",
    time: "2 min ago",
    color: "bg-blue-500",
  },
  {
    id: "2",
    title: "Stock updated",
    description: "20L Can inventory replenished (+500 units)",
    time: "15 min ago",
    color: "bg-emerald-500",
  },
  {
    id: "3",
    title: "Delivery completed",
    description: "Order #ORD-1250 delivered to Green Valley",
    time: "1 hour ago",
    color: "bg-purple-500",
  },
  {
    id: "4",
    title: "Low stock alert",
    description: "500ml Bottle below minimum threshold",
    time: "2 hours ago",
    color: "bg-orange-500",
  },
  {
    id: "5",
    title: "Payment received",
    description: "₹12,450 from Metro Wholesale Traders",
    time: "3 hours ago",
    color: "bg-cyan-500",
  },
];

export const productionChartData = [
  { name: "20L Can", value: 5200, color: "#3b82f6" },
  { name: "1L Bottle", value: 3800, color: "#8b5cf6" },
  { name: "500ml Bottle", value: 2100, color: "#06b6d4" },
  { name: "250ml Bottle", value: 1350, color: "#10b981" },
];

export const customers: Customer[] = [
  {
    id: "1",
    name: "ABC Hotel",
    phone: "+91 98765 43210",
    email: "contact@abchotel.com",
    address: "123 Main Street, Anna Nagar, Chennai - 600040",
    location: "Chennai, Tamil Nadu",
    type: "Corporate",
    gstNumber: "33AABCU9603R1ZM",
    registrationDate: "15-01-2024",
    status: "Active",
    totalOrders: 48,
    totalSpent: 124560,
    outstandingBalance: 12450,
    creditLimit: 25000,
    activeSubscriptions: 2,
  },
  {
    id: "2",
    name: "Green Valley Restaurant",
    phone: "+91 87654 32109",
    email: "info@greenvalley.com",
    address: "45 Park Avenue, T Nagar, Chennai - 600017",
    location: "Chennai, Tamil Nadu",
    type: "Corporate",
    gstNumber: "33AABCG1234R1Z5",
    registrationDate: "22-03-2024",
    status: "Active",
    totalOrders: 32,
    totalSpent: 86500,
    outstandingBalance: 5200,
    creditLimit: 15000,
    activeSubscriptions: 1,
  },
  {
    id: "3",
    name: "Rajesh Kumar",
    phone: "+91 76543 21098",
    email: "rajesh.k@gmail.com",
    address: "78 Lake View Road, Adyar, Chennai - 600020",
    location: "Chennai, Tamil Nadu",
    type: "Retail",
    registrationDate: "10-06-2024",
    status: "Active",
    totalOrders: 15,
    totalSpent: 12400,
    outstandingBalance: 0,
    creditLimit: 5000,
    activeSubscriptions: 1,
  },
  {
    id: "4",
    name: "Metro Wholesale Traders",
    phone: "+91 65432 10987",
    email: "orders@metrowholesale.com",
    address: "Industrial Area, Ambattur, Chennai - 600058",
    location: "Chennai, Tamil Nadu",
    type: "Wholesale",
    gstNumber: "33AABCM5678R1Z2",
    registrationDate: "05-02-2024",
    status: "Active",
    totalOrders: 65,
    totalSpent: 245000,
    outstandingBalance: 18500,
    creditLimit: 50000,
    activeSubscriptions: 0,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "250ml Bottle",
    category: "Bottle",
    sku: "AA-250",
    size: "250 ml",
    price: 10,
    gst: 18,
    stock: 2450,
    maxStock: 5000,
    status: "Active",
  },
  {
    id: "2",
    name: "500ml Bottle",
    category: "Bottle",
    sku: "AA-500",
    size: "500 ml",
    price: 18,
    gst: 18,
    stock: 1850,
    maxStock: 4000,
    status: "Active",
  },
  {
    id: "3",
    name: "1 Liter Bottle",
    category: "Bottle",
    sku: "AA-1L",
    size: "1 Liter",
    price: 30,
    gst: 18,
    stock: 1200,
    maxStock: 3000,
    status: "Active",
  },
  {
    id: "4",
    name: "20 Liter Can",
    category: "Can",
    sku: "AA-20L",
    size: "20 Liter",
    price: 60,
    gst: 18,
    stock: 750,
    maxStock: 1000,
    status: "Active",
  },
  {
    id: "5",
    name: "Custom Package",
    category: "Package",
    sku: "AA-CUST",
    size: "Custom",
    price: 500,
    gst: 18,
    stock: 150,
    maxStock: 500,
    status: "Low Stock",
  },
];

export const orders: Order[] = [
  {
    id: "1001",
    customerId: "1",
    customerName: "ABC Hotel",
    date: "26-06-2026",
    items: [{ product: "20L Can", quantity: 10 }],
    amount: 6000,
    status: "Delivered",
  },
  {
    id: "1002",
    customerId: "2",
    customerName: "Green Valley Restaurant",
    date: "26-06-2026",
    items: [{ product: "1L Bottle", quantity: 50 }],
    amount: 1500,
    status: "Ready for Delivery",
  },
  {
    id: "1003",
    customerId: "3",
    customerName: "Rajesh Kumar",
    date: "25-06-2026",
    items: [{ product: "20L Can", quantity: 2 }],
    amount: 120,
    status: "Processing",
  },
  {
    id: "1004",
    customerId: "4",
    customerName: "Metro Wholesale Traders",
    date: "25-06-2026",
    items: [
      { product: "500ml Bottle", quantity: 200 },
      { product: "1L Bottle", quantity: 100 },
    ],
    amount: 6600,
    status: "Confirmed",
  },
  {
    id: "1005",
    customerId: "1",
    customerName: "ABC Hotel",
    date: "24-06-2026",
    items: [{ product: "Custom Package", quantity: 5 }],
    amount: 2500,
    status: "Pending",
  },
];

export const customerOrders: Order[] = [
  {
    id: "ORD-10048",
    customerId: "1",
    customerName: "ABC Hotel",
    date: "26-06-2026",
    items: [{ product: "20L Can", quantity: 10 }],
    amount: 6000,
    status: "Delivered",
  },
  {
    id: "ORD-10042",
    customerId: "1",
    customerName: "ABC Hotel",
    date: "24-06-2026",
    items: [{ product: "20L Can", quantity: 8 }],
    amount: 4800,
    status: "Delivered",
  },
  {
    id: "ORD-10038",
    customerId: "1",
    customerName: "ABC Hotel",
    date: "22-06-2026",
    items: [{ product: "1L Bottle", quantity: 30 }],
    amount: 900,
    status: "Delivered",
  },
  {
    id: "ORD-10035",
    customerId: "1",
    customerName: "ABC Hotel",
    date: "20-06-2026",
    items: [{ product: "20L Can", quantity: 12 }],
    amount: 7200,
    status: "Processing",
  },
];

export const invoices: Invoice[] = [
  {
    id: "INV-1001",
    customerId: "1",
    customerName: "ABC Hotel",
    orderId: "1001",
    date: "25-06-2026",
    dueDate: "05-07-2026",
    amount: 11800,
    gst: 1800,
    status: "Pending",
    items: [
      { description: "20L Can", quantity: 15, rate: 600 },
      { description: "1L Bottle", quantity: 20, rate: 20 },
    ],
  },
  {
    id: "INV-1002",
    customerId: "2",
    customerName: "Green Valley Restaurant",
    orderId: "1002",
    date: "24-06-2026",
    dueDate: "04-07-2026",
    amount: 8850,
    gst: 1350,
    status: "Paid",
    items: [{ description: "500ml Bottle", quantity: 150, rate: 50 }],
  },
  {
    id: "INV-1003",
    customerId: "3",
    customerName: "Rajesh Kumar",
    orderId: "1003",
    date: "22-06-2026",
    dueDate: "02-07-2026",
    amount: 23600,
    gst: 3600,
    status: "Overdue",
    items: [
      { description: "250ml Bottle", quantity: 200, rate: 80 },
      { description: "500ml Bottle", quantity: 100, rate: 50 },
    ],
  },
  {
    id: "INV-1004",
    customerId: "4",
    customerName: "Metro Wholesale Traders",
    orderId: "1004",
    date: "20-06-2026",
    dueDate: "30-06-2026",
    amount: 7200,
    gst: 1100,
    status: "Paid",
    items: [{ description: "20L Can", quantity: 12, rate: 600 }],
  },
  {
    id: "INV-1005",
    customerId: "1",
    customerName: "ABC Hotel",
    orderId: "1005",
    date: "26-06-2026",
    dueDate: "06-07-2026",
    amount: 3540,
    gst: 540,
    status: "Draft",
    items: [{ description: "1L Bottle", quantity: 150, rate: 20 }],
  },
];

export const payments: Payment[] = [
  {
    id: "PAY-501",
    customerId: "1",
    date: "25-06-2026",
    amount: 6000,
    mode: "UPI",
    status: "Paid",
  },
  {
    id: "PAY-498",
    customerId: "1",
    date: "22-06-2026",
    amount: 4800,
    mode: "Bank Transfer",
    status: "Paid",
  },
  {
    id: "PAY-495",
    customerId: "1",
    date: "18-06-2026",
    amount: 3500,
    mode: "Cash",
    status: "Paid",
  },
];

export const deliveries: Delivery[] = [
  {
    id: "1",
    orderId: "1001",
    customerName: "ABC Hotel",
    address: "123 Main Street, Anna Nagar",
    items: "2 x 20L Can",
    driver: "Kumar",
    vehicle: "TN 01 AB 1234",
    status: "Delivered",
  },
  {
    id: "2",
    orderId: "1002",
    customerName: "Green Valley Restaurant",
    address: "45 Park Avenue, T Nagar",
    items: "50 x 1L Bottle",
    driver: "Suresh",
    vehicle: "TN 02 CD 5678",
    status: "In Progress",
  },
  {
    id: "3",
    orderId: "1003",
    customerName: "Rajesh Kumar",
    address: "78 Lake View Road, Adyar",
    items: "2 x 20L Can",
    driver: "Kumar",
    vehicle: "TN 01 AB 1234",
    status: "Pending",
  },
];

export const subscriptions: Subscription[] = [
  {
    id: "SUB-001",
    customerId: "1",
    customerName: "ABC Hotel",
    product: "20L Can",
    quantity: 2,
    frequency: "Daily",
    amount: 3600,
    status: "Active",
    nextDelivery: "27-06-2026",
  },
  {
    id: "SUB-002",
    customerId: "1",
    customerName: "ABC Hotel",
    product: "1L Bottle",
    quantity: 20,
    frequency: "Weekly",
    amount: 600,
    status: "Active",
    nextDelivery: "01-07-2026",
  },
  {
    id: "SUB-003",
    customerId: "3",
    customerName: "Rajesh Kumar",
    product: "20L Can",
    quantity: 2,
    frequency: "Daily",
    amount: 1200,
    status: "Active",
    nextDelivery: "27-06-2026",
  },
];

export const productionBatches: ProductionBatch[] = [
  {
    id: "1",
    batchNo: "AQ20260625",
    product: "20L Can",
    quantity: 500,
    manufacturingDate: "25-06-2026",
    expiryDate: "25-12-2026",
    qualityCheck: "Passed",
  },
  {
    id: "2",
    batchNo: "AQ20260624",
    product: "1L Bottle",
    quantity: 1200,
    manufacturingDate: "24-06-2026",
    expiryDate: "24-12-2026",
    qualityCheck: "Passed",
  },
  {
    id: "3",
    batchNo: "AQ20260623",
    product: "500ml Bottle",
    quantity: 800,
    manufacturingDate: "23-06-2026",
    expiryDate: "23-12-2026",
    qualityCheck: "Pending",
  },
];

export const rawMaterials: RawMaterial[] = [
  {
    id: "1",
    name: "PET Bottles (500ml)",
    category: "Bottles",
    stock: 5000,
    unit: "Units",
    minStock: 1000,
    supplier: "PackWell Industries",
  },
  {
    id: "2",
    name: "Bottle Caps",
    category: "Caps",
    stock: 8500,
    unit: "Units",
    minStock: 2000,
    supplier: "CapTech Solutions",
  },
  {
    id: "3",
    name: "Product Labels",
    category: "Labels",
    stock: 3200,
    unit: "Rolls",
    minStock: 500,
    supplier: "PrintMax Labels",
  },
  {
    id: "4",
    name: "Shrink Wrap Film",
    category: "Packaging",
    stock: 450,
    unit: "Rolls",
    minStock: 100,
    supplier: "PackWell Industries",
  },
];

export const inventory: InventoryItem[] = [
  {
    product: "20L Can",
    openingStock: 1000,
    sold: 250,
    remaining: 750,
    maxCapacity: 1000,
  },
  {
    product: "1L Bottle",
    openingStock: 1500,
    sold: 300,
    remaining: 1200,
    maxCapacity: 3000,
  },
  {
    product: "500ml Bottle",
    openingStock: 2000,
    sold: 150,
    remaining: 1850,
    maxCapacity: 4000,
  },
  {
    product: "250ml Bottle",
    openingStock: 3000,
    sold: 550,
    remaining: 2450,
    maxCapacity: 5000,
  },
];

export const suppliers: Supplier[] = [
  {
    id: "1",
    name: "PackWell Industries",
    contact: "+91 98765 11111",
    email: "sales@packwell.com",
    materials: ["PET Bottles", "Shrink Wrap Film"],
    pendingPayment: 45000,
  },
  {
    id: "2",
    name: "CapTech Solutions",
    contact: "+91 87654 22222",
    email: "orders@captech.com",
    materials: ["Bottle Caps"],
    pendingPayment: 12000,
  },
  {
    id: "3",
    name: "PrintMax Labels",
    contact: "+91 76543 33333",
    email: "info@printmax.com",
    materials: ["Product Labels"],
    pendingPayment: 8500,
  },
];

export const employees: Employee[] = [
  {
    id: "1",
    name: "Kumar",
    role: "Delivery Staff",
    phone: "+91 98765 44444",
    department: "Delivery",
    status: "Active",
    salary: 18000,
  },
  {
    id: "2",
    name: "Suresh",
    role: "Delivery Staff",
    phone: "+91 87654 55555",
    department: "Delivery",
    status: "Active",
    salary: 18000,
  },
  {
    id: "3",
    name: "Priya",
    role: "Sales Staff",
    phone: "+91 76543 66666",
    department: "Sales",
    status: "Active",
    salary: 22000,
  },
  {
    id: "4",
    name: "Ravi",
    role: "Production Manager",
    phone: "+91 65432 77777",
    department: "Production",
    status: "Active",
    salary: 35000,
  },
];

export const users: User[] = [
  {
    id: "1",
    name: "Admin",
    email: "admin@aiyraaqua.com",
    role: "Super Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "Manager",
    email: "manager@aiyraaqua.com",
    role: "Admin Manager",
    status: "Active",
  },
  {
    id: "3",
    name: "Ravi",
    email: "ravi@aiyraaqua.com",
    role: "Production Manager",
    status: "Active",
  },
  {
    id: "4",
    name: "Kumar",
    email: "kumar@aiyraaqua.com",
    role: "Delivery Staff",
    status: "Active",
  },
];

export const customerNotifications = [
  {
    id: "1",
    message: "Order #ORD-10048 has been delivered successfully",
    time: "2 hours ago",
    type: "delivery",
  },
  {
    id: "2",
    message: "Payment of ₹6,000 received via UPI",
    time: "1 day ago",
    type: "payment",
  },
  {
    id: "3",
    message: "Subscription renewal due in 5 days",
    time: "2 days ago",
    type: "subscription",
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const expenses: Expense[] = [
  { id: "EXP-001", category: "Raw Materials", description: "PET Bottles purchase", amount: 45000, date: "25-06-2026", vendor: "PackWell Industries", paymentMode: "Bank Transfer", notes: "Bulk order for 500ml bottles" },
  { id: "EXP-002", category: "Utilities", description: "Electricity bill", amount: 12500, date: "24-06-2026", vendor: "TNEB", paymentMode: "UPI", notes: "June production unit bill" },
  { id: "EXP-003", category: "Transport", description: "Fuel for delivery vehicles", amount: 8200, date: "23-06-2026", vendor: "Indian Oil", paymentMode: "Card", notes: "Fleet refueling" },
  { id: "EXP-004", category: "Salaries", description: "June salary disbursement", amount: 93000, date: "01-06-2026", vendor: "Payroll", paymentMode: "Bank Transfer", notes: "Monthly staff salaries" },
];

export const reportDefinitions: ReportDefinition[] = [
  { slug: "daily-sales", title: "Daily Sales Report", description: "Sales breakdown by product and customer", category: "Sales", metrics: [{ label: "Today's Sales", value: "₹28,400" }, { label: "Orders", value: "42" }, { label: "Top Product", value: "20L Can" }] },
  { slug: "monthly-revenue", title: "Monthly Revenue Report", description: "Revenue trends and payment collection", category: "Finance", metrics: [{ label: "Revenue", value: "₹2,45,680" }, { label: "Collected", value: "₹2,10,300" }, { label: "Pending", value: "₹35,380" }] },
  { slug: "production", title: "Production Report", description: "Batch production and quality metrics", category: "Operations", metrics: [{ label: "Batches", value: "12" }, { label: "Total Output", value: "12,450 Ltrs" }, { label: "Pass Rate", value: "96%" }] },
  { slug: "stock", title: "Stock Report", description: "Inventory levels and stock movement", category: "Inventory", metrics: [{ label: "Total Items", value: "320" }, { label: "Low Stock", value: "18" }, { label: "Out of Stock", value: "4" }] },
  { slug: "delivery-performance", title: "Delivery Performance", description: "On-time delivery and driver metrics", category: "Delivery", metrics: [{ label: "On-Time Rate", value: "94%" }, { label: "Deliveries", value: "156" }, { label: "Avg. Time", value: "42 min" }] },
  { slug: "customer-growth", title: "Customer Growth Report", description: "New customers and retention rates", category: "Customers", metrics: [{ label: "New Customers", value: "48" }, { label: "Retention", value: "87%" }, { label: "Churn", value: "3%" }] },
  { slug: "expense", title: "Expense Report", description: "Business expenses by category", category: "Finance", metrics: [{ label: "Total Expenses", value: "₹1,58,700" }, { label: "Largest Category", value: "Salaries" }, { label: "vs Last Month", value: "+4.2%" }] },
];

export function getCustomerById(id: string): Customer | undefined {
  return customers.find((c) => c.id === id);
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getEmployeeById(id: string): Employee | undefined {
  return employees.find((e) => e.id === id);
}

export function getDeliveryById(id: string): Delivery | undefined {
  return deliveries.find((d) => d.id === id);
}

export function getSubscriptionById(id: string): Subscription | undefined {
  return subscriptions.find((s) => s.id === id);
}

export function getProductionBatchById(id: string): ProductionBatch | undefined {
  return productionBatches.find((b) => b.id === id);
}

export function getRawMaterialById(id: string): RawMaterial | undefined {
  return rawMaterials.find((m) => m.id === id);
}

export function getSupplierById(id: string): Supplier | undefined {
  return suppliers.find((s) => s.id === id);
}

export function getInvoiceById(id: string): Invoice | undefined {
  return invoices.find((i) => i.id === id);
}

export function getPaymentById(id: string): Payment | undefined {
  return payments.find((p) => p.id === id);
}

export function getExpenseById(id: string): Expense | undefined {
  return expenses.find((e) => e.id === id);
}

export function getInventoryBySlug(slug: string): InventoryItem | undefined {
  return inventory.find((i) => slugify(i.product) === slug);
}

const inventoryProductIds: Record<string, string> = {
  "20L Can": "4",
  "1L Bottle": "3",
  "500ml Bottle": "2",
  "250ml Bottle": "1",
};

export function getProductForInventory(item: InventoryItem): Product | undefined {
  const id = inventoryProductIds[item.product];
  return id ? getProductById(id) : undefined;
}

export function getReportBySlug(slug: string): ReportDefinition | undefined {
  return reportDefinitions.find((r) => r.slug === slug);
}

export function getOrdersByCustomerId(customerId: string): Order[] {
  return orders.filter((o) => o.customerId === customerId);
}

export function getPaymentsByCustomerId(customerId: string): Payment[] {
  return payments.filter((p) => p.customerId === customerId);
}

export function getInvoicesByCustomerId(customerId: string): Invoice[] {
  return invoices.filter((i) => i.customerId === customerId);
}

export function getDeliveryByOrderId(orderId: string): Delivery | undefined {
  return deliveries.find((d) => d.orderId === orderId);
}
