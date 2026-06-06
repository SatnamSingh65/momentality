import { DEMO_DATE, DEMO_WEEK_END } from "@/lib/demo-date";
export const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 } as const;

export const PRIORITY_STYLES: Record<string, string> = {
  High:   "bg-red-50 text-red-600 border border-red-100",
  Medium: "bg-yellow-50 text-yellow-600 border border-yellow-100",
  Low:    "bg-green-50 text-green-600 border border-green-100",
};

export const CATEGORY_STYLES: Record<string, string> = {
  household: "bg-blue-50 text-blue-600",
  kids:      "bg-pink-50 text-pink-600",
  health:    "bg-emerald-50 text-emerald-600",
  finance:   "bg-purple-50 text-purple-600",
  errands:   "bg-orange-50 text-orange-600",
};

export const CATEGORY_LABEL: Record<string, string> = {
  household: "Household",
  kids:      "Kids",
  health:    "Health",
  finance:   "Finance",
  errands:   "Errands",
};

export const TODAY    = DEMO_DATE;
export const WEEK_END = DEMO_WEEK_END;

export type Tab = "All" | "Today" | "This Week" | "Overdue";
export const TABS: Tab[] = ["All", "Today", "This Week", "Overdue"];