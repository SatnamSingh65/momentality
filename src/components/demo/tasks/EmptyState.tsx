import type { Tab } from "./constants";

const MESSAGES: Record<Tab, { emoji: string; text: string }> = {
  All: { emoji: "✅", text: "No tasks yet" },
  Today: { emoji: "🎉", text: "Nothing due today!" },
  "This Week": { emoji: "🌟", text: "You're all caught up this week" },
  Overdue: { emoji: "🙌", text: "No overdue tasks — great job!" },
};

export default function EmptyState({ tab }: { tab: Tab }) {
  const { emoji, text } = MESSAGES[tab];
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <span className="text-4xl mb-3">{emoji}</span>
      <p className="text-sm font-medium text-slate-500">{text}</p>
    </div>
  );
}
