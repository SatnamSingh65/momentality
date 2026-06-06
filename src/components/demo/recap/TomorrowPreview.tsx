import { Clock } from "lucide-react";
import { eveningRecap } from "@/data/evening-recap";
import { familyMembers } from "@/data/family";
import { DEMO_TOMORROW_FORMATTED } from "@/lib/demo-date";
import { PRIORITY_STYLES } from "@/data/priority";

function getMember(id: string) {
  return familyMembers.find((m) => m.id === id);
}

export default function TomorrowPreview() {
  const { tomorrowEvents, tomorrowTasks } = eveningRecap;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-slate-50 px-5 py-3.5">
        <h3 className="text-sm font-semibold text-momentality-navy">
          Tomorrow's preview
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          {DEMO_TOMORROW_FORMATTED}
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-slate-50 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {/* Events column */}
        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Top events
          </p>
          <ul className="flex flex-col gap-2.5">
            {tomorrowEvents.map((event, i) => {
              const member = getMember(event.memberId);
              return (
                <li key={i} className="flex items-start gap-2.5">
                  <div
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                    style={{ backgroundColor: member?.hexColor }}
                  >
                    {member?.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-momentality-navy truncate">
                      {event.title}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-2.5 w-2.5" />
                      {event.time}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Tasks column */}
        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Top tasks
          </p>
          <ul className="flex flex-col gap-2.5">
            {tomorrowTasks.map((task, i) => {
              const member = getMember(task.assigneeId);
              return (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2 border-slate-200" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-momentality-navy truncate">
                      {task.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${PRIORITY_STYLES[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {member?.firstName}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
