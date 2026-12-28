import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { useTranslation } from "@/context/LocaleContext";

const checks = [
  { key: "cypress", path: "/experience" },
  { key: "bamboo", path: "/experience" },
  { key: "api", path: "/experience" },
  { key: "fullstack", path: "/experience" },
  { key: "degree", path: "/about" },
  { key: "istqb", path: "/certifications" },
];

const STEP_MS = 260;

function CheckMark({ passed }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10"
        strokeWidth="2"
        className={passed ? "fill-pass stroke-pass" : "fill-none stroke-field"}
      />
      {passed && (
        <motion.path
          d="m7.5 12.5 3 3 6-7"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-page"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </svg>
  );
}

/** The résumé as a test run: each claim passes, and links to its evidence. */
export function ResumeRun() {
  const t = useTranslation();
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const done = reducedMotion ? checks.length : count;

  useEffect(() => {
    if (count >= checks.length) return;
    const timer = setTimeout(() => setCount(count + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <section
      aria-label={t.run.title}
      className="overflow-hidden rounded-lg bg-page text-ink"
    >
      <div className="flex min-h-16 items-center justify-between gap-4 bg-surface px-5 py-2">
        <div>
          <h2 className="font-semibold">{t.run.title}</h2>
          <p className="text-sm text-muted tabular-nums">
            {t.run.passed
              .replace("{done}", done)
              .replace("{total}", checks.length)}
          </p>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setCount(0)}
            className="-me-3 flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-page"
          >
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            {t.run.run}
          </button>
        )}
      </div>
      <ul>
        {checks.map(({ key, path }, i) => {
          const [claim, evidence] = t.run.checks[key];
          return (
            <li key={key} className="border-b border-line">
              <Link
                to={path}
                className="flex gap-3.5 px-5 py-3 -outline-offset-2 transition-colors hover:bg-surface"
              >
                <CheckMark passed={i < done} />
                <span>
                  <span className="block font-medium leading-snug">
                    {claim}
                  </span>
                  <span className="block text-sm text-muted">{evidence}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="px-5 py-3 text-sm text-muted">{t.run.hint}</p>
    </section>
  );
}
