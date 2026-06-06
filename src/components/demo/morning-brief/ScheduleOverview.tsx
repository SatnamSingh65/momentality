import React from "react";
import { ChevronRight, MapPin, AlertTriangle } from "lucide-react";
import { calendarEvents } from "@/data/calendar-events";
import {
  getMemberColor,
  getMemberName,
} from "@/components/demo/morning-brief/helpers";

export default function ScheduleOverview() {
  const todayStr = "2026-06-22";
  const todayEvents = calendarEvents
    .filter((e) => e.date === todayStr)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-50">
        <h2 className="text-sm font-semibold text-momentality-navy">
          Today's schedule
        </h2>
        <a
          href="/demo/calendar"
          className="flex items-center gap-0.5 text-xs font-medium text-momentality-primary hover:underline"
        >
          View calendar <ChevronRight className="h-3 w-3" />
        </a>
      </div>
      <ul className="divide-y divide-slate-50">
        {todayEvents.map((event) => (
          <li
            key={event.id}
            className={`flex items-center gap-3 px-4 py-3 ${event.conflict ? "bg-red-50/50" : ""}`}
          >
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ backgroundColor: getMemberColor(event.memberId) }}
            />
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-medium truncate ${event.conflict ? "text-red-700" : "text-momentality-navy"}`}
              >
                {event.title}
              </p>
              {event.location && (
                <p className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-2.5 w-2.5" />
                  {event.location}
                </p>
              )}
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="text-xs font-medium text-slate-500">
                {event.startTime}
              </p>
              <p className="text-xs text-slate-400">
                {getMemberName(event.memberId)}
              </p>
            </div>
            {event.conflict && (
              <AlertTriangle className="h-4 w-4 flex-shrink-0 text-red-400" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
