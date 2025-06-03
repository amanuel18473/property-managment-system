export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-ET", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount);
};
