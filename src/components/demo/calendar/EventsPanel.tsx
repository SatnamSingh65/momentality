import EventCard from "./EventCard";
import type { CalendarEvent } from "@/data/calendar-events";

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

export default function EventsPanel({
  selectedDay,
  month,
  events,
  mobile = false,
}: {
  selectedDay: number | null;
  month: number;
  events: CalendarEvent[];
  mobile?: boolean;
}) {
  const title = selectedDay
    ? `${MONTH_NAMES[month]} ${selectedDay}`
    : "Select a day";
  const subtitle =
    events.length > 0
      ? `${events.length} event${events.length !== 1 ? "s" : ""}`
      : "No events";

  const inner = (
    <>
      <div className="border-b border-slate-50 px-4 py-3">
        <p className="text-sm font-semibold text-momentality-navy">{title}</p>
        <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
      </div>
      <div
        className={`${mobile ? "" : "flex-1 overflow-y-auto"} p-3 space-y-2`}
      >
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="mb-2 text-3xl">📅</div>
            <p className="text-sm font-medium text-slate-500">
              {selectedDay ? "No events this day" : "Tap a day to see events"}
            </p>
            {selectedDay && (
              <p className="mt-1 text-xs text-slate-400">
                Enjoy the free time!
              </p>
            )}
          </div>
        ) : (
          events.map((event) => <EventCard key={event.id} event={event} />)
        )}
      </div>
    </>
  );

  if (mobile) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        {inner}
      </div>
    );
  }

  return (
    <div className="hidden lg:flex w-72 flex-shrink-0 flex-col rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      {inner}
    </div>
  );
}
