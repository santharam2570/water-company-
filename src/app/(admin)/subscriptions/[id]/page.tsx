import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, RefreshCw, Calendar, IndianRupee, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import { getSubscriptionById, formatCurrency } from "@/lib/data/mock-data";

export default async function SubscriptionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const subscription = getSubscriptionById(id);
  if (!subscription) notFound();

  return (
    <div className="space-y-6">
      <BackLink href="/subscriptions" label="Back to Subscriptions" />

      <DetailHero
        title={subscription.id}
        subtitle={`${subscription.customerName} · ${subscription.product}`}
        badge={<StatusBadge status={subscription.status} />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Subscription
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Customer", value: <Link href={`/customers/${subscription.customerId}`} className="text-primary hover:underline">{subscription.customerName}</Link> },
            { label: "Product", value: subscription.product },
            { label: "Quantity", value: `${subscription.quantity} units` },
            { label: "Frequency", value: subscription.frequency },
            { label: "Amount", value: formatCurrency(subscription.amount) },
            { label: "Next Delivery", value: subscription.nextDelivery },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Frequency" value={subscription.frequency} icon={RefreshCw} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Amount" value={formatCurrency(subscription.amount)} icon={IndianRupee} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <DetailStat label="Next Delivery" value={subscription.nextDelivery.split("-")[0]} icon={Calendar} iconBg="bg-purple-50" iconColor="text-purple-600" />
      </div>

      <DetailSection title="Subscription Schedule">
        <InfoGrid
          items={[
            { label: "Product", value: <span className="flex items-center gap-1.5"><Package className="h-3.5 w-3.5" />{subscription.product}</span> },
            { label: "Quantity per delivery", value: `${subscription.quantity} units` },
            { label: "Billing cycle", value: subscription.frequency },
            { label: "Recurring amount", value: formatCurrency(subscription.amount) },
          ]}
        />
      </DetailSection>
    </div>
  );
}
