import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { experiences } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Record, Records } from "@/components/ui/Records";
import { CheckList, TagList } from "@/components/ui/Status";

export default function Experience() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.experience,
    description: t.experience.description,
  });

  return (
    <>
      <PageHeader
        title={t.experience.title}
        description={t.experience.description}
      />
      <Records>
        {experiences.map((job) => (
          <Record key={job.id} when={<p>{job.duration}</p>}>
            <h2 className="text-2xl font-semibold leading-snug">{job.role}</h2>
            <p className="mt-1 text-lg">{job.company}</p>
            <TagList items={job.technologies} className="mt-4" />

            <h3 className="mt-8 font-semibold">{t.experience.achievements}</h3>
            <CheckList items={job.achievements} className="mt-3" />

            <h3 className="mt-8 font-semibold">
              {t.experience.responsibilities}
            </h3>
            <ul className="mt-3 max-w-2xl space-y-2 text-muted">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Record>
        ))}
      </Records>
    </>
  );
}
