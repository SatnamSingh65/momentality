import React from "react";
import { AlertTriangle } from "lucide-react";
import { morningBrief } from "@/data/morning-brief";

export default function ConflictAlert() {
  const { conflictAlert } = morningBrief;
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-4">
      <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-red-700">{conflictAlert.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-red-600">
          {conflictAlert.description}
          <br />
          <span className="font-semibold">{conflictAlert.suggestion}</span>
        </p>
      </div>
      <button className="flex-shrink-0 text-xs font-semibold text-momentality-secondary hover:underline cursor-pointer">
        Resolve
      </button>
    </div>
  );
}
