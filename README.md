# Aiyra Aqua Admin Dashboard

Professional admin dashboard for **Aiyra Aqua**, a local mineral water manufacturer. Built with Next.js 16, Tailwind CSS, and shadcn/ui.

## Features

- **Dashboard** — Sales, orders, production metrics, charts, inventory, and deliveries
- **Customer Management (CRM)** — Customer profiles, order/payment history, outstanding balance
- **Product Management** — Water products, pricing, GST, stock tracking
- **Order Management** — Order creation and status tracking
- **Delivery Management** — Driver, vehicle, and delivery scheduling
- **Subscription Management** — Daily/weekly/monthly 20L can plans
- **Production Management** — Batch tracking, quality checks, expiry dates
- **Inventory Management** — Stock in/out, low stock alerts
- **Raw Materials & Suppliers** — Material and supplier management
- **Billing & Payments** — Invoices, payment collection, credit tracking
- **Employee & User Management** — Roles and permissions
- **Reports & Analytics** — Business reports

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Recharts
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the dashboard.

## Project Structure

```
src/
├── app/(admin)/          # Admin routes with shared layout
│   ├── dashboard/
│   ├── customers/
│   ├── products/
│   └── ...
├── components/
│   ├── layout/           # Sidebar, header
│   ├── shared/           # Reusable UI helpers
│   └── ui/               # shadcn components
└── lib/
    ├── data/mock-data.ts # Sample data
    └── types.ts          # TypeScript types
```

## User Roles

| Role | Access |
|------|--------|
| Super Admin | Full system access |
| Admin Manager | Sales, inventory, production |
| Production Manager | Manufacturing, quality, batches |
| Delivery Staff | Assigned deliveries |
| Sales Staff | Orders, customers |

## Note

This version uses mock data for demonstration. Connect a database (e.g. PostgreSQL via Prisma) and authentication (e.g. NextAuth) for production use.
