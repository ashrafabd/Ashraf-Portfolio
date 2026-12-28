import { cn } from "@/lib/utils";

export function PageHeader({ title, description, children }) {
  return (
    <header className="container-wide pt-14 pb-12 lg:pt-20 lg:pb-16">
      <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl text-lg text-muted">{description}</p>
      )}
      {children}
    </header>
  );
}

export function Section({ title, description, shaded = false, children }) {
  return (
    <section className={cn("py-16 lg:py-24", shaded && "bg-surface")}>
      <div className="container-wide split relative">
        <div>
          <h2 className="text-2xl font-semibold leading-snug sm:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 max-w-md text-muted">{description}</p>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
