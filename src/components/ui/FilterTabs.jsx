import { cn } from "@/lib/utils";
import { useTranslation } from "@/context/LocaleContext";

export function FilterTabs({ filters, active, onChange, label }) {
  const t = useTranslation();

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={active === filter}
          onClick={() => onChange(filter)}
          className={cn(
            "min-h-10 rounded-md border px-4 text-sm font-medium transition-colors",
            active === filter
              ? "border-brand bg-brand text-white"
              : "border-field hover:bg-surface",
          )}
        >
          {t.categories[filter] || filter}
        </button>
      ))}
    </div>
  );
}
