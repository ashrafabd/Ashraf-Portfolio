import { useEffect, useState } from "react";
import { getWeather, MAX_AGE_MS } from "@/lib/weather";

/** Current weather, or null while loading and whenever it is unavailable. */
export function useWeather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let active = true;
    const load = () =>
      getWeather()
        .catch(() => null)
        .then((result) => active && setWeather(result));

    load();
    const timer = setInterval(load, MAX_AGE_MS);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return weather;
}
