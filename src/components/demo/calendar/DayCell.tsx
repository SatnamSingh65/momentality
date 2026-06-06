"use client";
import { calendarEvents } from "@/data/calendar-events";
import { familyMembers } from "@/data/family";
import { toDateStr } from "@/lib/utils";

export default function DayCell({
  day,
  year,
  month,
  visibleMembers,
  isSelected,
  isToday,
  onClick,
}: {
  day: number;
  year: number;
  month: number;
  visibleMembers: string[];
  isSelected: boolean;
  isToday: boolean;
  onClick: () => void;
}) {
  const dateStr = toDateStr(year, month, day);
  const dayEvents = calendarEvents.filter(
    (e) => e.date === dateStr && visibleMembers.includes(e.memberId),
  );
  const hasConflict = dayEvents.some((e) => e.conflict);
  const memberIds = [...new Set(dayEvents.map((e) => e.memberId))];

  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center rounded-xl p-1.5 transition-all min-h-[52px] w-full cursor-pointer
        ${
          isSelected
            ? "bg-momentality-primary/10 border-2 border-momentality-primary"
            : hasConflict
              ? "border-2 border-red-400 bg-red-50 shadow-sm shadow-red-100 hover:bg-red-100"
              : "border border-transparent hover:bg-slate-50"
        }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium leading-none
        ${
          isToday || isSelected
            ? "text-momentality-primary font-semibold"
            : hasConflict
              ? "text-red-600 font-semibold"
              : "text-slate-600"
        }`}
      >
        {day}
      </span>
      {memberIds.length > 0 && (
        <div className="mt-1 flex flex-wrap justify-center gap-0.5">
          {memberIds.slice(0, 4).map((id) => {
            const member = familyMembers.find((m) => m.id === id);
            return (
              <span
                key={id}
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: member?.hexColor }}
              />
            );
          })}
        </div>
      )}
    </button>
  );
}
