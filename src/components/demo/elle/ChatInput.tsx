"use client";
import { Send, Mic } from "lucide-react";
import { useState } from "react";

export default function ChatInput({
  onSend,
}: {
  onSend: (text: string) => void;
}) {
  const [value, setValue] = useState("");

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue("");
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSend();
  }

  return (
    <div className="flex-shrink-0 border-t border-slate-100 bg-white px-4 py-3">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask Elle anything…"
          className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
        />
        <button
          onClick={handleSend}
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-momentality-primary text-white hover:bg-teal-700 transition-colors cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
        <button className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 hover:bg-slate-50 transition-colors cursor-pointer">
          <Mic className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-1.5 text-center text-[10px] text-slate-400">
        Demo mode — Elle is not connected
      </p>
    </div>
  );
}
