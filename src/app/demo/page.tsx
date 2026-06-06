"use client";

import { Sun, Cloud, MapPin } from "lucide-react";
import { morningBrief } from "@/data/morning-brief";
import { DEMO_DATE, DEMO_DATE_FORMATTED } from "@/lib/demo-date";
import StatCards from "@/components/demo/dashboard/StatCards";
import ConflictAlert from "@/components/demo/morning-brief/ConflictAlert";
import ScheduleOverview from "@/components/demo/morning-brief/ScheduleOverview";
import PriorityTasks from "@/components/demo/morning-brief/PriorityTasks";
import Alerts from "@/components/demo/morning-brief/Alerts";
import AiInsight from "@/components/demo/morning-brief/AiInsight";

// Dashboard sections are implemented as separate components under
// `src/components/demo/dashboard/*`.

// ─── Conflict Alert ───────────────────────────────────────────────────────────

// The individual dashboard sections live in modules under
// `src/components/demo/dashboard/*` to keep the page file small.

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { greeting } = morningBrief;

  // Get today's date
  const todayStr = DEMO_DATE;
  const date = DEMO_DATE_FORMATTED;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Greeting + Weather */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-momentality-navy">
            {greeting} 👋
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">{date}</p>
        </div>

        {/* Weather widget */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-sm flex-shrink-0">
          <div className="relative">
            <Sun className="h-7 w-7 text-yellow-400" />
            <Cloud className="absolute -bottom-1 -right-1 h-3.5 w-3.5 text-slate-300" />
          </div>
          <div className="text-right">
            <p className="text-base font-bold text-momentality-navy leading-tight">
              {morningBrief.weather.temp}
            </p>
            <p className="text-[11px] text-slate-400 leading-tight">
              {morningBrief.weather.condition}
            </p>
            <p className="text-[11px] text-slate-400 leading-tight flex items-center justify-end gap-0.5">
              <MapPin className="h-2.5 w-2.5" />
              {morningBrief.weather.location}
            </p>
          </div>
        </div>
      </div>

      {/* Stat cards — matches image 2 layout */}
      <StatCards todayStr={todayStr} />

      {/* Conflict alert — matches image 2 with Resolve button */}
      <ConflictAlert />

      {/* Today's schedule */}
      <ScheduleOverview />

      {/* Priority tasks */}
      <PriorityTasks />

      {/* Misc alerts */}
      <Alerts />

      {/* AI Insight */}
      <AiInsight />
    </div>
  );
}
