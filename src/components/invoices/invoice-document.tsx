import Link from "next/link";
import type { Customer, Invoice } from "@/lib/types";
import { companyProfile } from "@/lib/invoice/static-company";
import {
  formatInr,
  getInvoiceRenderData,
  invoiceLayout,
} from "@/lib/invoice/invoice-layout";
import { StatusBadge } from "@/components/shared/page-header";
import { cn } from "@/lib/utils";

export function InvoiceDocument({
  invoice,
  customer,
  className,
}: {
  invoice: Invoice;
  customer?: Customer;
  className?: string;
}) {
  const data = getInvoiceRenderData(invoice, customer);

  return (
    <article
      className={cn(
        "mx-auto max-w-4xl overflow-hidden rounded-lg border-2 border-blue-800 bg-white shadow-lg",
        className
      )}
    >
      <div className="border-b border-slate-200 px-8 py-6 text-center">
        <h1 className="text-2xl font-bold tracking-wide text-blue-800">TAX INVOICE</h1>
      </div>

      <div className="grid gap-0 border-b border-slate-200 md:grid-cols-[1.4fr_1fr]">
        <section className="border-b border-slate-200 p-6 md:border-b-0 md:border-r">
          <h2 className="text-lg font-bold text-slate-900">{companyProfile.name}</h2>
          <p className="mt-1 text-xs text-slate-500">{companyProfile.tagline}</p>
          <div className="mt-4 space-y-1 text-sm text-slate-600">
            <p>{companyProfile.address}</p>
            <p>{companyProfile.phone}</p>
            <p>{companyProfile.email}</p>
            <p>GSTIN: {companyProfile.gstin}</p>
            <p>PAN: {companyProfile.pan}</p>
          </div>
        </section>

        <section className="p-6 text-sm">
          <dl className="space-y-2">
            {[
              ["Invoice No.", invoice.id],
              ["Invoice Date", invoice.date],
              ["Due Date", invoice.dueDate],
              ["Status", invoice.status],
              ["Order Ref", invoice.orderId ? `#${invoice.orderId}` : "—"],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[88px_1fr] gap-2">
                <dt className="font-semibold text-slate-500">{label}</dt>
                <dd className="font-medium text-slate-900">
                  {label === "Status" ? <StatusBadge status={String(value)} /> : value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="border-b border-slate-200 px-6 py-5">
        <p className="text-sm font-bold text-blue-800">Bill To</p>
        <h3 className="mt-1 text-base font-bold text-slate-900">{data.billToLines[0]}</h3>
        <div className="mt-2 space-y-1 text-sm text-slate-600">
          {data.billToLines.slice(1).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>

      <div className="overflow-x-auto px-4 py-4">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-blue-50 text-left text-xs font-bold uppercase tracking-wide text-blue-800">
              <th className="border border-slate-200 px-3 py-2 text-center">S.No</th>
              <th className="border border-slate-200 px-3 py-2">Description</th>
              <th className="border border-slate-200 px-3 py-2 text-center">HSN</th>
              <th className="border border-slate-200 px-3 py-2 text-center">Qty</th>
              <th className="border border-slate-200 px-3 py-2 text-right">Rate</th>
              <th className="border border-slate-200 px-3 py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={item.description} className="text-slate-700">
                <td className="border border-slate-200 px-3 py-2 text-center">{index + 1}</td>
                <td className="border border-slate-200 px-3 py-2 font-medium text-slate-900">
                  {item.description}
                </td>
                <td className="border border-slate-200 px-3 py-2 text-center">
                  {invoiceLayout.hsnCode}
                </td>
                <td className="border border-slate-200 px-3 py-2 text-center">{item.quantity}</td>
                <td className="border border-slate-200 px-3 py-2 text-right">
                  {formatInr(item.rate)}
                </td>
                <td className="border border-slate-200 px-3 py-2 text-right font-semibold text-slate-900">
                  {formatInr(item.quantity * item.rate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end px-6 pb-4">
        <div className="w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Taxable Value</span>
            <span>{formatInr(data.subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>CGST @ {invoiceLayout.cgstRate}%</span>
            <span>{formatInr(data.cgst)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>SGST @ {invoiceLayout.sgstRate}%</span>
            <span>{formatInr(data.sgst)}</span>
          </div>
          <div className="flex justify-between border-t-2 border-blue-800 pt-2 text-base font-bold text-slate-900">
            <span>Invoice Total</span>
            <span>{formatInr(invoice.amount)}</span>
          </div>
        </div>
      </div>

      <section className="border-t border-slate-200 px-6 py-4">
        <p className="text-sm font-bold text-blue-800">Amount in Words</p>
        <p className="mt-1 text-sm italic text-slate-800">{data.amountWords}</p>
      </section>

      <div className="grid gap-0 border-t border-slate-200 md:grid-cols-2">
        <section className="border-b border-slate-200 p-6 md:border-b-0 md:border-r">
          <p className="text-sm font-bold text-blue-800">Bank Details</p>
          <div className="mt-2 space-y-1 text-sm text-slate-600">
            <p>Bank: {companyProfile.bankName}</p>
            <p>A/C No: {companyProfile.accountNo}</p>
            <p>IFSC: {companyProfile.ifsc}</p>
          </div>
        </section>
        <section className="p-6">
          <p className="text-sm font-bold text-blue-800">Terms & Conditions</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{companyProfile.terms}</p>
        </section>
      </div>

      <footer className="flex items-end justify-between border-t border-slate-200 px-6 py-5">
        <p className="text-xs text-slate-500">This is a computer-generated tax invoice.</p>
        <div className="text-right text-sm text-slate-600">
          <p>For {companyProfile.name}</p>
          <div className="mt-8 border-t border-slate-400 pt-1 text-xs">Authorised Signatory</div>
        </div>
      </footer>

      {invoice.orderId && (
        <span className="sr-only">
          Linked order:{" "}
          <Link href={`/orders/${invoice.orderId}`}>#{invoice.orderId}</Link>
        </span>
      )}
    </article>
  );
}
