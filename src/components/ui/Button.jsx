import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  signal: "bg-wait text-[#12241d] hover:bg-[#ffe07a]",
  outline: "border border-field hover:bg-surface",
  outlineOnBrand: "border border-white/60 text-white hover:bg-white/10",
};

/** Renders a router link with `to`, an anchor with `href`, otherwise a button. */
export function Button({ className, variant = "primary", to, href, ...props }) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-base font-medium transition-colors",
    variants[variant],
    className,
  );

  if (to) return <Link to={to} className={classes} {...props} />;
  if (href) return <a href={href} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
