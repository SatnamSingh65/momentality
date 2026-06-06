import type { ReactNode } from "react";
import DemoBanner from "@/components/demo/morning-brief/DemoBanner";
import Sidebar from "@/components/demo/dashboard/Sidebar";
import TopBar from "@/components/demo/dashboard/TopBar";
import MobileTabBar from "@/components/demo/dashboard/MobileTabBar";

export const metadata = {
  title: "Momentality — Demo",
  description:
    "Interactive demo of Momentality — AI-powered family command centre.",
};

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="demo-layout flex flex-col overflow-hidden bg-momentality-bg"
      style={{ height: "100dvh" }}
    >
      <DemoBanner />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <div className="flex flex-1 flex-col overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 pb-24 md:px-6 md:py-8 md:pb-8">
            {children}
          </main>
        </div>
      </div>

      <MobileTabBar />
    </div>
  );
}
