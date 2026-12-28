import { Check, Clock } from "lucide-react";
import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { courses } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Record, Records } from "@/components/ui/Records";
import { TagList } from "@/components/ui/Status";

const byNewest = [...courses].sort((a, b) => b.date - a.date);

export default function Courses() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.courses,
    description: t.courses.description,
  });

  return (
    <>
      <PageHeader title={t.courses.title} description={t.courses.description} />
      <Records>
        {byNewest.map((course) => (
          <Record key={course.id} when={<p>{course.date}</p>}>
            <h2 className="text-xl font-semibold">{course.name}</h2>
            <p className="mt-1">{course.provider}</p>
            {course.progress === 100 ? (
              <p className="mt-3 flex items-center gap-2">
                <Check
                  className="h-4 w-4 text-pass"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {course.certificate ? t.courses.certified : t.courses.completed}
              </p>
            ) : (
              <p className="mt-3 flex w-fit items-center gap-2 rounded bg-wait px-2.5 py-0.5 text-[#12241d]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {t.courses.inProgress}, {course.progress}%
              </p>
            )}
            <TagList items={course.skills} className="mt-4" />
          </Record>
        ))}
      </Records>
    </>
  );
}
