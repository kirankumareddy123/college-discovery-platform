export function formatCurrency(value: number) {
  if (value >= 100000) {
    return `Rs ${(value / 100000).toFixed(1)}L`;
  }

  return `Rs ${value.toLocaleString("en-IN")}`;
}

export function formatShortLocation(location: string) {
  return location.split(",")[0];
}
