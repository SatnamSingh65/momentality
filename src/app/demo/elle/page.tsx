"use client";

import { useEffect, useRef, useState } from "react";
import { elleConversation, type Message } from "@/data/elle";
import { getCannedReply } from "@/data/elle-canned-replies";
import { DEMO_DATE_LONG } from "@/lib/demo-date";
import ChatHeader from "@/components/demo/elle/ChatHeader";
import ChatInput from "@/components/demo/elle/ChatInput";
import MessageBubble from "@/components/demo/elle/MessageBubble";
import TypingIndicator from "@/components/demo/elle/TypingIndicator";

export default function EllePage() {
  const [messages, setMessages] = useState<Message[]>(elleConversation);
  const [showTyping, setShowTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showTyping]);

  function handleSend(text: string) {
    const now = new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });

    // Add user message
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "sarah",
      text,
      time: now,
    };
    setMessages((prev) => [...prev, userMsg]);

    // Show typing indicator then reply
    setShowTyping(true);
    setTimeout(() => {
      setShowTyping(false);
      const elleMsg: Message = {
        id: `e-${Date.now()}`,
        sender: "elle",
        text: getCannedReply(text),
        time: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, elleMsg]);
    }, 1200);
  }

  return (
    <div className="flex h-full flex-col bg-momentality-bg">
      <style>{`
        @keyframes msgFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <ChatHeader />

      <div className="flex-1 overflow-y-auto py-4 md:py-0 space-y-1">
        {/* Date divider */}
        <div className="flex items-center gap-3 px-6 py-2">
          <div className="h-px flex-1 bg-momentality-bg" />
          <span className="text-[11px] font-medium text-momentality-navy/60">
            {DEMO_DATE_LONG}
          </span>
          <div className="h-px flex-1 bg-momentality-bg" />
        </div>

        {messages.map((msg, i) => (
          <MessageBubble key={msg.id} msg={msg} index={i} />
        ))}

        <TypingIndicator visible={showTyping} />

        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}
