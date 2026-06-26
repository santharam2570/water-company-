import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, MapPin, Truck, User, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import { getDeliveryById } from "@/lib/data/mock-data";

export default async function DeliveryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const delivery = getDeliveryById(id);
  if (!delivery) notFound();

  return (
    <div className="space-y-6">
      <BackLink href="/delivery" label="Back to Delivery Management" />

      <DetailHero
        title={`Delivery #${delivery.id}`}
        subtitle={`Order #${delivery.orderId} · ${delivery.customerName}`}
        badge={<StatusBadge status={delivery.status} />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Update Status
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Customer", value: delivery.customerName },
            { label: "Order ID", value: <Link href={`/orders/${delivery.orderId}`} className="text-primary hover:underline">#{delivery.orderId}</Link> },
            { label: "Driver", value: delivery.driver },
            { label: "Vehicle", value: delivery.vehicle },
            { label: "Items", value: delivery.items },
            { label: "Status", value: <StatusBadge status={delivery.status} /> },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Driver" value={delivery.driver} icon={User} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Vehicle" value={delivery.vehicle.split(" ").pop() ?? delivery.vehicle} icon={Truck} iconBg="bg-orange-50" iconColor="text-orange-600" />
        <DetailStat label="Items" value={delivery.items.split(" ")[0]} icon={Package} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
      </div>

      <DetailSection title="Delivery Address">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold">{delivery.customerName}</p>
            <p className="text-sm text-muted-foreground mt-1">{delivery.address}</p>
          </div>
        </div>
      </DetailSection>

      <DetailSection title="Delivery Timeline">
        <div className="space-y-4">
          {["Order confirmed", "Packed for delivery", "Out for delivery", "Delivered"].map((step, i) => {
            const isComplete = delivery.status === "Delivered" ? true : delivery.status === "In Progress" ? i < 3 : i < 2;
            return (
              <div key={step} className="flex items-center gap-3">
                <div className={`h-3 w-3 rounded-full shrink-0 ${isComplete ? "bg-emerald-500" : "bg-muted"}`} />
                <span className={`text-sm ${isComplete ? "font-medium text-foreground" : "text-muted-foreground"}`}>{step}</span>
              </div>
            );
          })}
        </div>
      </DetailSection>
    </div>
  );
}
