import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { Customer, Invoice } from "@/lib/types";
import { companyProfile } from "./static-company";
import {
  formatInr,
  getInvoiceRenderData,
  invoiceLayout,
} from "./invoice-layout";

function writeLines(doc: jsPDF, lines: string[], x: number, y: number, lineHeight = 4.8): number {
  let cursor = y;
  lines.forEach((line) => {
    doc.text(line, x, cursor);
    cursor += lineHeight;
  });
  return cursor;
}

export function generateInvoicePdf(invoice: Invoice, customer?: Customer): Uint8Array {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const data = getInvoiceRenderData(invoice, customer);

  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(0.6);
  doc.rect(margin, margin, contentWidth, pageHeight - margin * 2);

  let y = margin + 10;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(30, 64, 175);
  doc.text("TAX INVOICE", pageWidth / 2, y, { align: "center" });

  y += 8;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.25);
  doc.line(margin + 4, y, pageWidth - margin - 4, y);
  y += 7;

  const boxHeight = 34;
  const leftBoxW = contentWidth * 0.58;
  const rightBoxW = contentWidth - leftBoxW - 2;

  doc.rect(margin + 4, y, leftBoxW, boxHeight);
  doc.rect(margin + 4 + leftBoxW + 2, y, rightBoxW, boxHeight);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(companyProfile.name, margin + 8, y + 7);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  writeLines(
    doc,
    [
      companyProfile.address,
      companyProfile.phone,
      companyProfile.email,
      `GSTIN: ${companyProfile.gstin}`,
    ],
    margin + 8,
    y + 12,
    4.5
  );

  const rightX = margin + 4 + leftBoxW + 8;
  const metaRows = [
    ["Invoice No.", invoice.id],
    ["Invoice Date", invoice.date],
    ["Due Date", invoice.dueDate],
    ["Status", invoice.status],
    ["Order Ref", invoice.orderId ? `#${invoice.orderId}` : "—"],
  ];

  let metaY = y + 7;
  metaRows.forEach(([label, value]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(label, rightX, metaY);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(value, rightX + 28, metaY);
    metaY += 5.5;
  });

  y += boxHeight + 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(30, 64, 175);
  doc.text("Bill To", margin + 6, y);
  y += 5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.billToLines[0], margin + 6, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  y = writeLines(doc, data.billToLines.slice(1), margin + 6, y, 4.5);
  y += 4;

  const tableBody = invoice.items.map((item, index) => [
    String(index + 1),
    item.description,
    invoiceLayout.hsnCode,
    String(item.quantity),
    formatInr(item.rate),
    formatInr(item.quantity * item.rate),
  ]);

  autoTable(doc, {
    startY: y,
    head: [["S.No", "Description", "HSN", "Qty", "Rate", "Amount"]],
    body: tableBody,
    theme: "grid",
    styles: {
      fontSize: 8.5,
      cellPadding: 2.8,
      textColor: [15, 23, 42],
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [239, 246, 255],
      textColor: [30, 64, 175],
      fontStyle: "bold",
      fontSize: 8,
    },
    columnStyles: {
      0: { cellWidth: 10, halign: "center" },
      2: { cellWidth: 14, halign: "center" },
      3: { cellWidth: 12, halign: "center" },
      4: { halign: "right" },
      5: { halign: "right", fontStyle: "bold" },
    },
    margin: { left: margin + 4, right: margin + 4 },
  });

  const tableEnd =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 30;
  const summaryX = pageWidth - margin - 68;
  let summaryY = tableEnd + 8;

  const summaryRow = (label: string, value: string, rowY: number, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(bold ? 10 : 8.5);
    doc.setTextColor(bold ? 15 : 71, bold ? 23 : 85, bold ? 42 : 105);
    doc.text(label, summaryX, rowY);
    doc.setTextColor(15, 23, 42);
    doc.text(value, pageWidth - margin - 6, rowY, { align: "right" });
  };

  summaryRow("Taxable Value", formatInr(data.subtotal), summaryY);
  summaryY += 6;
  summaryRow(`CGST @ ${invoiceLayout.cgstRate}%`, formatInr(data.cgst), summaryY);
  summaryY += 6;
  summaryRow(`SGST @ ${invoiceLayout.sgstRate}%`, formatInr(data.sgst), summaryY);
  summaryY += 3;
  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(0.4);
  doc.line(summaryX, summaryY, pageWidth - margin - 6, summaryY);
  summaryY += 7;
  summaryRow("Invoice Total", formatInr(invoice.amount), summaryY, true);

  summaryY += 10;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(30, 64, 175);
  doc.text("Amount in Words", margin + 6, summaryY);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  const words = doc.splitTextToSize(data.amountWords, contentWidth - 12);
  doc.text(words, margin + 6, summaryY + 5);

  const footerY = summaryY + 16;
  doc.rect(margin + 4, footerY, contentWidth / 2 - 6, 24);
  doc.rect(margin + 4 + contentWidth / 2 - 2, footerY, contentWidth / 2 - 6, 24);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(30, 64, 175);
  doc.text("Bank Details", margin + 8, footerY + 6);
  doc.text("Terms & Conditions", margin + 8 + contentWidth / 2, footerY + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  writeLines(
    doc,
    [
      `Bank: ${companyProfile.bankName}`,
      `A/C No: ${companyProfile.accountNo}`,
      `IFSC: ${companyProfile.ifsc}`,
    ],
    margin + 8,
    footerY + 11,
    4.5
  );

  const terms = doc.splitTextToSize(companyProfile.terms, contentWidth / 2 - 16);
  doc.text(terms, margin + 8 + contentWidth / 2, footerY + 11);

  const signY = footerY + 30;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text("For AIYRA AQUA", pageWidth - margin - 40, signY);
  doc.line(pageWidth - margin - 52, signY + 10, pageWidth - margin - 8, signY + 10);
  doc.text("Authorised Signatory", pageWidth - margin - 40, signY + 15);

  doc.setFontSize(7);
  doc.text(
    "This is a computer-generated tax invoice.",
    pageWidth / 2,
    pageHeight - margin - 4,
    { align: "center" }
  );

  return new Uint8Array(doc.output("arraybuffer"));
}
