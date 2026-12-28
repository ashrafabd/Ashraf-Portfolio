import { useEffect, useRef } from "react";
import { createScene } from "@/lib/weatherScenes";
import { cn } from "@/lib/utils";

/**
 * Decorative canvas showing the current weather. `orb` is the side the sun or
 * moon sits on, if any, and `light` suits white backgrounds.
 */
export function WeatherSky({ weather, playing, orb, light, className }) {
  const canvasRef = useRef(null);
  const playingRef = useRef(playing);
  const wakeRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let layers = [];
    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;
    let last = 0;
    let time = 0;

    const draw = (dt) => {
      time += dt;
      ctx.clearRect(0, 0, width, height);
      for (const layer of layers) layer(ctx, time, dt);
    };

    const tick = (now) => {
      frame = 0;
      draw(last ? Math.min((now - last) / 1000, 0.25) : 0);
      last = now;
      wake();
    };

    function wake() {
      if (!playingRef.current || !visible) last = 0;
      else if (!frame) frame = requestAnimationFrame(tick);
    }

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      if (box.width === width && box.height === height) return;
      ({ width, height } = box);
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      layers = createScene(weather, {
        width,
        height,
        wind: weather.wind,
        corner: { left: 0, right: width }[orb],
        light,
      });
      draw(0);
    };

    const resizer = new ResizeObserver(resize);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    resizer.observe(canvas);
    watcher.observe(canvas);
    wakeRef.current = wake;

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, [weather, orb, light]);

  useEffect(() => {
    playingRef.current = playing;
    wakeRef.current?.();
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none w-full", className)}
    />
  );
}
