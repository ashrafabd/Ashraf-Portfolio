import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { skillCategories } from "@/data/portfolio";
import { evidenceFor } from "@/lib/evidence";
import { PageHeader, Section } from "@/components/ui/Section";

export default function Skills() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.skills,
    description: t.skills.description,
  });

  return (
    <>
      <PageHeader title={t.skills.title} description={t.skills.description}>
        <p className="mt-3 max-w-2xl text-muted">{t.skills.evidenceNote}</p>
      </PageHeader>
      {Object.entries(skillCategories).map(([category, skills], i) => (
        <Section
          key={category}
          shaded={i % 2 === 0}
          title={t.categories[category] || category}
        >
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {[...skills]
              .sort((a, b) => b.level - a.level)
              .map(({ name }) => {
                const evidence = evidenceFor(name);
                return (
                  <li key={name}>
                    <h3 className="text-xl font-medium">{name}</h3>
                    {evidence.length > 0 && (
                      <div className="mt-1 text-[0.9375rem] text-muted">
                        {evidence.map((item) => (
                          <p key={item}>{item}</p>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
          </ul>
        </Section>
      ))}
    </>
  );
}
