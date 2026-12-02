export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

// Parse as local midnight so the date never shifts with the viewer's timezone.
export const shortDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

export const longDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
