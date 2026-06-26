import { notFound } from "next/navigation";
import { Pencil, Receipt, IndianRupee, Calendar, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { getExpenseById, formatCurrency } from "@/lib/data/mock-data";

export default async function ExpenseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const expense = getExpenseById(id);
  if (!expense) notFound();

  return (
    <div className="space-y-6">
      <BackLink href="/expenses" label="Back to Expenses" />

      <DetailHero
        title={expense.description}
        subtitle={`${expense.category} · ${expense.date}`}
        badge={
          <span className="inline-flex items-center rounded-full bg-red-50 text-red-700 border border-red-200 px-2.5 py-0.5 text-xs font-semibold">
            {formatCurrency(expense.amount)}
          </span>
        }
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Expense
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Category", value: expense.category },
            { label: "Amount", value: <span className="text-red-600">{formatCurrency(expense.amount)}</span> },
            { label: "Date", value: expense.date },
            { label: "Vendor", value: expense.vendor ?? "—" },
            { label: "Payment Mode", value: expense.paymentMode ?? "—" },
            { label: "Expense ID", value: expense.id },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Amount" value={formatCurrency(expense.amount)} icon={IndianRupee} iconBg="bg-red-50" iconColor="text-red-600" />
        <DetailStat label="Category" value={expense.category.split(" ")[0]} icon={Receipt} iconBg="bg-orange-50" iconColor="text-orange-600" />
        <DetailStat label="Date" value={expense.date.split("-")[0]} icon={Calendar} iconBg="bg-blue-50" iconColor="text-blue-600" />
      </div>

      {expense.notes && (
        <DetailSection title="Notes">
          <p className="text-sm text-muted-foreground leading-relaxed">{expense.notes}</p>
        </DetailSection>
      )}

      <DetailSection title="Vendor Details">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-orange-50 p-2.5">
            <Building2 className="h-5 w-5 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-semibold">{expense.vendor ?? "Not specified"}</p>
            <p className="text-xs text-muted-foreground">Paid via {expense.paymentMode ?? "N/A"}</p>
          </div>
        </div>
      </DetailSection>
    </div>
  );
}
