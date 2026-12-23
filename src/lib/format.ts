import { brand } from "@/config/brand";

const naira = new Intl.NumberFormat(brand.locale, {
  style: "currency",
  currency: brand.currency,
  maximumFractionDigits: 0,
});

/** 45000 → "₦45,000" */
export const formatPrice = (amount: number) => naira.format(amount);
