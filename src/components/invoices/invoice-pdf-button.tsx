import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InvoicePdfButton({ invoiceId }: { invoiceId: string }) {
  return (
    <Button size="sm" variant="outline" className="rounded-xl" asChild>
      <Link href={`/api/invoices/${invoiceId}/pdf`} target="_blank" rel="noopener noreferrer">
        <Download className="h-3.5 w-3.5 mr-1.5" />
        Download PDF
      </Link>
    </Button>
  );
}
