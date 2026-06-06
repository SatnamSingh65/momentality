import { Sparkles } from "lucide-react";

export default function ChatHeader() {
  return (
    <div className="flex shrink-0 items-center gap-3 border-b border-slate-100 bg-white px-5 py-3.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-momentality-primary shadow-md">
        <Sparkles className="h-5 w-5 text-white" />
      </div>
      <div>
        <p className="text-sm font-semibold text-momentality-navy">Elle</p>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          <p className="text-xs text-slate-400">AI Family Assistant · Demo</p>
        </div>
      </div>
    </div>
  );
}
