"use client";
import { Sparkles } from "lucide-react";

export default function TypingIndicator({ visible }: { visible: boolean }) {
  return (
    <div
      className={`flex items-end gap-2 px-4 py-1 transition-all duration-300
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-momentality-primary shadow-sm">
        <Sparkles className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm border border-slate-100">
        <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0ms]" />
        <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:150ms]" />
        <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:300ms]" />
      </div>
      <span className="mb-1 text-[11px] text-slate-400">Elle is typing…</span>
    </div>
  );
}
