export interface InvoiceLineItem {
  description: string;
  gstRate: string; // e.g. "0" or "18"
  qty: string;
  rate: string;
  isNegative?: boolean;
  amountMode?: "add" | "waived" | "subtract";
}

export interface InvoiceData {
  id?: string;
  invoiceNo: string;
  date: string;
  dueDate: string;
  clientAddress: string;
  countryOfSupply: string;
  items: InvoiceLineItem[];
  currency?: "INR" | "EUR" | "GBP" | "MYR" | "USD";
  durationMonths?: number;
  gstType?: "IGST" | "CGST_SGST";
  showSummaryTotals?: boolean;
  showBankDetails?: boolean;

  // Bank details
  bank: string;
  accountName: string;
  accountNo: string;
  ifsc: string;
  accountType: string;
  upiId: string;
  qrCode?: string;
  paypalId?: string;
  gstNo?: string;
  clientGstNo?: string;
  hsnCode?: string;

  // Terms & Conditions
  termsAndConditions: string;

  // Owner details (editable)
  ownerName?: string;
  ownerAddress?: string;
  ownerPhone?: string;
  ownerEmail?: string;
  ownerWebsite?: string;
}

export interface InvoicePreviewProps {
  data: InvoiceData;
}

export interface InvoicePreviewTableProps {
  items: InvoiceLineItem[];
  currency?: "INR" | "EUR" | "GBP" | "MYR" | "USD";
  gstType?: "IGST" | "CGST_SGST";
}
