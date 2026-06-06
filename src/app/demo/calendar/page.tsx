"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { calendarEvents } from "@/data/calendar-events";
import { familyMembers } from "@/data/family";
import FilterBar from "@/components/demo/calendar/FilterBar";
import CalendarGrid from "@/components/demo/calendar/CalendarGrid";
import EventsPanel from "@/components/demo/calendar/EventsPanel";
import { DEMO_DATE } from "@/lib/demo-date";
import { padDate, toDateStr } from "@/lib/utils";

const MONTH = 5; // June (0-indexed)
const YEAR = 2026;
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function CalendarPage() {
  const [dYear, dMonth, dDay] = DEMO_DATE.split("-").map(Number);
  const isCurrentMonth = dMonth - 1 === MONTH && dYear === YEAR;
  const todayDay = isCurrentMonth ? dDay : -1;

  const [selectedDay, setSelectedDay] = useState<number | null>(
    isCurrentMonth ? todayDay : 1,
  );
  const [visibleMembers, setVisibleMembers] = useState<string[]>(
    familyMembers.map((m) => m.id),
  );

  function toggleMember(id: string) {
    setVisibleMembers((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id],
    );
  }

  const selectedDateStr = selectedDay
    ? toDateStr(YEAR, MONTH, selectedDay)
    : null;
  const selectedEvents = selectedDateStr
    ? calendarEvents
        .filter(
          (e) =>
            e.date === selectedDateStr && visibleMembers.includes(e.memberId),
        )
        .sort((a, b) => a.startTime.localeCompare(b.startTime))
    : [];

  const totalThisMonth = calendarEvents.filter(
    (e) =>
      e.date.startsWith(`${YEAR}-${padDate(MONTH + 1)}`) &&
      visibleMembers.includes(e.memberId),
  ).length;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-momentality-navy">
            {MONTH_NAMES[MONTH]} {YEAR}
          </h2>
          <p className="mt-0.5 text-sm text-momentality-navy/60">
            {totalThisMonth} event{totalThisMonth !== 1 ? "s" : ""} this month
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-momentality-bg bg-white text-momentality-navy/60 hover:bg-momentality-bg transition-colors cursor-pointer">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-momentality-bg bg-white text-momentality-navy/60 hover:bg-momentality-bg transition-colors cursor-pointer">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filter toggles */}
      <div className="rounded-2xl border border-momentality-bg bg-white px-4 py-3 shadow-sm">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-momentality-navy/60">
          Show events for
        </p>
        <FilterBar active={visibleMembers} toggle={toggleMember} />
      </div>

      {/* Grid + side panel */}
      <div className="flex gap-4 items-start">
        <CalendarGrid
          year={YEAR}
          month={MONTH}
          todayDay={todayDay}
          selectedDay={selectedDay}
          visibleMembers={visibleMembers}
          onSelectDay={(day) =>
            setSelectedDay((prev) => (prev === day ? null : day))
          }
        />
        <EventsPanel
          selectedDay={selectedDay}
          month={MONTH}
          events={selectedEvents}
        />
      </div>

      {/* Mobile panel */}
      {selectedDay && (
        <div className="lg:hidden">
          <EventsPanel
            selectedDay={selectedDay}
            month={MONTH}
            events={selectedEvents}
            mobile
          />
        </div>
      )}
    </div>
  );
}
