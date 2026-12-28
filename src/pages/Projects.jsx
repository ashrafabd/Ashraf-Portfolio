import { useState } from "react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { projects, projectFilters, siteConfig } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Record, Records } from "@/components/ui/Records";
import { CheckList, TagList } from "@/components/ui/Status";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { SearchInput } from "@/components/ui/SearchInput";
import { Button } from "@/components/ui/Button";

export default function Projects() {
  const t = useTranslation();

  usePageSEO({
    title: t.nav.projects,
    description: t.projects.description,
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      [p.title, p.description, ...p.technologies].some((text) =>
        text.toLowerCase().includes(q),
      ),
  );

  return (
    <>
      <PageHeader title={t.projects.title} description={t.projects.description}>
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:justify-between">
          <FilterTabs
            filters={projectFilters}
            active={filter}
            onChange={setFilter}
            label={t.projects.filterLabel}
          />
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder={t.projects.searchPlaceholder}
          />
        </div>
      </PageHeader>

      {filtered.length > 0 ? (
        <Records>
          {filtered.map((project) => (
            <Record
              key={project.id}
              when={
                <>
                  <h2 className="text-2xl font-semibold leading-snug text-ink">
                    {project.title}
                  </h2>
                  <p className="mt-1 font-sans text-base">
                    {t.categories[project.category] || project.category}
                  </p>
                </>
              }
            >
              <p className="max-w-2xl text-lg">{project.description}</p>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <div>
                  <dt className="font-medium">{t.projects.challenge}</dt>
                  <dd className="mt-1 text-muted">{project.challenges}</dd>
                </div>
                <div>
                  <dt className="font-medium">{t.projects.solution}</dt>
                  <dd className="mt-1 text-muted">{project.solutions}</dd>
                </div>
              </dl>
              <h3 className="mt-6 font-sans font-medium">
                {t.projects.result}
              </h3>
              <CheckList items={[project.results]} className="mt-1" />
              <TagList items={project.technologies} className="mt-6" />
              {/* Skip links that only lead to the general profile page. */}
              {project.github !== siteConfig.social.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link mt-6 inline-flex items-center gap-2"
                >
                  <GithubIcon className="h-4 w-4" />
                  {t.projects.github}
                </a>
              )}
            </Record>
          ))}
        </Records>
      ) : (
        <div className="container-wide pb-28">
          <p className="text-lg">{t.projects.noMatch}</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
          >
            {t.projects.clear}
          </Button>
        </div>
      )}
    </>
  );
}
