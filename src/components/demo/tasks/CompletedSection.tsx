"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Task } from "@/data/tasks";
import TaskRow from "./TaskRow";

export default function CompletedSection({
  tasks,
  open,
  onToggleOpen,
  onToggleTask,
}: {
  tasks: Task[];
  open: boolean;
  onToggleOpen: () => void;
  onToggleTask: (id: string) => void;
}) {
  if (tasks.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <button
        onClick={onToggleOpen}
        className="flex w-full items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-momentality-primary">
            <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6l3 3 5-5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-sm font-semibold text-momentality-navy">
            Completed
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
            {tasks.length}
          </span>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {open && (
        <ul className="divide-y divide-slate-50 border-t border-slate-50">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskRow
                task={task}
                done
                onToggle={() => onToggleTask(task.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
