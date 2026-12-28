// Current weather in Jenin, West Bank, from Open-Meteo (free, no key).
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=32.46&longitude=35.3" +
  "&current=weather_code,wind_speed_10m,wind_direction_10m,is_day";
const CACHE_KEY = "weather";
const WINDY_KMH = 30;

export const MAX_AGE_MS = 15 * 60 * 1000;

const SNOW = [71, 73, 75, 77, 85, 86];

/** Turns a WMO weather code into one of the conditions the site can draw. */
export function conditionFor(code, windSpeed) {
  if (SNOW.includes(code)) return "snow";
  if (code >= 95) return "storm";
  if (code >= 51) return "rain";
  if (windSpeed >= WINDY_KMH) return "wind";
  if (code >= 45) return "fog";
  if (code === 3) return "cloudy";
  if (code === 2) return "partlyCloudy";
  return "clear";
}

/** Eastward part of the wind in km/h. Directions say where wind comes from. */
function eastward(speed, direction) {
  return -Math.sin((direction * Math.PI) / 180) * speed;
}

function readCache() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    return Date.now() - saved.at < MAX_AGE_MS ? saved.weather : null;
  } catch {
    return null;
  }
}

function writeCache(weather) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ at: Date.now(), weather }),
    );
  } catch {
    // Storage can be blocked. The weather is simply fetched again next time.
  }
}

/** In development, ?weather=snow (or snow-night) shows that condition. */
function previewWeather() {
  if (!import.meta.env.DEV) return null;
  const name = new URLSearchParams(window.location.search).get("weather");
  if (!name) return null;
  const [condition, night] = name.split("-");
  return { condition, isDay: !night, wind: 18 };
}

export async function getWeather() {
  const known = previewWeather() || readCache();
  if (known) return known;

  const response = await fetch(URL, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Weather request: ${response.status}`);
  const { current } = await response.json();

  const weather = {
    condition: conditionFor(current.weather_code, current.wind_speed_10m),
    isDay: current.is_day === 1,
    wind: eastward(current.wind_speed_10m, current.wind_direction_10m),
  };
  writeCache(weather);
  return weather;
}
