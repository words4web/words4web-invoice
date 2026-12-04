import { QuotationPreviewProps } from "@/types/quotation";
import { COMPANY } from "@/data/company";

export function QuotationPreviewClient({ data }: QuotationPreviewProps) {
  const ownerName = data.ownerName || COMPANY.name;
  const ownerAddress = data.ownerAddress || COMPANY.address;
  const ownerPhone = data.ownerPhone || COMPANY.phones[0];
  const ownerEmail = data.ownerEmail || COMPANY.email;
  const ownerWebsite = data.ownerWebsite || COMPANY.website;

  return (
    <div
      style={{
        margin: "16px 0",
        padding: "12px 0 8px",
        fontSize: "10.5pt",
        lineHeight: "1.45",
        borderBottom: "2px solid #000",
      }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}>
        <div style={{ textAlign: "left" }}>
          <div
            style={{
              fontWeight: "bold",
              fontSize: "11pt",
              color: "#000",
              marginBottom: "4px",
              textTransform: "uppercase",
            }}>
            Quotation From
          </div>
          <div
            style={{
              fontWeight: "bold",
              fontSize: "11pt",
              color: "#000",
              marginBottom: "2px",
            }}>
            {ownerName}
          </div>
          <a
            href={ownerWebsite}
            target="_blank"
            style={{
              color: "#000",
              textDecoration: "none",
              display: "block",
              marginBottom: "4px",
            }}>
            {ownerWebsite}
          </a>
          <div style={{ whiteSpace: "pre-wrap", color: "#000" }}>
            {ownerAddress}
          </div>
          <div style={{ marginTop: "4px", color: "#000" }}>
            Email: {ownerEmail}
          </div>
          <div style={{ color: "#000" }}>Phone: {ownerPhone}</div>
          {data?.gstNo && (
            <div style={{ color: "#000" }}>GST No: {data.gstNo}</div>
          )}
          {data?.hsnCode && (
            <div style={{ color: "#000" }}>SAC: {data.hsnCode}</div>
          )}
        </div>
        <div style={{ textAlign: "left" }}>
          <div
            style={{
              fontWeight: "bold",
              fontSize: "11pt",
              color: "#000",
              marginBottom: "4px",
              textTransform: "uppercase",
            }}>
            Quotation For
          </div>
          <div
            style={{
              whiteSpace: "pre-wrap",
              color: "#000",
            }}>
            {data?.clientAddress || "—"}
          </div>
          {data?.clientGstNo && (
            <div style={{ marginTop: "4px", color: "#000" }}>
              GST No: {data.clientGstNo}
            </div>
          )}
        </div>
      </div>
      <div
        style={{
          textAlign: "center",
          marginTop: "12px",
          color: "#000",
          fontWeight: 500,
        }}>
        Country of Supply: {data?.countryOfSupply || "India"}
      </div>
    </div>
  );
}
