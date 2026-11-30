import { FormInput, FormTextarea } from "@/components/FormFields";
import { QuotationItemRowFormProps } from "@/types/forms";

export function QuotationItemRowForm({
  idx,
  item,
  showRemove,
  onRemove,
  onChangeField,
  currency = "INR",
}: QuotationItemRowFormProps) {
  const isVat = currency === "EUR" || currency === "GBP";
  const isSst = currency === "MYR";
  const isUsd = currency === "USD";
  const taxLabel = isSst
    ? "SST Rate (%)"
    : isVat
      ? "VAT Rate (%)"
      : isUsd
        ? "Tax Rate (%)"
        : "GST Rate (%)";

  const currencySymbols = {
    INR: "₹",
    EUR: "€",
    GBP: "£",
    MYR: "RM",
    USD: "$",
  };
  const symbol = currencySymbols[currency] || "₹";
  const rateLabel = `Rate (${symbol})`;

  return (
    <div className="border border-gray-100 rounded-lg p-3 space-y-2 bg-gray-50">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold text-gray-400">
          Item {idx + 1}
        </span>
        {showRemove && (
          <button
            onClick={() => onRemove(idx)}
            className="text-xs text-red-500 hover:text-red-750 cursor-pointer font-medium">
            Remove
          </button>
        )}
      </div>
      <FormTextarea
        label="Description / Items"
        rows={2}
        placeholder="Website Creation"
        value={item?.description}
        onChange={(val) => onChangeField(idx, "description", val)}
      />
      <div className="grid grid-cols-3 gap-2">
        <FormInput
          label={taxLabel}
          type="number"
          placeholder="0"
          value={item?.gstRate}
          onChange={(val) => onChangeField(idx, "gstRate", val)}
        />
        <FormInput
          label="Qty"
          type="number"
          placeholder="1"
          value={item?.qty}
          onChange={(val) => onChangeField(idx, "qty", val)}
        />
        <div className="flex flex-col">
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1 tracking-wide">
            {rateLabel}
          </label>
          <div className="flex rounded shadow-sm">
            <button
              type="button"
              onClick={() =>
                onChangeField(idx, "isNegative", !item?.isNegative)
              }
              className={`px-2.5 py-1.5 text-xs font-semibold border border-r-0 rounded-l transition-colors duration-150 cursor-pointer flex items-center justify-center min-w-[36px] ${
                item?.isNegative
                  ? "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"
                  : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
              title={
                item?.isNegative
                  ? "Item is waived (100% discount, excluded from total)"
                  : "Click to waive this item (100% discount)"
              }>
              {item?.isNegative ? "Waived" : "+"}
            </button>
            <input
              type="number"
              placeholder="0"
              min={0}
              value={item?.rate}
              onChange={(e) =>
                onChangeField(
                  idx,
                  "rate",
                  String(Math.max(0, Number(e.target.value))),
                )
              }
              className="w-full border border-gray-200 rounded rounded-l-none px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500 bg-white text-gray-900 placeholder-gray-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
