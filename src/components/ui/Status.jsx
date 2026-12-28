import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** A list whose items are done, met or achieved. */
export function CheckList({ items, className }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check
            className="mt-1 h-4 w-4 shrink-0 text-pass"
            strokeWidth={3}
            aria-hidden="true"
          />
          <p>{item}</p>
        </li>
      ))}
    </ul>
  );
}

export function TagList({ items, className }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item} className="rounded bg-surface px-2.5 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}
