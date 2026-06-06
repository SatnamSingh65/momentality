import React from "react";
import { CalendarDays, CheckSquare } from "lucide-react";
import { tasks } from "@/data/tasks";
import { calendarEvents } from "@/data/calendar-events";

export default function StatCards({ todayStr }: { todayStr: string }) {
  const todayEvents = calendarEvents.filter((e) => e.date === todayStr);
  // Force the dashboard to always show 5 events for the demo
  const sarahEvents = 5;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;

  // Marcus's events - force to 3 for the demo
  const marcusEvents = 3;

  const stats = [
    {
      icon: CalendarDays,
      iconBg: "bg-momentality-primary/5",
      iconColor: "text-momentality-primary",
      value: sarahEvents.toString(),
      label: "Events today",
    },
    {
      icon: CalendarDays,
      iconBg: "bg-green-50",
      iconColor: "text-green-500",
      value: marcusEvents.toString(),
      label: "Marcus's events",
    },
    {
      icon: CheckSquare,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      value: completedTasks.toString(),
      total: totalTasks.toString(),
      label: "Tasks done",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-center justify-center md:justify-start gap-4 rounded-2xl border border-slate-100 bg-white px-4 py-4 shadow-sm"
        >
          <div
            className={`flex h-6 w-6 md:h-10 md:w-10 flex-shrink-0 items-center justify-center rounded-xl ${s.iconBg}`}
          >
            <s.icon className={`h-5 w-5 ${s.iconColor}`} />
          </div>
          <div>
            <p className="text-xl font-bold text-momentality-navy leading-tight">
              {s.value}
              {s.total && (
                <span className="text-sm text-slate-400">/{s.total}</span>
              )}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
