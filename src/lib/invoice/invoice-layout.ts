import type { Customer, Invoice } from "@/lib/types";
import { companyProfile } from "./static-company";

export const invoiceLayout = {
  hsnCode: "2201",
  cgstRate: 9,
  sgstRate: 9,
};

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function amountInWords(amount: number): string {
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function twoDigits(n: number): string {
    if (n < 20) return ones[n];
    return `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ""}`.trim();
  }

  function convertIndian(n: number): string {
    if (n === 0) return "Zero";
    const parts: string[] = [];
    const crore = Math.floor(n / 10000000);
    const lakh = Math.floor((n % 10000000) / 100000);
    const thousand = Math.floor((n % 100000) / 1000);
    const hundred = Math.floor((n % 1000) / 100);
    const rest = n % 100;

    if (crore) parts.push(`${twoDigits(crore)} Crore`);
    if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
    if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
    if (hundred) parts.push(`${ones[hundred]} Hundred`);
    if (rest) parts.push(twoDigits(rest));

    return parts.join(" ");
  }

  return `${convertIndian(amount)} Rupees Only`;
}

export function getInvoiceParties(customer?: Customer, invoiceCustomerName?: string) {
  const fromLines = [
    companyProfile.name,
    companyProfile.address,
    `Phone: ${companyProfile.phone}`,
    `Email: ${companyProfile.email}`,
    `GSTIN: ${companyProfile.gstin}`,
    `PAN: ${companyProfile.pan}`,
  ];

  const billToLines = customer
    ? [
        customer.name,
        customer.address,
        customer.location,
        `Phone: ${customer.phone}`,
        `Email: ${customer.email}`,
        customer.gstNumber ? `GSTIN: ${customer.gstNumber}` : "GSTIN: Not Applicable",
      ]
    : [invoiceCustomerName ?? "Customer", "Customer address not available"];

  return { fromLines, billToLines };
}

export function getInvoiceTotals(invoice: Invoice) {
  const subtotal = invoice.amount - invoice.gst;
  const cgst = Math.round(invoice.gst / 2);
  const sgst = invoice.gst - cgst;

  return { subtotal, cgst, sgst };
}

export type InvoiceRenderData = {
  invoice: Invoice;
  customer?: Customer;
  fromLines: string[];
  billToLines: string[];
  subtotal: number;
  cgst: number;
  sgst: number;
  amountWords: string;
};

export function getInvoiceRenderData(invoice: Invoice, customer?: Customer): InvoiceRenderData {
  const { fromLines, billToLines } = getInvoiceParties(customer, invoice.customerName);
  const { subtotal, cgst, sgst } = getInvoiceTotals(invoice);

  return {
    invoice,
    customer,
    fromLines,
    billToLines,
    subtotal,
    cgst,
    sgst,
    amountWords: amountInWords(invoice.amount),
  };
}
