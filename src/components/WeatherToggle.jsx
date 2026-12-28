import { Pause, Play } from "lucide-react";
import { useTranslation } from "@/context/LocaleContext";

/** Lets visitors stop and restart the weather animation. */
export function WeatherToggle({ playing, onToggle }) {
  const t = useTranslation();
  const Icon = playing ? Pause : Play;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? t.weather.pause : t.weather.play}
      className="absolute bottom-1 end-2 flex h-11 w-11 items-center justify-center rounded-md text-[#d3e8de] hover:text-white"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
