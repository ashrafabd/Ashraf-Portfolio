import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { awards } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Record, Records } from "@/components/ui/Records";

const byNewest = [...awards].sort((a, b) => b.date - a.date);

export default function Awards() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.awards,
    description: t.awards.description,
  });

  return (
    <>
      <PageHeader title={t.awards.title} description={t.awards.description} />
      <Records>
        {byNewest.map((award) => (
          <Record
            key={award.id}
            when={
              <>
                <p>{award.date}</p>
                <p className="font-sans text-base">
                  {t.awards.level[award.level.toLowerCase()]}
                </p>
              </>
            }
          >
            <h2 className="text-xl font-semibold">{award.title}</h2>
            <p className="mt-1">{award.organization}</p>
            <p className="mt-3 max-w-2xl text-muted">{award.description}</p>
          </Record>
        ))}
      </Records>
    </>
  );
}
