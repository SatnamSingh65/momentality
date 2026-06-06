"use client";
import { Sparkles } from "lucide-react";

export default function Toast({ visible }: { visible: boolean }) {
  return (
    <div
      className={`pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 transition-all duration-300
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
    >
      <div className="flex items-center gap-2 rounded-xl bg-momentality-navy px-4 py-2.5 shadow-lg">
        <Sparkles className="h-3.5 w-3.5 text-momentality-secondary" />
        <span className="text-xs font-medium text-white">
          Demo mode — Elle is not connected
        </span>
      </div>
    </div>
  );
}
