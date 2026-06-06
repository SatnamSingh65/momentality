"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { eveningRecap } from "@/data/evening-recap";
import CustomTooltip from "@/components/demo/recap/CustomTooltip";

export default function WeeklyChart() {
  const { weeklyBars } = eveningRecap;
  const [hoveredBar, setHoveredBar] = useState<"total" | "completed" | null>(
    null,
  );

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-momentality-navy">
            Weekly task completion
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Mon – Fri this week</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-momentality-primary" />
            Completed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-300" />
            Total
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart
          data={weeklyBars}
          margin={{ top: 4, right: 4, left: -28, bottom: 0 }}
          barCategoryGap="30%"
          barGap={3}
        >
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#94A3B8", fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#CBD5E1" }}
            allowDecimals={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} />

          {/* Total bar: darkens on hover */}
          <Bar
            dataKey="total"
            fill="#CBD5E1"
            radius={[6, 6, 4, 4]}
            onMouseEnter={() => setHoveredBar("total")}
            onMouseLeave={() => setHoveredBar(null)}
            activeBar={
              hoveredBar === "total"
                ? { fill: "#94A3B8", stroke: "none" }
                : { fill: "#CBD5E1", stroke: "none" }
            }
          />

          {/* Completed bar: dims on hover */}
          <Bar
            dataKey="completed"
            radius={[6, 6, 4, 4]}
            onMouseEnter={() => setHoveredBar("completed")}
            onMouseLeave={() => setHoveredBar(null)}
            activeBar={
              hoveredBar === "completed"
                ? { opacity: 0.72, stroke: "none" }
                : { opacity: 1, stroke: "none" }
            }
          >
            {weeklyBars.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.completed === 0 ? "#E2E8F0" : "#0D9488"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
