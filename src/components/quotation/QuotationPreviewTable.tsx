import { QuotationPreviewTableProps } from "@/types/quotation";

export function QuotationPreviewTable({
  items,
  currency = "INR",
  gstType = "IGST",
}: QuotationPreviewTableProps) {
  const filteredItems =
    items?.filter((i) => i.description || i.qty || i.rate) || [];

  const isVat = currency === "EUR" || currency === "GBP";
  const isSst = currency === "MYR";
  const isUsd = currency === "USD";
  const isCgstSgst =
    (!currency || currency === "INR") && gstType === "CGST_SGST";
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

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "9pt",
        marginBottom: "40px",
      }}>
      <thead>
        <tr style={{ background: "#8C52FF" }}>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 6px",
              textAlign: "left",
              fontWeight: "bold",
              color: "#fff",
            }}>
            ITEMS
          </th>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 4px",
              textAlign: "center",
              fontWeight: "bold",
              color: "#fff",
              width: "55px",
            }}>
            {taxHeader1}
          </th>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 4px",
              textAlign: "center",
              fontWeight: "bold",
              color: "#fff",
              width: "35px",
            }}>
            QTY
          </th>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 6px",
              textAlign: "right",
              fontWeight: "bold",
              color: "#fff",
              width: "80px",
            }}>
            RATE
          </th>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 6px",
              textAlign: "right",
              fontWeight: "bold",
              color: "#fff",
              width: "80px",
            }}>
            AMOUNT
          </th>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 6px",
              textAlign: "right",
              fontWeight: "bold",
              color: "#fff",
              width: "80px",
            }}>
            {taxHeader2}
          </th>
          <th
            style={{
              border: "1px solid #000",
              padding: "6px 6px",
              textAlign: "right",
              fontWeight: "bold",
              color: "#fff",
              width: "90px",
            }}>
            TOTAL
          </th>
        </tr>
      </thead>
      <tbody>
        {filteredItems.map((item, idx) => {
          const qty = parseFloat(item.qty) || 0;
          const rate = parseFloat(item.rate) || 0;
          const mode = item.amountMode ?? (item.isNegative ? "waived" : "add");
          const isDiscounted = mode === "waived";
          const isSubtract = mode === "subtract";
          const gstRate = parseFloat(item.gstRate) || 0;
          const amount = isDiscounted
            ? 0
            : isSubtract
              ? -(qty * rate)
              : qty * rate;
          const igst = isDiscounted ? 0 : amount * (gstRate / 100);
          const total = amount + igst;
          const fmtCurrency = (v: number) =>
            `${symbol}${formatVal(Math.abs(v))}`;

          return (
            <tr key={idx}>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 6px",
                  verticalAlign: "middle",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  overflowWrap: "anywhere",
                  textAlign: "left",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                <span>{item.description}</span>
                {isDiscounted && (
                  <span
                    style={{
                      fontSize: "7.5pt",
                      color: "#16a34a",
                      fontStyle: "italic",
                      fontWeight: 600,
                      marginLeft: "6px",
                      whiteSpace: "nowrap",
                    }}>
                    (Waived)
                  </span>
                )}
                {isSubtract && (
                  <span
                    style={{
                      fontSize: "7.5pt",
                      color: "#16a34a",
                      fontStyle: "italic",
                      fontWeight: 600,
                      marginLeft: "6px",
                      whiteSpace: "nowrap",
                    }}>
                    (Discount)
                  </span>
                )}
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 4px",
                  textAlign: "center",
                  verticalAlign: "middle",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                {item.gstRate}%
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 4px",
                  textAlign: "center",
                  verticalAlign: "middle",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                {item.qty}
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 6px",
                  textAlign: "right",
                  verticalAlign: "middle",
                  whiteSpace: "nowrap",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                {fmtCurrency(isSubtract ? -Math.abs(rate) : rate)}
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 6px",
                  textAlign: "right",
                  verticalAlign: "middle",
                  whiteSpace: "nowrap",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                {fmtCurrency(amount)}
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 6px",
                  textAlign: "right",
                  verticalAlign: "middle",
                  whiteSpace: "nowrap",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                {fmtCurrency(igst)}
              </td>
              <td
                style={{
                  border: "1px solid #000",
                  padding: "6px 6px",
                  textAlign: "right",
                  verticalAlign: "middle",
                  whiteSpace: "nowrap",
                  color: "#111",
                  fontWeight: "normal",
                }}>
                {fmtCurrency(total)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
