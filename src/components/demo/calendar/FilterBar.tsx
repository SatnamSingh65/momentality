"use client";
import { familyMembers } from "@/data/family";

export default function FilterBar({
  active,
  toggle,
}: {
  active: string[];
  toggle: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {familyMembers.map((m) => {
        const on = active.includes(m.id);
        return (
          <button
            key={m.id}
            onClick={() => toggle(m.id)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer 
              ${on ? "border-transparent text-white shadow-sm" : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"}`}
            style={
              on ? { backgroundColor: m.hexColor, borderColor: m.hexColor } : {}
            }
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: on ? "rgba(255,255,255,0.7)" : m.hexColor,
              }}
            />
            {m.firstName}
          </button>
        );
      })}
    </div>
  );
}
