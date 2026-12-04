import { COMPANY } from "@/data/company";
import { QuotationLineItem, QuotationData } from "@/types/quotation";
import { getTodayStr } from "@/utils/date";

export const DEFAULT_ITEMS: QuotationLineItem[] = [
  { description: "Website Creation", gstRate: "0", qty: "1", rate: "45000" },
];

export const DEFAULT_RATE_CARD_ITEMS = [
  {
    particular: "Text information only / round",
    rate: "1450",
  },
  {
    particular: "Design adjustments (colour, placement etc.) / round",
    rate: "2200",
  },
  {
    particular: "3D pack shot illustration / visual adapt",
    rate: "11000",
  },
];

export const DEFAULT_DATA: QuotationData = {
  quotationNo: "LC-May-05",
  date: getTodayStr(),
  validTillDate: getTodayStr(),
  clientAddress:
    "Live Construction\n106 Valley Drive Gravesend,Kent DA12,SRX\nUnited Kingdom",
  countryOfSupply: "United Kingdom",
  items: DEFAULT_ITEMS,
  currency: "INR",
  gstType: "IGST",
  durationMonths: 1,
  showSummaryTotals: true,
  showBankDetails: true,
  showRateCard: false,
  rateCardTitle: "REVISION & ADDITIONAL SCOPE RATE CARD",
  rateCardNote:
    "Note 1: Base quote covers up to 3 rounds of changes.\nNote 2: Any changes exceeding the first three rounds will be charged as per the rate card below (subject to applicable taxes):",
  rateCardItems: DEFAULT_RATE_CARD_ITEMS,
  bank: COMPANY.bank,
  accountName: COMPANY.accountName,
  accountNo: COMPANY.accountNo,
  ifsc: COMPANY.ifsc,
  accountType: COMPANY.accountType,
  upiId: COMPANY.upiId,
  paypalId: "contentbypri@gmail.com",
  gstNo: "",
  clientGstNo: "",
  hsnCode: "",
  additionalNotes:
    "If you agree with this quotation kindly send a signed acceptance on the shared attachment and the date of commencement of the services, which is from May 2026.",
  ownerName: COMPANY.name,
  ownerAddress: COMPANY.address,
  ownerPhone: COMPANY.phones.join(" / "),
  ownerEmail: COMPANY.email,
  ownerWebsite: COMPANY.website,
};
