"use client";

import { familyMembers } from "@/data/family";
import DayCell from "@/components/demo/calendar/DayCell";

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarGrid({
  year,
  month,
  todayDay,
  selectedDay,
  visibleMembers,
  onSelectDay,
}: {
  year: number;
  month: number;
  todayDay: number;
  selectedDay: number | null;
  visibleMembers: string[];
  onSelectDay: (day: number) => void;
}) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  return (
    <div className="flex-1 min-w-0 rounded-2xl border border-momentality-bg bg-white shadow-sm overflow-hidden">
      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-momentality-bg">
        {DAYS_OF_WEEK.map((d) => (
          <div
            key={d}
            className="py-2.5 text-center text-[11px] font-semibold uppercase tracking-wide text-momentality-navy/60"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7 gap-1 p-2">
        {Array.from({ length: totalCells }).map((_, i) => {
          const day = i - firstDay + 1;
          const inMonth = day >= 1 && day <= daysInMonth;
          if (!inMonth)
            return (
              <div
                key={i}
                className="min-h-[52px] border border-transparent "
              />
            );
          return (
            <DayCell
              key={i}
              day={day}
              year={year}
              month={month}
              visibleMembers={visibleMembers}
              isSelected={selectedDay === day}
              isToday={todayDay === day}
              onClick={() => onSelectDay(day)}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 border-t border-momentality-bg px-4 py-3 ">
        {familyMembers.map((m) => (
          <span
            key={m.id}
            className="flex items-center gap-1.5 text-xs text-momentality-navy/60"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: m.hexColor }}
            />
            {m.firstName}
          </span>
        ))}
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" /> Conflict
        </span>
      </div>
    </div>
  );
}
