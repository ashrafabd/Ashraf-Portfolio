import { cn } from "@/lib/utils";

const fieldClasses =
  "w-full rounded-md border border-field bg-page px-4 text-base placeholder:text-muted";

export function Input({ className, ...props }) {
  return <input className={cn(fieldClasses, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(fieldClasses, "min-h-40 resize-y py-3", className)}
      {...props}
    />
  );
}
