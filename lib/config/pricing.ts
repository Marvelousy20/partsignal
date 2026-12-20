export const pricing = {
  currency: "USD",
  currencyLabel: "USD",
  standardRequest: 0,
  emergencySourcingFrom: 19,
  supplierMembershipMonthly: 49,
  businessManagementMonthly: 99,
} as const;

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: pricing.currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
