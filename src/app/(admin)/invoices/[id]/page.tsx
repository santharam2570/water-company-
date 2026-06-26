import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, FileText, IndianRupee, User, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvoicePdfButton } from "@/components/invoices/invoice-pdf-button";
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
import { getInvoiceById, formatCurrency } from "@/lib/data/mock-data";

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invoice = getInvoiceById(id);
  if (!invoice) notFound();

  const subtotal = invoice.amount - invoice.gst;

  return (
    <div className="space-y-6">
      <BackLink href="/invoices" label="Back to Invoices" />

      <DetailHero
        title={invoice.id}
        subtitle={`${invoice.customerName} · ${invoice.date}`}
        badge={<StatusBadge status={invoice.status} />}
        actions={
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="rounded-xl" asChild>
              <Link href={`/invoices/${invoice.id}/preview`}>Preview</Link>
            </Button>
            <InvoicePdfButton invoiceId={invoice.id} />
            <Button size="sm" className="rounded-xl">
              <Pencil className="h-3.5 w-3.5 mr-1.5" />
              Edit Invoice
            </Button>
          </div>
        }
      >
        <InfoGrid
          items={[
            {
              label: "Customer",
              value: (
                <Link
                  href={`/customers/${invoice.customerId}`}
                  className="text-primary hover:underline"
                >
                  {invoice.customerName}
                </Link>
              ),
            },
            { label: "Invoice Date", value: invoice.date },
            { label: "Due Date", value: invoice.dueDate },
            { label: "Total Amount", value: formatCurrency(invoice.amount) },
            { label: "GST", value: formatCurrency(invoice.gst) },
            {
              label: "Linked Order",
              value: invoice.orderId ? (
                <Link
                  href={`/orders/${invoice.orderId}`}
                  className="text-primary hover:underline"
                >
                  #{invoice.orderId}
                </Link>
              ) : (
                "—"
              ),
            },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat
          label="Total Amount"
          value={formatCurrency(invoice.amount)}
          icon={IndianRupee}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <DetailStat
          label="Due Date"
          value={invoice.dueDate}
          icon={Calendar}
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
        />
        <DetailStat
          label="Customer"
          value={invoice.customerName.split(" ")[0]}
          icon={User}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
          href={`/customers/${invoice.customerId}`}
        />
      </div>

      <DetailSection title="Line Items">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Rate</TableHead>
              <TableHead>Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoice.items.map((item) => (
              <TableRow key={item.description}>
                <TableCell className="font-medium">{item.description}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{formatCurrency(item.rate)}</TableCell>
                <TableCell>{formatCurrency(item.quantity * item.rate)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DetailSection>

      <DetailSection title="Invoice Summary">
        <div className="space-y-2 max-w-sm ml-auto">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">GST</span>
            <span>{formatCurrency(invoice.gst)}</span>
          </div>
          <div className="flex justify-between font-semibold border-t pt-2">
            <span>Total</span>
            <span>{formatCurrency(invoice.amount)}</span>
          </div>
        </div>
      </DetailSection>

      <DetailSection title="Invoice Status">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-2.5">
            <FileText className="h-5 w-5 text-violet-600" />
          </div>
          <div>
            <p className="text-sm font-semibold">
              <StatusBadge status={invoice.status} />
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Payment due by {invoice.dueDate}
            </p>
          </div>
        </div>
      </DetailSection>
    </div>
  );
}
