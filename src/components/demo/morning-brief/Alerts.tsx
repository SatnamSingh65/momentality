import React from "react";
import { Info, AlertTriangle } from "lucide-react";
import { morningBrief } from "@/data/morning-brief";

function formatAlertText(text: string) {
  const boldWords = ["tomorrow", "2pm", "today", "tonight", "this week"];
  const parts = text.split(new RegExp(`(${boldWords.join("|")})`, "gi"));
  return parts.map((part, i) =>
    boldWords.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
      <strong key={i} className="font-semibold text-slate-800">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function Alerts() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-50">
        <h2 className="text-sm font-semibold text-momentality-navy">Alerts</h2>
      </div>
      <div className="divide-y divide-slate-50">
        {morningBrief.alerts.map((alert) => {
          const isWarning = alert.type === "warning";
          return (
            <div key={alert.id} className="flex items-start gap-3 px-4 py-3.5">
              <div
                className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full
                  ${isWarning ? "bg-orange-50" : "bg-momentality-primary/5"}`}
              >
                {isWarning ? (
                  <AlertTriangle className="h-3.5 w-3.5 text-orange-400" />
                ) : (
                  <Info className="h-3.5 w-3.5 text-momentality-primary" />
                )}
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                {formatAlertText(alert.text)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
