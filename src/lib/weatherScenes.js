// Canvas scenes for the home page. Each layer is a function that draws one frame:
// (ctx, seconds since start, seconds since last frame).

// Pale marks for green and dark backgrounds, deeper ones for white.
const PALE = {
  rain: "205, 232, 245",
  snow: "255, 255, 255",
  stars: "255, 240, 190",
  sunlight: "255, 222, 120",
  air: "255, 255, 255",
  cloud: "226, 240, 234",
  leaves: ["#a9c77d", "#cfdcae"],
};
const DEEP = {
  rain: "52, 116, 156",
  snow: "112, 160, 190",
  stars: "214, 160, 20",
  sunlight: "236, 172, 0",
  air: "70, 120, 100",
  cloud: "120, 156, 146",
  leaves: ["#7f9d4c", "#a5b870"],
};

const TAU = Math.PI * 2;
const random = (min, max) => min + Math.random() * (max - min);
const many = (count, make) => Array.from({ length: Math.round(count) }, make);

/** Keeps a value inside [-margin, size + margin] by wrapping it around. */
function wrap(value, size, margin) {
  const span = size + margin * 2;
  return ((((value + margin) % span) + span) % span) - margin;
}

function rain({ width, height, wind, colors }, density = 1) {
  const slant = Math.max(-0.45, Math.min(0.45, wind / 60));
  const drops = many(Math.min(260, (width * height) / 5000) * density, () => ({
    x: random(0, width),
    y: random(0, height),
    speed: random(620, 980),
    length: random(12, 24),
    alpha: random(0.18, 0.45),
  }));

  return (ctx, _, dt) => {
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    for (const drop of drops) {
      drop.y = wrap(drop.y + drop.speed * dt, height, 30);
      drop.x = wrap(drop.x + drop.speed * slant * dt, width, 30);
      ctx.strokeStyle = `rgba(${colors.rain}, ${drop.alpha})`;
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - drop.length * slant, drop.y - drop.length);
      ctx.stroke();
    }
  };
}

/** Soft dots that fall and sway: snowflakes, stars or specks of sunlight. */
function falling({ width, height, wind }, { color, area, size, speed, twinkle }) {
  const dots = many(Math.min(240, (width * height) / area), () => {
    const scale = Math.random();
    return {
      x: random(0, width),
      y: random(0, height),
      size: size[0] + (size[1] - size[0]) * scale,
      speed: speed[0] + (speed[1] - speed[0]) * scale,
      sway: random(8, 24),
      phase: random(0, TAU),
      alpha: random(0.4, 0.8),
    };
  });

  return (ctx, time, dt) => {
    for (const dot of dots) {
      dot.y = wrap(dot.y + dot.speed * dt, height, 10);
      dot.x = wrap(dot.x + wind * 1.2 * dt, width, 28);
      const shine = twinkle ? 0.65 + 0.35 * Math.sin(time * 2 + dot.phase) : 1;
      ctx.fillStyle = `rgba(${color}, ${dot.alpha * shine})`;
      ctx.beginPath();
      ctx.arc(
        dot.x + Math.sin(time * 0.9 + dot.phase) * dot.sway,
        dot.y,
        dot.size,
        0,
        TAU,
      );
      ctx.fill();
    }
  };
}

const snow = (stage) =>
  falling(stage, {
    color: stage.colors.snow,
    area: 4500,
    size: [1.2, 4],
    speed: [55, 135],
  });

const fallingStars = (stage) =>
  falling(stage, {
    color: stage.colors.stars,
    area: 8000,
    size: [0.8, 2.2],
    speed: [28, 75],
    twinkle: true,
  });

const sunlight = (stage) =>
  falling(stage, {
    color: stage.colors.sunlight,
    area: 14000,
    size: [1, 2.6],
    speed: [22, 60],
    twinkle: true,
  });

