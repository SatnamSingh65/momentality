import { Calendar, Phone } from "lucide-react";
import type { Caregiver } from "@/types";
import StatusBadge from "./StatusBadge";
import NOTE_ICONS from "./noteIcons";

export default function CaregiverCard({ caregiver }: { caregiver: Caregiver }) {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-start gap-4 border-b border-slate-50 p-5">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold ${caregiver.avatarBg}`}
        >
          {caregiver.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-semibold text-momentality-navy">
              {caregiver.name}
            </h3>
            <StatusBadge status={caregiver.status} />
          </div>
          <p className="mt-0.5 text-xs text-slate-400 font-medium">
            {caregiver.role}
          </p>
        </div>
      </div>

      {/* Schedule */}
      <div className="flex items-start gap-3 border-b border-slate-50 px-5 py-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50">
          <Calendar className="h-4 w-4 text-momentality-primary" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
            Schedule
          </p>
          <p className="text-sm font-medium text-momentality-navy">
            {caregiver.schedule}
          </p>
        </div>
      </div>

      {/* Care notes */}
      <div className="border-b border-slate-50 px-5 py-4 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Care notes
        </p>
        <ul className="flex flex-col gap-2.5">
          {caregiver.notes.map(
            (note: { icon: string; text: string }, i: number) => (
              <li key={i} className="flex items-start gap-2.5">
                {NOTE_ICONS[note.icon] ?? (
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                )}
                <span className="text-sm leading-relaxed text-slate-600">
                  {note.text}
                </span>
              </li>
            ),
          )}
        </ul>
      </div>

      {/* Emergency contact */}
      <div className="flex items-start gap-3 px-5 py-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50">
          <Phone className="h-4 w-4 text-red-500" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
            Emergency contact
          </p>
          <p className="text-sm font-medium text-momentality-navy">
            {caregiver.emergencyContact.name}
          </p>
          <p className="text-xs text-slate-400">
            {caregiver.emergencyContact.relation} ·{" "}
            {caregiver.emergencyContact.phone}
          </p>
        </div>
      </div>
    </div>
  );
}
