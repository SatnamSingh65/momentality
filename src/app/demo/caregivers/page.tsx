"use client";

import { UserPlus } from "lucide-react";
import { caregivers } from "@/data/caregivers";
import CaregiverCard from "@/components/demo/caregivers/CaregiverCard";

export default function CaregiversPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-momentality-navy">
            Caregivers
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            {caregivers.length} caregiver{caregivers.length !== 1 ? "s" : ""}{" "}
            connected
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-momentality-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors cursor-pointer">
          <UserPlus className="h-4 w-4" />
          Add Caregiver
        </button>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {caregivers.map((c) => (
          <CaregiverCard key={c.id} caregiver={c} />
        ))}
      </div>
    </div>
  );
}
