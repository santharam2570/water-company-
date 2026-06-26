"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InvoicePreviewActions({
  invoiceId,
  backHref = `/invoices/${invoiceId}`,
}: {
  invoiceId: string;
  backHref?: string;
}) {
  return (
    <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
      <Button variant="outline" size="sm" className="rounded-xl" asChild>
        <Link href={backHref}>
          <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
          Back
        </Link>
      </Button>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="rounded-xl"
          onClick={() => window.print()}
        >
          <Printer className="h-3.5 w-3.5 mr-1.5" />
          Print
        </Button>
        <Button size="sm" className="rounded-xl" asChild>
          <Link href={`/api/invoices/${invoiceId}/pdf`} target="_blank" rel="noopener noreferrer">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Download PDF
          </Link>
        </Button>
      </div>
    </div>
  );
}
