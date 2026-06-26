import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, IndianRupee, CreditCard, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import { getPaymentById, getCustomerById, formatCurrency } from "@/lib/data/mock-data";

export default async function PaymentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payment = getPaymentById(id);
  if (!payment) notFound();

  const customer = getCustomerById(payment.customerId);

  return (
    <div className="space-y-6">
      <BackLink href="/billing" label="Back to Billing & Payments" />

      <DetailHero
        title={payment.id}
        subtitle={customer ? `${customer.name} · ${payment.date}` : payment.date}
        badge={<StatusBadge status={payment.status} />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Payment
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Customer", value: customer ? <Link href={`/customers/${customer.id}`} className="text-primary hover:underline">{customer.name}</Link> : "—" },
            { label: "Amount", value: formatCurrency(payment.amount) },
            { label: "Payment Mode", value: payment.mode },
            { label: "Date", value: payment.date },
            { label: "Status", value: <StatusBadge status={payment.status} /> },
            { label: "Payment ID", value: payment.id },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Amount" value={formatCurrency(payment.amount)} icon={IndianRupee} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <DetailStat label="Mode" value={payment.mode} icon={CreditCard} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Customer" value={customer?.name.split(" ")[0] ?? "—"} icon={User} iconBg="bg-purple-50" iconColor="text-purple-600" href={customer ? `/customers/${customer.id}` : undefined} />
      </div>

      <DetailSection title="Payment Summary">
        <InfoGrid
          items={[
            { label: "Gross Amount", value: formatCurrency(payment.amount) },
            { label: "Payment Method", value: payment.mode },
            { label: "Transaction Status", value: <StatusBadge status={payment.status} /> },
            { label: "Recorded On", value: payment.date },
          ]}
        />
      </DetailSection>
    </div>
  );
}
