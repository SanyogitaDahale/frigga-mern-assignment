export const STATUS_LABELS = {
  researching: "Researching",
  applied: "Applied",
  interviewing: "Interviewing",
  offer: "Offer",
  rejected: "Rejected",
  archived: "Archived",
};

export const CATEGORY_LABELS = {
  behavioral: "Behavioral",
  coding: "Coding",
  "system-design": "System design",
  culture: "Culture",
  other: "Other",
};

export const STATUS_STYLES = {
  researching: "bg-stone-100 text-stone-700",
  applied: "bg-blue-100 text-blue-800",
  interviewing: "bg-pink-100 text-pink-800",
  offer: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
  archived: "bg-stone-200 text-stone-600",
};

export function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function toDateInput(value) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}
