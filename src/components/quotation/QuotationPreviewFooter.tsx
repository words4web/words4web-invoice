import { QuotationPreviewProps } from "@/types/quotation";
import { COMPANY } from "@/data/company";
import { PhoneIcon, GlobeIcon, MapPinIcon } from "@/data/icons";

export function QuotationPreviewFooter({ data }: QuotationPreviewProps) {
  const ownerPhone = data.ownerPhone || COMPANY.phones[0];
  const ownerEmail = data.ownerEmail || COMPANY.email;

  return (
    <div style={{ marginTop: "16px", fontSize: "10.5pt" }}>
      {/* ADDITIONAL NOTES */}
      <div
        style={{
          marginTop: "20px",
          fontSize: "9.5pt",
          borderTop: "2px solid #000",
          paddingTop: "10px",
          lineHeight: "1.45",
        }}>
        <div
          style={{
            fontWeight: "bold",
            fontSize: "10pt",
            color: "#000",
            marginBottom: "4px",
            textTransform: "uppercase",
          }}>
          ADDITIONAL NOTES
        </div>
        <div style={{ whiteSpace: "pre-wrap", color: "#000" }}>
          {data.additionalNotes}
        </div>
        <div style={{ marginTop: "6px", color: "#000" }}>
          For any enquiry, reach out via email to{" "}
          <a
            href={`mailto:${ownerEmail}`}
            style={{ color: "#000", textDecoration: "none" }}>
            {ownerEmail}
          </a>
          , call to{" "}
          <a
            href={`tel:${ownerPhone}`}
            style={{ color: "#000", textDecoration: "none" }}>
            {ownerPhone}
          </a>
        </div>
      </div>

      {/* HORIZONTAL CONTACT INFO BLOCK */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginTop: "30px",
          paddingTop: "15px",
          fontSize: "9pt",
          color: "#000",
        }}>
        {/* Phone */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              backgroundColor: "#8C52FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "2px",
            }}>
            <PhoneIcon width="12" height="12" stroke="#fff" />
          </div>
          <span style={{ fontWeight: "600" }}>
            {ownerPhone.replace(/\s+/g, "").replace("+91", "+91 ")}
          </span>
        </div>

        {/* Website */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              backgroundColor: "#8C52FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "2px",
            }}>
            <GlobeIcon width="12" height="12" stroke="#fff" />
          </div>
          <a
            href={data.ownerWebsite || COMPANY.website}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#000",
              textDecoration: "none",
              fontWeight: "600",
            }}>
            {(data.ownerWebsite || COMPANY.website).replace(/\/$/, "")}
          </a>
        </div>

        {/* Address */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            maxWidth: "250px",
          }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              backgroundColor: "#8C52FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "2px",
              flexShrink: 0,
            }}>
            <MapPinIcon width="12" height="12" stroke="#fff" />
          </div>
          <div
            style={{
              lineHeight: "1.35",
              fontWeight: "600",
              whiteSpace: "pre-wrap",
            }}>
            {data?.ownerAddress || COMPANY.address}
          </div>
        </div>
      </div>
    </div>
  );
}
