import { DOCUMENT_CSS } from "./documentStyles";
import { COMPANY } from "@/data/company";
import { InvoiceData } from "@/types/invoice";
import { calcInvoiceTotals } from "@/utils/invoice";
import { RAW_SVG_ICONS } from "@/data/icons";
import { getTodayStr } from "@/utils/date";

/** Build the self-contained HTML document string for the invoice iframe */
export function buildInvoiceHtml(
  data: InvoiceData,
  logoBase64: string,
  signatureBase64: string,
  stampBase64: string,
): string {
  const currency = data?.currency || "INR";
  const totals = calcInvoiceTotals(data?.items, currency, data?.durationMonths);
  const itemRows = data?.items?.filter(
    (i) => i?.description || i?.qty || i?.rate,
  );

  const isVat = currency === "EUR" || currency === "GBP";
  const isSst = currency === "MYR";
  const isUsd = currency === "USD";
  const isCgstSgst =
    (!currency || currency === "INR") && data.gstType === "CGST_SGST";
  const taxHeader1 = isSst
    ? "SST %"
    : isVat
      ? "VAT %"
      : isUsd
        ? "Tax %"
        : "GST";
  const taxHeader2 = isSst
    ? "SST"
    : isVat
      ? "VAT"
      : isUsd
        ? "Tax"
        : isCgstSgst
          ? "CGST+SGST"
          : "IGST";
  const taxSummaryLabel = isSst ? "SST" : isVat ? "VAT" : isUsd ? "TAX" : "TAX";

  const currencySymbols = {
    INR: "₹",
    EUR: "€",
    GBP: "£",
    MYR: "RM",
    USD: "$",
  };
  const currencyLocales = {
    INR: "en-IN",
    EUR: "en-IE",
    GBP: "en-GB",
    MYR: "en-MY",
    USD: "en-US",
  };

  const symbol = currencySymbols[currency] || "₹";
  const locale = currencyLocales[currency] || "en-IN";

  const formatVal = (val: number) =>
    val % 1 === 0
      ? val.toLocaleString(locale, { maximumFractionDigits: 0 })
      : val.toLocaleString(locale, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });

  const itemRowsHtml = itemRows
    .map((item) => {
      const qty = parseFloat(item.qty) || 0;
      const rate = parseFloat(item.rate) || 0;
      const mode = item.amountMode ?? (item.isNegative ? "waived" : "add");
      const isDiscounted = mode === "waived";
      const isSubtract = mode === "subtract";
      const gstRate = parseFloat(item.gstRate) || 0;
      const amount = isDiscounted ? 0 : isSubtract ? -(qty * rate) : qty * rate;
      const igst = isDiscounted ? 0 : amount * (gstRate / 100);
      const total = amount + igst;
      const fmtCurrency = (v: number) => `${symbol}${formatVal(Math.abs(v))}`;

      const descHtml = item.description.replace(/\n/g, "<br>");
      const waivedTag = isDiscounted
        ? ` <span style="font-size: 9pt; color: #16a34a; font-style: italic; font-weight: 600; white-space: nowrap;">(Waived)</span>`
        : isSubtract
          ? ` <span style="font-size: 9pt; color: #16a34a; font-style: italic; font-weight: 600; white-space: nowrap;">(Discount)</span>`
          : "";

      return `
      <tr>
        <td class="desc-cell">${descHtml}${waivedTag}</td>
        <td class="center-cell">${item.gstRate}%</td>
        <td class="center-cell">${item.qty}</td>
        <td class="num-cell">${fmtCurrency(isSubtract ? -Math.abs(rate) : rate)}</td>
        <td class="num-cell">${fmtCurrency(amount)}</td>
        <td class="num-cell">${fmtCurrency(igst)}</td>
        <td class="num-cell">${fmtCurrency(total)}</td>
      </tr>`;
    })
    .join("");

  const ownerName = data.ownerName || COMPANY.name;
  const ownerAddressLines = (data.ownerAddress || COMPANY.address)
    .split("\n")
    .join("<br>");
  const ownerPhone = data.ownerPhone || COMPANY.phones[0];
  const ownerEmail = data.ownerEmail || COMPANY.email;
  const ownerWebsite = data.ownerWebsite || COMPANY.website;

  const clientLines = data.clientAddress.replace(/\n/g, "<br>");
  const termsLines = data.termsAndConditions.replace(/\n/g, "<br>");

  const timestamp = getTodayStr();

  const firstLine = (data?.clientAddress || "")?.split("\n")?.[0] || "";
  const clientClean = firstLine
    ?.replace(/[^a-zA-Z0-9\s-]/g, "")
    ?.trim()
    ?.replace(/\s+/g, "_");

  const docTitle = `Invoice_${data?.invoiceNo || "Draft"}${clientClean ? "_" + clientClean : ""}_${timestamp}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${docTitle}</title>
  <style>${DOCUMENT_CSS}</style>
</head>
<body>
<div class="document">

  <!-- HEADER -->
  <div class="header">
    <div class="header-left">
      <div class="doc-title">INVOICE</div>
      <div class="doc-meta">
        <table>
          <tr><td>Invoice No</td><td>${data.invoiceNo || "—"}</td></tr>
          <tr><td>Invoice Date</td><td>${data.date || "—"}</td></tr>
          <tr><td>Due Date</td><td>${data.dueDate || "—"}</td></tr>
          ${
            data.durationMonths && data.durationMonths > 1
              ? `<tr><td style="color: #7A0000; font-weight: bold;">Duration</td><td style="color: #7A0000; font-weight: bold;">${data.durationMonths} Months</td></tr>`
              : ""
          }
        </table>
      </div>
    </div>
    <div class="header-right">
      <img src="${logoBase64}" alt="${COMPANY.name}" />
    </div>
  </div>

  <!-- ADDRESSES (Billed By vs Billed To) -->
  <div class="address-grid" style="display: block;">
    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
      <div class="address-col left-align">
        <div class="title">Billed By</div>
        <div style="font-weight: bold; font-size: 11.5pt; color: #000; margin-bottom: 2pt;">${ownerName}</div>
        <a class="website-link" href="${ownerWebsite}" target="_blank">${ownerWebsite}</a>
        <div class="content">${ownerAddressLines}</div>
        <div class="content" style="margin-top: 4px;">Email: ${ownerEmail}</div>
        <div class="content">Phone: ${ownerPhone}</div>
        ${data.gstNo ? `<div class="content">GST No: ${data.gstNo}</div>` : ""}
        ${data.hsnCode ? `<div class="content">SAC: ${data.hsnCode}</div>` : ""}
      </div>
      <div class="address-col right-align">
        <div class="title">Billed To</div>
        <div class="content">${clientLines}</div>
        ${data.clientGstNo ? `<div style="margin-top:4px;">GST No: ${data.clientGstNo}</div>` : ""}
      </div>
    </div>
    <div style="text-align: center; margin-top: 10pt; font-size: 10pt; font-weight: normal; color: #000;">
      Country of Supply: ${data.countryOfSupply || "India"}
    </div>
  </div>

  <!-- ITEMS TABLE -->
  <table class="items-table">
    <thead>
      <tr>
        <th class="col-desc">ITEMS</th>
        <th class="col-gst">${taxHeader1}</th>
        <th class="col-qty">QTY</th>
        <th class="col-rate">RATE</th>
        <th class="col-amt">AMOUNT</th>
        <th class="col-igst">${taxHeader2}</th>
        <th class="col-tot">TOTAL</th>
      </tr>
    </thead>
    <tbody>
      ${itemRowsHtml}
    </tbody>
  </table>

  <!-- SUMMARY SECTION -->
  <div class="summary-section" style="${data.showBankDetails === false ? "justify-content: flex-end;" : ""}">
    <!-- Bank Details -->
    ${
      data.showBankDetails !== false
        ? `
    <div class="summary-bank">
      <div class="title">Bank Details</div>
      <table class="bank-table">
        <tr><td>Account Name</td><td>${data.accountName || COMPANY.accountName}</td></tr>
        <tr><td>Account Number</td><td>${data.accountNo || COMPANY.accountNo}</td></tr>
        <tr><td>IFSC</td><td>${data.ifsc || COMPANY.ifsc}</td></tr>
        <tr><td>Account Type</td><td>${data.accountType || COMPANY.accountType}</td></tr>
        <tr><td>Bank</td><td>${data.bank || COMPANY.bank}</td></tr>
      </table>
      ${
        data.paypalId
          ? `
      <div style="margin-top: 12px; padding: 4px 8px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; display: flex; align-items: center; gap: 8px; width: 240px;">
        ${RAW_SVG_ICONS.paypal}
        <span style="color: #000; font-weight: 600; word-break: break-all;">${data.paypalId}</span>
      </div>
      `
          : ""
      }
    </div>
    `
        : ""
    }

    <!-- Totals -->
    ${
      data.showSummaryTotals !== false
        ? `
    <div class="summary-totals" style="${data.showBankDetails === false ? "margin-left: auto;" : ""}">
      <table class="totals-table">
        ${
          totals.months > 1
            ? `
        <tr>
          <td style="color: #6b7280; font-size: 9.5pt;">MONTHLY TOTAL</td>
          <td style="color: #4b5563; font-size: 9.5pt;">${totals.fmtMonthlyTotal} / mo</td>
        </tr>
        <tr>
          <td style="color: #7A0000; font-size: 9.5pt; border-bottom: 1px dashed #e5e7eb; padding-bottom: 4px;">DURATION</td>
          <td style="color: #7A0000; font-size: 9.5pt; border-bottom: 1px dashed #e5e7eb; padding-bottom: 4px;">${totals.months} Months (×${totals.months})</td>
        </tr>
        `
            : ""
        }
        <tr>
          <td>${totals.months > 1 ? `SUBTOTAL (${totals.months}M)` : "SUBTOTAL"}</td>
          <td>${totals.fmtSubtotal}</td>
        </tr>
        ${
          (!data.currency || data.currency === "INR") &&
          data.gstType === "CGST_SGST"
            ? `
        <tr>
          <td>CGST</td>
          <td>${totals.fmtCgst}</td>
        </tr>
        <tr>
          <td>SGST</td>
          <td>${totals.fmtSgst}</td>
        </tr>
        `
            : `
        <tr>
          <td>${taxSummaryLabel}</td>
          <td>${totals.fmtVatWithSym}</td>
        </tr>
        `
        }
        <tr class="total-row">
          <td>${totals.months > 1 ? "INVOICE TOTAL" : "TOTAL"}</td>
          <td>${totals.fmtTotal}</td>
        </tr>
      </table>
    </div>
    `
        : ""
    }
  </div>

  <!-- SIGNATORY -->
  <div class="signatory-section">
    <div class="signatory-box" style="height: auto; margin-bottom: 2pt; display: flex; flex-direction: column; align-items: center; width: 180pt;">
      <div style="font-size: 10pt; font-weight: bold; color: #000; margin-bottom: 2pt; width: 100%; text-align: center;">For ${ownerName}</div>
      <img src="${signatureBase64}" alt="Signature" style="height: 40pt; width: auto; display: block; margin-bottom: -4pt;" />
      <div class="signatory-label" style="width: 100%;">Authorised Signatory</div>
      <img src="${stampBase64}" alt="Stamp" style="height: 60pt; width: auto; display: block; margin-top: 4pt;" />
    </div>
  </div>

  <!-- TERMS AND CONDITIONS -->
  <div class="terms-section">
    <div class="terms-title">TERMS AND CONDITIONS</div>
    <div class="terms-content">${termsLines}</div>
    <div class="enquiry-note">For any enquiry, reach out via email to <a href="mailto:${ownerEmail}" style="color: #000; text-decoration: none;">${ownerEmail}</a>, call to <a href="tel:${ownerPhone}" style="color: #000; text-decoration: none;">${ownerPhone}</a></div>
  </div>

  <!-- FIXED FOOTER -->
  <div class="page-footer">
    <!-- Phone -->
    <div class="footer-col">
      <div class="footer-icon">
        ${RAW_SVG_ICONS.phone}
      </div>
      <div class="footer-text">${ownerPhone.replace(/\s+/g, "").replace("+91", "+91 ")}</div>
    </div>
    <!-- Website -->
    <div class="footer-col">
      <div class="footer-icon">
        ${RAW_SVG_ICONS.globe}
      </div>
      <div class="footer-text">
        <a href="${ownerWebsite}" style="color: inherit; text-decoration: none;">${ownerWebsite.replace(/\/$/, "")}</a>
      </div>
    </div>
    <!-- Address -->
    <div class="footer-col col-address">
      <div class="footer-icon">
        ${RAW_SVG_ICONS.mapPin}
      </div>
      <div class="footer-text">
        ${ownerAddressLines}
      </div>
    </div>
  </div>

</div>
</body>
</html>`;
}
