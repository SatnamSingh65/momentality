import React from "react";
import { Sparkles } from "lucide-react";
import { morningBrief } from "@/data/morning-brief";

export default function AiInsight() {
  return (
    <div className="flex gap-3 rounded-2xl border border-momentality-primary/10 bg-momentality-primary/5 px-4 py-4">
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-momentality-primary shadow-sm">
        <Sparkles className="h-4 w-4 text-white" />
      </div>
      <div>
        <p className="text-xs font-semibold text-momentality-primary">
          Elle's insight
        </p>
        <p className="mt-1 text-sm leading-relaxed text-momentality-primary/80">
          {morningBrief.aiInsight.text}
        </p>
      </div>
    </div>
  );
}
