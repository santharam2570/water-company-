import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  MoreVertical,
  Pencil,
  Plus,
  ShoppingCart,
  IndianRupee,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BackLink,
  DetailHero,
  DetailStat,
  EntityAvatar,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import { CustomerDetailTabs } from "@/components/customers/customer-detail-tabs";
import { CustomerCreditProgress } from "@/components/customers/customer-credit-progress";
import {
  getCustomerById,
  getOrdersByCustomerId,
  getPaymentsByCustomerId,
  customerNotifications,
  formatCurrency,
} from "@/lib/data/mock-data";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = getCustomerById(id);
  if (!customer) notFound();

  const orders = getOrdersByCustomerId(id);
  const payments = getPaymentsByCustomerId(id);

  const initials = customer.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const creditUsedPercent = Math.round(
    (customer.outstandingBalance / customer.creditLimit) * 100
  );

  return (
    <div className="space-y-6">
      <BackLink href="/customers" label="Back to Customer Management" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DetailHero
            title={customer.name}
            subtitle={`${customer.phone} · ${customer.email}`}
            badge={<StatusBadge status={customer.status} />}
            avatar={
              <EntityAvatar
                initials={initials}
                gradient="bg-gradient-to-br from-purple-500 to-purple-700"
              />
            }
            actions={
              <>
                <Button size="sm" className="rounded-xl">
                  <Pencil className="h-3.5 w-3.5 mr-1.5" />
                  Edit Customer
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-xl">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </>
            }
          >
            <InfoGrid
              items={[
                { label: "Customer Type", value: customer.type },
                ...(customer.gstNumber
                  ? [{ label: "GST Number", value: customer.gstNumber }]
                  : []),
                { label: "Registration Date", value: customer.registrationDate },
                { label: "Address", value: customer.address },
                {
                  label: "Location",
                  value: (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      {customer.location}
                    </span>
                  ),
                },
              ]}
            />
          </DetailHero>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <DetailStat
            label="Total Orders"
            value={String(customer.totalOrders)}
            icon={ShoppingCart}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
          />
          <DetailStat
            label="Total Spent"
            value={formatCurrency(customer.totalSpent)}
            icon={IndianRupee}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />
          <DetailStat
            label="Outstanding Balance"
            value={formatCurrency(customer.outstandingBalance)}
            icon={AlertCircle}
            iconBg="bg-amber-50"
            iconColor="text-amber-600"
          />
          <DetailStat
            label="Active Subscriptions"
            value={String(customer.activeSubscriptions)}
            icon={RefreshCw}
            iconBg="bg-purple-50"
            iconColor="text-purple-600"
            href="/subscriptions"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <CustomerDetailTabs
            orders={orders}
            payments={payments}
            notifications={customerNotifications}
            activeSubscriptions={customer.activeSubscriptions}
            creditLimit={customer.creditLimit}
            outstandingBalance={customer.outstandingBalance}
            creditUsedPercent={creditUsedPercent}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Add New Order</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Create a new order for this customer
                  </p>
                </div>
                <Button size="sm" className="rounded-xl" asChild>
                  <Link href="/orders">
                    <Plus className="h-4 w-4 mr-1" />
                    Create Order
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Customer Notes</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Add notes about this customer
                  </p>
                </div>
                <Button size="sm" variant="outline" className="rounded-xl">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Note
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Payment History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4">ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="pr-4">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.slice(0, 3).map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="pl-4 text-xs font-medium">{p.id}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{p.date}</TableCell>
                      <TableCell className="pr-4 text-xs">{formatCurrency(p.amount)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Outstanding Balance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Credit Limit</span>
                <span className="font-medium">{formatCurrency(customer.creditLimit)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Used</span>
                <span className="font-medium text-orange-600">
                  {formatCurrency(customer.outstandingBalance)}
                </span>
              </div>
              <CustomerCreditProgress creditUsedPercent={creditUsedPercent} />
              <p className="text-xs text-muted-foreground text-center">{creditUsedPercent}% Used</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Recent Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {customerNotifications.map((n) => (
                <div key={n.id} className="text-sm border-b pb-3 last:border-0 last:pb-0">
                  <p className="text-xs leading-relaxed">{n.message}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
