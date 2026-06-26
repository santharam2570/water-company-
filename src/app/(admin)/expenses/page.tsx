import { Plus, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { ViewLink } from "@/components/shared/view-link";
import { expenses, formatCurrency } from "@/lib/data/mock-data";

export default function ExpensesPage() {
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Expenses" description="Track business expenses">
        <Button className="rounded-xl">
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
        </Button>
      </PageHeader>

      <div className="dashboard-card p-5 flex items-center gap-3">
        <div className="rounded-xl bg-orange-50 p-3">
          <Receipt className="h-5 w-5 text-orange-600" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Total Expenses (This Month)</p>
          <p className="text-2xl font-bold">{formatCurrency(total)}</p>
        </div>
      </div>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <div key={expense.id} className="dashboard-card p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-semibold text-sm">{expense.description}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {expense.category} · {expense.date}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <p className="font-bold text-red-600">{formatCurrency(expense.amount)}</p>
              <ViewLink href={`/expenses/${expense.id}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
