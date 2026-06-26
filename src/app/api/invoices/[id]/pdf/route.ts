import { notFound } from "next/navigation";
import { getCustomerById, getInvoiceById } from "@/lib/data/mock-data";
import { generateInvoicePdf } from "@/lib/invoice/generate-invoice-pdf";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const invoice = getInvoiceById(id);
  if (!invoice) notFound();

  const customer = getCustomerById(invoice.customerId);
  const pdfBytes = generateInvoicePdf(invoice, customer);

  return new Response(pdfBytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${invoice.id}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
