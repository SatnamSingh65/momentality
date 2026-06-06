import { DEMO_DATE_FORMATTED } from "@/lib/demo-date";
import AiSummary from "@/components/demo/recap/AiSummary";
import StatsRow from "@/components/demo/recap/StatsRow";
import TomorrowPreview from "@/components/demo/recap/TomorrowPreview";
import WeeklyChart from "@/components/demo/recap/WeeklyChart";

export default function RecapPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-momentality-navy">
          Evening Recap
        </h2>
        <p className="mt-0.5 text-sm text-slate-400">
          {DEMO_DATE_FORMATTED} · Here's how your day went
        </p>
      </div>

      <StatsRow />
      <WeeklyChart />
      <TomorrowPreview />
      <AiSummary />
    </div>
  );
}
