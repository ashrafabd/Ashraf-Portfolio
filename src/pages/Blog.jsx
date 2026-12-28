import { useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { blogPosts, blogCategories } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Record, Records } from "@/components/ui/Records";
import { TagList } from "@/components/ui/Status";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { SearchInput } from "@/components/ui/SearchInput";
import { Button } from "@/components/ui/Button";

export default function Blog() {
  const { locale, t } = useLocale();

  usePageSEO({
    title: t.nav.blog,
    description: t.blog.description,
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const dates = new Intl.DateTimeFormat(
    locale === "ar" ? "ar-PS-u-nu-latn" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );
  const q = search.trim().toLowerCase();
  const filtered = blogPosts.filter(
    (post) =>
      (filter === "All" || post.category === filter) &&
      [post.title, post.excerpt, ...post.tags].some((text) =>
        text.toLowerCase().includes(q),
      ),
  );

  return (
    <>
      <PageHeader title={t.blog.title} description={t.blog.description}>
        {/* Give a post a `url` in portfolio.js and a link to the article appears. */}
        {blogPosts.every((post) => !post.url) && (
          <p className="mt-3 max-w-2xl text-muted">{t.blog.summaryNote}</p>
        )}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:justify-between">
          <FilterTabs
            filters={blogCategories}
            active={filter}
            onChange={setFilter}
            label={t.blog.filterLabel}
          />
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder={t.blog.searchPlaceholder}
          />
        </div>
      </PageHeader>

      {filtered.length > 0 ? (
        <Records>
          {filtered.map((post) => (
            <Record
              key={post.id}
              when={<p>{dates.format(new Date(post.date))}</p>}
            >
              <h2 className="text-xl font-semibold leading-snug">
                {post.title}
              </h2>
              <p className="mt-2 max-w-2xl text-muted">{post.excerpt}</p>
              <TagList items={post.tags} className="mt-4" />
              {post.url && (
                <p className="mt-4">
                  <a href={post.url} className="inline-link">
                    {t.blog.readArticle}
                  </a>{" "}
                  <span className="text-muted">
                    (
                    {t.blog.readTime.replace(
                      "{time}",
                      parseInt(post.readTime, 10),
                    )}
                    )
                  </span>
                </p>
              )}
            </Record>
          ))}
        </Records>
      ) : (
        <div className="container-wide pb-28">
          <p className="text-lg">{t.blog.noArticles}</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
          >
            {t.blog.clear}
          </Button>
        </div>
      )}
    </>
  );
}
