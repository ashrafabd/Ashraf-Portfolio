import { usePageSEO } from "@/hooks/usePageSEO";
import { useTranslation } from "@/context/LocaleContext";
import { about } from "@/data/portfolio";
import { PageHeader, Section } from "@/components/ui/Section";
import { CheckList } from "@/components/ui/Status";

function Entry({ when, title, place, children }) {
  return (
    <li className="grid gap-x-8 gap-y-1 sm:grid-cols-[8rem_1fr]">
      <p className="font-display text-muted">{when}</p>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        {place && <p>{place}</p>}
        <p className="mt-1 text-muted">{children}</p>
      </div>
    </li>
  );
}

export default function About() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.about,
    description: t.about.story,
  });

  return (
    <>
      <PageHeader title={t.about.title} description={t.about.story} />

      <Section shaded title={t.about.professionalJourney}>
        <p className="max-w-2xl text-lg">{about.journey}</p>
        <ol className="mt-10 space-y-8">
          {about.timeline.map((item) => (
            <Entry key={item.year} when={item.year} title={item.title}>
              {item.description}
            </Entry>
          ))}
        </ol>
      </Section>

      <Section title={t.about.education}>
        <ol className="space-y-8">
          {about.education.map((edu) => (
            <Entry
              key={edu.degree}
              when={edu.year}
              title={edu.degree}
              place={edu.school}
            >
              {edu.detail}
            </Entry>
          ))}
        </ol>
      </Section>

      <Section shaded title={t.about.expertise}>
        <CheckList
          items={about.expertise}
          className="grid gap-x-8 gap-y-3 space-y-0 sm:grid-cols-2"
        />
      </Section>

      <Section title={t.about.values}>
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {about.values.map((value) => (
            <div key={value.title}>
              <dt className="font-display text-lg font-semibold">
                {value.title}
              </dt>
              <dd className="mt-1 text-muted">{value.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section shaded title={t.about.future}>
        <ul className="space-y-3 text-lg">
          {about.goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
