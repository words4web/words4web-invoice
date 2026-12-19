import React from "react";
import { InvoiceLineItem } from "./invoice";
import { QuotationLineItem } from "./quotation";

export type Tab = "form" | "preview";

export interface MobileTabBarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export interface BankDetailsFormProps {
  bank: string;
  accountName: string;
  accountNo: string;
  ifsc: string;
  accountType: string;
  upiId: string;
  qrCode?: string;
  paypalId?: string;
  showBankDetails?: boolean;
  onToggleBankDetails?: (show: boolean) => void;
  accentColor?: string;
  onChangeField: (
    field:
      | "bank"
      | "accountName"
      | "accountNo"
      | "ifsc"
      | "accountType"
      | "upiId"
      | "qrCode"
      | "paypalId",
    value: string,
  ) => void;
}

export interface ClientDetailsFormProps {
  clientAddress: string;
  clientGstNo?: string;
  onChangeField: (
    field: "clientAddress" | "clientGstNo",
    value: string,
  ) => void;
}

export interface OwnerDetailsFormProps {
  ownerName?: string;
  ownerAddress: string;
  ownerPhone: string;
  ownerEmail: string;
  ownerWebsite: string;
  gstNo?: string;
  hsnCode?: string;
  onChangeField: (
    field:
      | "ownerName"
      | "ownerAddress"
      | "ownerPhone"
      | "ownerEmail"
      | "ownerWebsite"
      | "gstNo"
      | "hsnCode",
    value: string,
  ) => void;
}

export interface GeneratorHeaderProps {
  title: string;
  onPrint: () => void;
  printing: boolean;
  accentClass?: string;
  onSave?: () => void;
  saveStatus?: "idle" | "saving" | "saved";
}

export interface FormInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  label: React.ReactNode;
  onChange: (value: string) => void;
}

export interface FormTextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "onChange"
> {
  label: React.ReactNode;
  onChange: (value: string) => void;
}

export interface InvoiceItemRowFormProps {
  idx: number;
  item: InvoiceLineItem;
  showRemove: boolean;
  onRemove: () => void;
  onChangeField: (field: keyof InvoiceLineItem, value: any) => void;
  currency?: "INR" | "EUR" | "GBP" | "MYR" | "USD";
}

export interface QuotationItemRowFormProps {
  idx: number;
  item: QuotationLineItem;
  showRemove: boolean;
  onRemove: (idx: number) => void;
  onChangeField: (
    idx: number,
    field: keyof QuotationLineItem,
    value: any,
  ) => void;
  currency?: "INR" | "EUR" | "GBP" | "MYR" | "USD";
}