/** Streaks of air carrying a few olive leaves. */
function gusts({ width, height, wind, colors }) {
  const direction = wind < 0 ? -1 : 1;
  const streaks = many(Math.max(8, width / 80), () => ({
    x: random(0, width),
    y: random(0, height),
    length: random(120, 300),
    speed: random(260, 520),
    bend: random(5, 14),
    phase: random(0, TAU),
    alpha: random(0.12, 0.34),
  }));
  const leaves = many(Math.max(8, width / 75), () => ({
    x: random(0, width),
    y: random(0, height),
    size: random(6, 10),
    speed: random(130, 260),
    spin: random(1.5, 4),
    phase: random(0, TAU),
    color: colors.leaves[Math.random() < 0.5 ? 0 : 1],
  }));

  return (ctx, time, dt) => {
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    for (const streak of streaks) {
      const { length, bend, phase, alpha } = streak;
      streak.x = wrap(streak.x + direction * streak.speed * dt, width, length);
      const tail = streak.x - direction * length;
      const fade = ctx.createLinearGradient(tail, 0, streak.x, 0);
      fade.addColorStop(0, `rgba(${colors.air}, 0)`);
      fade.addColorStop(1, `rgba(${colors.air}, ${alpha})`);
      ctx.strokeStyle = fade;
      ctx.beginPath();
      for (let step = 0; step <= 16; step++) {
        const along = step / 16;
        const x = tail + direction * length * along;
        const y = streak.y + Math.sin(along * 5 + time * 1.5 + phase) * bend;
        if (step === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 0.7;
    for (const leaf of leaves) {
      leaf.x = wrap(leaf.x + direction * leaf.speed * dt, width, 20);
      leaf.y = wrap(leaf.y + 14 * dt, height, 20);
      ctx.save();
      ctx.translate(leaf.x, leaf.y + Math.sin(time * 2 + leaf.phase) * 16);
      ctx.rotate(direction * time * leaf.spin + leaf.phase);
      ctx.fillStyle = leaf.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, leaf.size, leaf.size * 0.3, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };
}

/**
 * Clouds are painted on their own canvas and added at a fixed strength, so
 * overlapping ones never get bright enough to hide the text in front.
 */
function clouds({ width, height, wind, colors }, count, strength) {
  const sky = document.createElement("canvas");
  sky.width = Math.ceil(width / 2);
  sky.height = Math.ceil(height / 2);
  const paint = sky.getContext("2d");
  paint.scale(0.5, 0.5);
  const speed = Math.sign(wind || 1) * (24 + Math.min(40, Math.abs(wind)));
  const items = many(count, (_, i) => {
    const size = random(0.7, 1.2) * Math.min(170, width / 4);
    return {
      x: ((i + random(0.1, 0.9)) * width) / count,
      y: random(0, height * 0.6),
      size,
      speed: speed * random(0.7, 1.3),
      puffs: many(6, (__, n) => ({
        x: (n - 2.5) * size * 0.42,
        y: random(-0.18, 0.18) * size,
        r: random(0.45, 0.75) * size,
      })),
    };
  });

  return (ctx, _, dt) => {
    paint.clearRect(0, 0, width, height);
    for (const cloud of items) {
      cloud.x = wrap(cloud.x + cloud.speed * dt, width, cloud.size * 2);
      for (const puff of cloud.puffs) {
        const x = cloud.x + puff.x;
        const y = cloud.y + puff.y;
        const glow = paint.createRadialGradient(x, y, 0, x, y, puff.r);
        glow.addColorStop(0, `rgba(${colors.cloud}, 0.75)`);
        glow.addColorStop(1, `rgba(${colors.cloud}, 0)`);
        paint.fillStyle = glow;
        paint.fillRect(x - puff.r, y - puff.r, puff.r * 2, puff.r * 2);
      }
    }
    ctx.globalAlpha = strength;
    ctx.drawImage(sky, 0, 0, width, height);
    ctx.globalAlpha = 1;
  };
}

function sun({ width, height, corner }) {
  const radius = width < 640 ? 30 : 52;
  const reach = Math.min(Math.max(width * 0.6, height), width);

  return (ctx, time) => {
    const breathe = 1 + Math.sin(time * 0.6) * 0.05;
    ctx.save();
    ctx.translate(corner, 0);

    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, reach * breathe);
    glow.addColorStop(0, "rgba(255, 212, 71, 0.42)");
    glow.addColorStop(0.25, "rgba(255, 212, 71, 0.13)");
    glow.addColorStop(1, "rgba(255, 212, 71, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(-width, 0, width * 2, height);

    const ray = ctx.createRadialGradient(0, 0, radius, 0, 0, reach);
    ray.addColorStop(0, "rgba(255, 226, 130, 0.2)");
    ray.addColorStop(1, "rgba(255, 226, 130, 0)");
    ctx.fillStyle = ray;
    ctx.rotate(time * 0.12);
    for (let i = 0; i < 14; i++) {
      ctx.rotate(TAU / 14);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(reach, -reach * 0.07);
      ctx.lineTo(reach, reach * 0.07);
      ctx.fill();
    }

    ctx.fillStyle = "#ffd447";
    ctx.beginPath();
    ctx.arc(0, 0, radius * breathe, 0, TAU);
    ctx.fill();
    ctx.restore();
  };
}

function moon({ width, corner }) {
  const radius = width < 640 ? 15 : 24;
  const inward = corner > width / 2 ? -1 : 1;

  return (ctx) => {
    // Crescent: a disc's outer edge closed by a shallower inner curve.
    ctx.save();
    ctx.translate(corner + inward * radius * 2.4, radius * 1.7);
    ctx.rotate(-0.5);
    ctx.fillStyle = "#ffe9a3";
    ctx.beginPath();
    ctx.arc(0, 0, radius, Math.PI / 2, -Math.PI / 2);
    ctx.ellipse(0, 0, radius * 0.45, radius, 0, -Math.PI / 2, Math.PI / 2, true);
    ctx.fill();
    ctx.restore();
  };
}

/**
 * Builds the layers for the weather. `corner` is the x of the sun or moon and
 * is left out where neither belongs. `light` is for white backgrounds.
 */
export function createScene({ condition, isDay }, { light, ...size }) {
  const stage = { ...size, colors: light ? DEEP : PALE };
  const orb = stage.corner === undefined ? [] : [isDay ? sun : moon];
  const sky = () => [
    ...orb.map((draw) => draw(stage)),
    isDay ? sunlight(stage) : fallingStars(stage),
  ];
  const layers = {
    clear: () => sky(),
    partlyCloudy: () => [...sky(), clouds(stage, 3, 0.07)],
    cloudy: () => [clouds(stage, 7, 0.14)],
    fog: () => [clouds(stage, 12, 0.14)],
    rain: () => [clouds(stage, 4, 0.1), rain(stage)],
    storm: () => [clouds(stage, 6, 0.12), rain(stage, 1.7)],
    snow: () => [snow(stage)],
    wind: () => [gusts(stage)],
  };
  return layers[condition]?.() ?? [];
}
