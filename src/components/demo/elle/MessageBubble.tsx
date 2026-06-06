"use client";
import { Sparkles } from "lucide-react";
import { loggedInUser } from "@/data/family";
import type { Message } from "@/data/elle";

const STAGGER_MS = 0; // Set to e.g. 180 to re-enable staggered animation

export default function MessageBubble({
  msg,
  index,
}: {
  msg: Message;
  index: number;
}) {
  const isElle = msg.sender === "elle";

  return (
    <div
      className={`flex px-4 py-0.5 opacity-0 ${isElle ? "justify-start" : "justify-end"}`}
      style={{
        animation: "msgFadeIn 0.2s ease forwards",
        animationDelay: `${index * STAGGER_MS}ms`,
      }}
    >
      <div
        className={`flex max-w-[78%] items-end gap-2 ${isElle ? "" : "flex-row-reverse"}`}
      >
        {/* Avatar */}
        {isElle ? (
          <div className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-momentality-primary shadow-sm">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
        ) : (
          <div
            className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-sm"
            style={{ backgroundColor: "#3B82F6" }}
          >
            {loggedInUser.initials}
          </div>
        )}

        {/* Bubble */}
        <div
          className={`rounded-2xl px-4 py-2.5 shadow-sm
            ${
              isElle
                ? "rounded-bl-sm bg-white border border-slate-100 text-momentality-navy"
                : "rounded-br-sm bg-momentality-primary text-white"
            }`}
        >
          {msg.text.split("\n").map((line, i) => (
            <p
              key={i}
              className={`text-sm leading-relaxed ${i > 0 ? "mt-0.5" : ""}`}
            >
              {line}
            </p>
          ))}
          <p
            className={`mt-1 text-right text-[10px] ${isElle ? "text-slate-400" : "text-white/60"}`}
          >
            {msg.time}
          </p>
        </div>
      </div>
    </div>
  );
}
