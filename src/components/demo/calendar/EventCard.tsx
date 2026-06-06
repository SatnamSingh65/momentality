import { AlertTriangle, MapPin } from "lucide-react";
import { familyMembers } from "@/data/family";
import type { CalendarEvent } from "@/data/calendar-events";

const categoryLabel: Record<string, string> = {
  work: "Work",
  school: "School",
  health: "Health",
  sport: "Sport",
  family: "Family",
  caregiver: "Caregiver",
};
const categoryColor: Record<string, string> = {
  work: "bg-blue-50 text-blue-700",
  school: "bg-yellow-50 text-yellow-700",
  health: "bg-green-50 text-green-700",
  sport: "bg-pink-50 text-pink-700",
  family: "bg-purple-50 text-purple-700",
  caregiver: "bg-orange-50 text-orange-700",
};

export default function EventCard({ event }: { event: CalendarEvent }) {
  const member = familyMembers.find((m) => m.id === event.memberId);
  return (
    <div
      className={`rounded-xl border p-3 transition-all ${event.conflict ? "border-red-200 bg-red-50" : "border-slate-100 bg-white"}`}
    >
      <div className="flex items-start gap-2.5">
        <div
          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
          style={{ backgroundColor: member?.hexColor }}
        >
          {member?.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <p
              className={`text-sm font-semibold truncate ${event.conflict ? "text-red-700" : "text-momentality-navy"}`}
            >
              {event.title}
            </p>
            {event.conflict && (
              <span className="flex items-center gap-0.5 rounded-full bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-600">
                <AlertTriangle className="h-2.5 w-2.5" /> Conflict
              </span>
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span className="text-xs text-slate-400 font-medium">
              {event.startTime} – {event.endTime}
            </span>
            {event.location && (
              <span className="flex items-center gap-0.5 text-xs text-slate-400">
                <MapPin className="h-2.5 w-2.5" />
                {event.location}
              </span>
            )}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{
                backgroundColor: member?.hexColor + "20",
                color: member?.hexColor,
              }}
            >
              {member?.firstName}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${categoryColor[event.category]}`}
            >
              {categoryLabel[event.category]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
