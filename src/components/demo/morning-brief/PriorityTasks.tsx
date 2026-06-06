"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { tasks } from "@/data/tasks";
import {
  getMemberName,
  priorityStyles,
} from "@/components/demo/morning-brief/helpers";

export default function PriorityTasks() {
  const [completed, setCompleted] = useState<string[]>([]);

  const topTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => {
      const order = { High: 0, Medium: 1, Low: 2 } as any;
      return order[a.priority] - order[b.priority];
    })
    .slice(0, 3);

  function toggle(id: string) {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-50">
        <h2 className="text-sm font-semibold text-momentality-navy">
          Priority tasks
        </h2>
        <a
          href="/demo/tasks"
          className="flex items-center gap-0.5 text-xs font-medium text-momentality-primary hover:underline"
        >
          All tasks <ChevronRight className="h-3 w-3" />
        </a>
      </div>
      <ul className="divide-y divide-slate-50">
        {topTasks.map((task) => {
          const done = completed.includes(task.id);
          return (
            <li key={task.id} className="flex items-center gap-3 px-4 py-3">
              <button
                onClick={() => toggle(task.id)}
                aria-label={done ? "Mark incomplete" : "Mark complete"}
                className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-colors
                  ${done ? "border-momentality-primary bg-momentality-primary" : "border-slate-300 hover:border-momentality-primary cursor-pointer"}`}
              >
                {done && (
                  <svg
                    className="h-3 w-3 text-white"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm truncate ${done ? "text-slate-400 line-through" : "text-momentality-navy"}`}
                >
                  {task.title}
                </p>
                <p className="text-xs text-slate-400">
                  {getMemberName(task.assigneeId)} · Due {task.dueDate}
                </p>
              </div>
              <span
                className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${priorityStyles[task.priority]}`}
              >
                {task.priority}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
