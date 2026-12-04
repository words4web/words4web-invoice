import { FormInput, FormTextarea } from "./FormFields";
import { OwnerDetailsFormProps } from "@/types/forms";

export function OwnerDetailsForm({
  ownerName,
  ownerAddress,
  ownerPhone,
  ownerEmail,
  ownerWebsite,
  gstNo = "",
  hsnCode = "",
  onChangeField,
}: OwnerDetailsFormProps) {
  return (
    <section>
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 border-b pb-1">
        Company Details (Owner)
      </h2>
      <div className="space-y-3">
        <FormInput
          label="Company / Entity Name"
          placeholder="Words4Web LLP"
          value={ownerName || ""}
          onChange={(val) => onChangeField("ownerName", val)}
        />
        <FormTextarea
          label="Company Address"
          rows={3}
          placeholder="5037, SSRF, Lavate Nagar,&#10;Nashik, Maharashtra - 422002"
          value={ownerAddress}
          onChange={(val) => onChangeField("ownerAddress", val)}
        />
        <FormInput
          label="Phone Number(s)"
          placeholder="+91 70202 07611"
          value={ownerPhone}
          onChange={(val) => onChangeField("ownerPhone", val)}
        />
        <FormInput
          label="Email Address"
          type="email"
          placeholder="deepali@words4web.com"
          value={ownerEmail}
          onChange={(val) => onChangeField("ownerEmail", val)}
        />
        <FormInput
          label="Website"
          type="url"
          placeholder="https://words4web.com"
          value={ownerWebsite}
          onChange={(val) => onChangeField("ownerWebsite", val)}
        />
        <FormInput
          label="GST Number"
          placeholder="e.g. 27ABCDE1234F1Z5"
          value={gstNo}
          onChange={(val) => onChangeField("gstNo", val)}
        />
        <FormInput
          label="SAC"
          placeholder="e.g. 998314"
          value={hsnCode}
          onChange={(val) => onChangeField("hsnCode", val)}
        />
      </div>
    </section>
  );
}
