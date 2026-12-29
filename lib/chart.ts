/** Chart rows for <Bars>: values kept on the 0–100 scale, and the largest one highlighted. */
export function highlightLargest(rows: { label: string; value: number }[]) {
  const clean = rows.map((r) => ({ label: r.label, value: Math.min(100, Math.max(0, r.value)) }));
  const max = Math.max(...clean.map((r) => r.value));
  return clean.map((r) => ({ ...r, key: r.value === max }));
}
