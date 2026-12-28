import { useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { usePageSEO } from "@/hooks/usePageSEO";
import { useWeather } from "@/hooks/useWeather";
import { useLocale } from "@/context/LocaleContext";
import { useTheme } from "@/context/ThemeContext";
import {
  siteConfig,
  stats,
  featuredSkills,
  projects,
  achievements,
  testimonials,
} from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { CheckList } from "@/components/ui/Status";
import { ResumeRun } from "@/components/ResumeRun";
import { WeatherSky } from "@/components/WeatherSky";
import { WeatherToggle } from "@/components/WeatherToggle";

function ResumeButton({ label }) {
  if (!siteConfig.resumeUrl) return null;
  return (
    <Button href={siteConfig.resumeUrl} download variant="outlineOnBrand">
      <Download className="h-5 w-5" aria-hidden="true" />
      {label}
    </Button>
  );
}

export default function Home() {
  usePageSEO();
  const { t, locale } = useLocale();
  const { theme } = useTheme();
  const weather = useWeather();
  const [playing, setPlaying] = useState(!useReducedMotion());
  const statLabels = [
    t.home.yearsOfExperience,
    t.home.projectsCompleted,
    t.home.certifications,
    t.home.awards,
  ];

  return (
    <>
      <section className="on-brand relative overflow-hidden bg-brand text-white">
        {weather && (
          <WeatherSky
            weather={weather}
            playing={playing}
            orb={locale === "ar" ? "left" : "right"}
            className="absolute inset-0 h-full"
          />
        )}
        <div className="container-wide relative grid items-center gap-12 py-14 lg:grid-cols-[7fr_5fr] lg:py-20">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.12] sm:text-5xl lg:text-6xl">
              {t.site.name}
            </h1>
            <p className="mt-5 font-display text-xl sm:text-2xl">
              {t.site.title}
            </p>
            <p className="mt-5 max-w-xl text-lg text-[#d3e8de]">
              {t.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="signal">
                {t.hero.getInTouch}
              </Button>
              <ResumeButton label={t.hero.downloadResume} />
            </div>
            <p className="mt-5 text-[#d3e8de]">{t.hero.available}</p>
          </div>
          <ResumeRun />
        </div>
        {weather && (
          <WeatherToggle
            playing={playing}
            onToggle={() => setPlaying(!playing)}
          />
        )}
      </section>

      <div className="relative">
        {weather && (
          <div className="pointer-events-none absolute inset-0">
            {/* Stays in view while these sections scroll past. */}
            <WeatherSky
              weather={weather}
              playing={playing}
              light={theme === "light"}
              className="sticky top-0 h-screen"
            />
          </div>
        )}
        <div className="border-b border-line">
          <dl className="container-wide relative grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-muted">{statLabels[i]}</dt>
                <dd className="font-display text-2xl font-semibold">
                  <bdi dir="ltr">{stat.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Section
          title={t.home.featuredSkills}
          description={t.home.featuredSkillsDescription}
        >
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-2xl font-medium leading-snug sm:text-3xl">
            {featuredSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <Link to="/skills" className="inline-link mt-8 inline-block">
            {t.home.allSkills}
          </Link>
        </Section>

        <Section
          shaded
          title={t.home.portfolio}
          description={t.home.portfolioDescription}
        >
          <ul className="space-y-10">
            {projects.slice(0, 3).map((project) => (
              <li key={project.id}>
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 max-w-2xl text-muted">{project.description}</p>
                <CheckList
                  items={[project.results]}
                  className="mt-3 max-w-2xl font-medium"
                />
              </li>
            ))}
          </ul>
          <Link to="/projects" className="inline-link mt-10 inline-block">
            {t.home.allProjects}
          </Link>
        </Section>

        <Section title={t.home.results} description={t.home.resultsDescription}>
          <dl className="space-y-8">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="grid gap-x-8 gap-y-1 sm:grid-cols-2 sm:items-baseline"
              >
                <dt className="font-display text-xl font-semibold">
                  {item.title}
                </dt>
                <dd className="text-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          shaded
          title={t.home.testimonials}
          description={t.home.testimonialsDescription}
        >
          <div className="space-y-10">
            {testimonials.map((item) => (
              <figure key={item.author}>
                <blockquote className="max-w-2xl font-display text-xl leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3">
                  <p className="text-muted">
                    <span className="font-medium text-ink">{item.author}</span>,{" "}
                    {item.role}, {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      </div>

      <section className="on-brand relative overflow-hidden bg-brand py-16 text-white lg:py-20">
        {weather && (
          <WeatherSky
            weather={weather}
            playing={playing}
            className="absolute inset-0 h-full"
          />
        )}
        <div className="container-wide relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              {t.home.contactCTA}
            </h2>
            <p className="mt-3 max-w-xl text-lg text-[#d3e8de]">
              {t.home.contactDescription}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button to="/contact" variant="signal">
              {t.home.contactButton}
            </Button>
            <ResumeButton label={t.hero.downloadResume} />
          </div>
        </div>
      </section>
    </>
  );
}
