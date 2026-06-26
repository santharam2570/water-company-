import { notFound } from "next/navigation";
import { getCustomerById, getInvoiceById } from "@/lib/data/mock-data";
import { InvoiceDocument } from "@/components/invoices/invoice-document";
import { InvoicePreviewActions } from "@/components/invoices/invoice-preview-actions";

export default async function InvoicePreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invoice = getInvoiceById(id);
  if (!invoice) notFound();

  const customer = getCustomerById(invoice.customerId);

  return (
    <div className="invoice-preview-page mx-auto max-w-5xl pb-8">
      <InvoicePreviewActions invoiceId={invoice.id} />
      <InvoiceDocument invoice={invoice} customer={customer} />
    </div>
  );
}
