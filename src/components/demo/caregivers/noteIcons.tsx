import {
  AlertTriangle,
  Backpack,
  Moon,
  TvMinimalPlay,
  Car,
  Clock,
  ShieldCheck,
} from "lucide-react";

const NOTE_ICONS: Record<string, React.ReactNode> = {
  alert: (
    <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
  ),
  backpack: <Backpack className="h-3.5 w-3.5 text-blue-500  shrink-0 mt-0.5" />,
  moon: <Moon className="h-3.5 w-3.5 text-indigo-40 shrink-0 mt-0.5" />,
  "tv-off": (
    <TvMinimalPlay className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
  ),
  car: <Car className="h-3.5 w-3.5 text-teal-500  shrink-0 mt-0.5" />,
  clock: <Clock className="h-3.5 w-3.5 text-orange-40 shrink-0 mt-0.5" />,
  heart: <ShieldCheck className="h-3.5 w-3.5 text-pink-400  shrink-0 mt-0.5" />,
};

export default NOTE_ICONS;
