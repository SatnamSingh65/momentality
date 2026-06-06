import type { Task } from "@/data/tasks";
import { PRIORITY_ORDER, TODAY, WEEK_END, type Tab } from "@/components/demo/tasks/constants";

export function sortTasks(list: Task[]): Task[] {
  return [...list].sort((a, b) => {
    const pDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (pDiff !== 0) return pDiff;
    return a.dueDate.localeCompare(b.dueDate);
  });
}

export function filterTasks(list: Task[], tab: Tab): Task[] {
  switch (tab) {
    case "Today":     return list.filter((t) => t.dueDate === TODAY);
    case "This Week": return list.filter((t) => t.dueDate >= TODAY && t.dueDate <= WEEK_END);
    case "Overdue":   return list.filter((t) => t.dueDate < TODAY);
    default:          return list;
  }
}