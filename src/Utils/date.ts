// src/utils/date.ts

export const formatDate = (raw?: string): string => {
  if (!raw) return "—";

  // Remove microseconds if present (.######)
  const fixed = raw.replace(/\.\d+/, "");
  const date = new Date(fixed);

  if (isNaN(date.getTime())) return "Invalid Date";
  return date.toLocaleString();
};
