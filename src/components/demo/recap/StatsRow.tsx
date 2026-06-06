import { CheckCircle2, CalendarDays } from "lucide-react";
import { eveningRecap } from "@/data/evening-recap";

export default function StatsRow() {
  const { tasksCompleted, tasksTotal, eventsAttended, eventsTotal } =
    eveningRecap;

  const stats = [
    {
      icon: CheckCircle2,
      iconBg: "bg-teal-50",
      iconColor: "text-momentality-primary",
      barColor: "bg-teal-400",
      label: "Tasks completed",
      value: tasksCompleted,
      total: tasksTotal,
      color: "text-momentality-primary",
    },
    {
      icon: CalendarDays,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-500",
      barColor: "bg-blue-400",
      label: "Events attended",
      value: eventsAttended,
      total: eventsTotal,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm"
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${s.iconBg}`}
          >
            <s.icon className={`h-5 w-5 ${s.iconColor}`} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium mb-0.5">
              {s.label}
            </p>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold ${s.color}`}>{s.value}</span>
              <span className="text-sm text-slate-400">/ {s.total}</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full md:w-24 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${s.barColor}`}
                style={{ width: `${(s.value / s.total) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
