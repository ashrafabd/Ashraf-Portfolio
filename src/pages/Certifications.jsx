import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { certifications } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Record, Records } from "@/components/ui/Records";

const byNewest = [...certifications].sort((a, b) => b.date - a.date);

export default function Certifications() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.certifications,
    description: t.certifications.description,
  });

  return (
    <>
      <PageHeader
        title={t.certifications.title}
        description={t.certifications.description}
      />
      <Records>
        {byNewest.map((cert) => (
          <Record key={cert.id} when={<p>{cert.date}</p>}>
            <h2 className="text-xl font-semibold">{cert.title}</h2>
            <p className="mt-1">{cert.organization}</p>
            <p className="mt-3 text-muted">
              {t.certifications.id}: <bdi>{cert.credentialId}</bdi>
            </p>
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link mt-3 inline-block"
            >
              {t.certifications.verify.replace("{provider}", cert.provider)}
            </a>
          </Record>
        ))}
      </Records>
    </>
  );
}
