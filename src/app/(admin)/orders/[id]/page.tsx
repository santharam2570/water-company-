import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, IndianRupee, ShoppingBag, User, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import {
  getOrderById,
  getDeliveryByOrderId,
  formatCurrency,
} from "@/lib/data/mock-data";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = getOrderById(id);
  if (!order) notFound();

  const delivery = getDeliveryByOrderId(order.id);
  const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="space-y-6">
      <BackLink href="/orders" label="Back to Sales Management" />

      <DetailHero
        title={`Order #${order.id}`}
        subtitle={`${order.customerName} · ${order.date}`}
        badge={<StatusBadge status={order.status} />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Order
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Customer", value: <Link href={`/customers/${order.customerId}`} className="text-primary hover:underline">{order.customerName}</Link> },
            { label: "Order Date", value: order.date },
            { label: "Total Items", value: `${totalQty} units` },
            { label: "Order Amount", value: formatCurrency(order.amount) },
            { label: "Status", value: <StatusBadge status={order.status} /> },
            { label: "Delivery", value: delivery ? <Link href={`/delivery/${delivery.id}`} className="text-primary hover:underline">#{delivery.id}</Link> : "Not assigned" },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Order Amount" value={formatCurrency(order.amount)} icon={IndianRupee} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Line Items" value={String(order.items.length)} icon={ShoppingBag} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <DetailStat label="Customer" value={order.customerName} icon={User} iconBg="bg-purple-50" iconColor="text-purple-600" href={`/customers/${order.customerId}`} />
      </div>

      <DetailSection title="Order Items">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Unit Price (est.)</TableHead>
              <TableHead>Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.items.map((item, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{item.product}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{formatCurrency(Math.round(order.amount / totalQty))}</TableCell>
                <TableCell className="font-semibold">{formatCurrency(Math.round((order.amount / totalQty) * item.quantity))}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DetailSection>

      {delivery && (
        <DetailSection title="Delivery Information">
          <InfoGrid
            items={[
              { label: "Driver", value: delivery.driver },
              { label: "Vehicle", value: delivery.vehicle },
              { label: "Address", value: delivery.address },
              { label: "Items", value: delivery.items },
              { label: "Status", value: <StatusBadge status={delivery.status} /> },
            ]}
          />
          <div className="mt-4">
            <Button variant="outline" size="sm" className="rounded-xl" asChild>
              <Link href={`/delivery/${delivery.id}`}>
                <Truck className="h-3.5 w-3.5 mr-1.5" />
                View Delivery Details
              </Link>
            </Button>
          </div>
        </DetailSection>
      )}
    </div>
  );
}
