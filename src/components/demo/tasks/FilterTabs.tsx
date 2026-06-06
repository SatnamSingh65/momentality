"use client";
import { TABS, type Tab } from "@/components/demo/tasks/constants";

export default function FilterTabs({
  activeTab,
  tabCounts,
  onChange,
}: {
  activeTab: Tab;
  tabCounts: Record<Tab, number>;
  onChange: (tab: Tab) => void;
}) {
  return (
    <div className="flex gap-1 rounded-2xl border border-slate-100 bg-white p-1.5 shadow-sm">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer
            ${
              activeTab === tab
                ? "bg-momentality-primary text-white shadow-sm"
                : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
            }`}
        >
          {tab}
          {tabCounts[tab] > 0 && (
            <span
              className={`flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold
                ${
                  activeTab === tab
                    ? "bg-white/20 text-white"
                    : tab === "Overdue"
                      ? "bg-red-100 text-red-600"
                      : "bg-slate-100 text-slate-500"
                }`}
            >
              {tabCounts[tab]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
