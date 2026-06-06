"use client";
import { Mail } from "lucide-react";
import { familyMembers } from "@/data/family";
import type { Task } from "@/data/tasks";
import {
  PRIORITY_STYLES,
  CATEGORY_STYLES,
  CATEGORY_LABEL,
  TODAY,
} from "./constants";

export default function TaskRow({
  task,
  done,
  onToggle,
}: {
  task: Task;
  done: boolean;
  onToggle: () => void;
}) {
  const member = familyMembers.find((m) => m.id === task.assigneeId);

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3.5 transition-colors ${done ? "opacity-60" : "hover:bg-slate-50/60"}`}
    >
      {/* Checkbox */}
      <button
        onClick={onToggle}
        aria-label={done ? "Mark incomplete" : "Mark complete"}
        className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-all cursor-pointer
          ${
            done
              ? "border-momentality-primary bg-momentality-primary"
              : "border-slate-300 hover:border-momentality-primary"
          }`}
      >
        {done && (
          <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6l3 3 5-5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <p
            className={`text-sm font-medium ${done ? "line-through text-slate-400" : "text-momentality-navy"}`}
          >
            {task.title}
          </p>
          {task.fromEmail && (
            <span className="flex items-center gap-1 rounded-full bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-600">
              <Mail className="h-2.5 w-2.5" /> From email
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div
              className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
              style={{ backgroundColor: member?.hexColor }}
            >
              {member?.initials}
            </div>
            <span className="text-xs text-slate-400">{member?.firstName}</span>
          </div>
          <span className="h-1 w-1 rounded-full bg-slate-200" />
          <span
            className={`text-xs ${!done && task.dueDate < TODAY ? "font-semibold text-red-500" : "text-slate-400"}`}
          >
            Due {task.dueDate}
          </span>
          <span className="h-1 w-1 rounded-full bg-slate-200" />
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${CATEGORY_STYLES[task.category]}`}
          >
            {CATEGORY_LABEL[task.category]}
          </span>
        </div>
      </div>

      {/* Priority badge */}
      <span
        className={`mt-0.5 flex-shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${PRIORITY_STYLES[task.priority]}`}
      >
        {task.priority}
      </span>
    </div>
  );
}
