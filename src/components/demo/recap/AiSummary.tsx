import { Sparkles } from "lucide-react";
import { eveningRecap } from "@/data/evening-recap";

export default function AiSummary() {
  return (
    <div className="flex gap-4 rounded-2xl border-2 border-teal-100 bg-teal-50/60 p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-momentality-primary shadow-md">
        <Sparkles className="h-5 w-5 text-white" />
      </div>
      <div>
        <p className="text-xs font-semibold text-teal-700 mb-1">
          Elle's daily summary
        </p>
        <p className="text-sm leading-relaxed text-teal-900">
          {eveningRecap.aiSummary}
        </p>
      </div>
    </div>
  );
}
