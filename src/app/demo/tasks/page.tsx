"use client";

import { useState, useMemo } from "react";
import { tasks } from "@/data/tasks";
import FilterTabs from "@/components/demo/tasks/FilterTabs";
import TaskRow from "@/components/demo/tasks/TaskRow";
import EmptyState from "@/components/demo/tasks/EmptyState";
import CompletedSection from "@/components/demo/tasks/CompletedSection";
import { sortTasks, filterTasks } from "@/components/demo/tasks/utils";
import { TABS, type Tab } from "@/components/demo/tasks/constants";

export default function TasksPage() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [completedIds, setCompletedIds] = useState<Set<string>>(
    () => new Set(tasks.filter((t) => t.completed).map((t) => t.id)),
  );
  const [completedOpen, setCompletedOpen] = useState(false);

  function toggleTask(id: string) {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const activeTasks = useMemo(
    () => sortTasks(tasks.filter((t) => !completedIds.has(t.id))),
    [completedIds],
  );
  const completedTasks = useMemo(
    () => sortTasks(tasks.filter((t) => completedIds.has(t.id))),
    [completedIds],
  );
  const filteredActive = useMemo(
    () => filterTasks(activeTasks, activeTab),
    [activeTasks, activeTab],
  );

  const tabCounts: Record<Tab, number> = {
    All: activeTasks.length,
    Today: filterTasks(activeTasks, "Today").length,
    "This Week": filterTasks(activeTasks, "This Week").length,
    Overdue: filterTasks(activeTasks, "Overdue").length,
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-momentality-navy">Tasks</h2>
        <p className="mt-0.5 text-sm text-slate-400">
          {activeTasks.length} active · {completedTasks.length} completed
        </p>
      </div>

      {/* Filter tabs */}
      <FilterTabs
        activeTab={activeTab}
        tabCounts={tabCounts}
        onChange={setActiveTab}
      />

      {/* Active list */}
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        {filteredActive.length === 0 ? (
          <EmptyState tab={activeTab} />
        ) : (
          <ul className="divide-y divide-slate-50">
            {filteredActive.map((task) => (
              <li key={task.id}>
                <TaskRow
                  task={task}
                  done={completedIds.has(task.id)}
                  onToggle={() => toggleTask(task.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Completed section */}
      <CompletedSection
        tasks={completedTasks}
        open={completedOpen}
        onToggleOpen={() => setCompletedOpen((v) => !v)}
        onToggleTask={toggleTask}
      />
    </div>
  );
}
