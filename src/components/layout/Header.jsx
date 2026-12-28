import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { useLocale } from "@/context/LocaleContext";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const iconButton =
  "flex h-11 w-11 items-center justify-center rounded-md hover:bg-surface transition-colors";

// Home is the logo and Contact is the button, so neither repeats in the bar.
const barLinks = navLinks.filter(
  ({ key }) => key !== "home" && key !== "contact",
);

export function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, languages, t } = useLocale();
  const otherLocale = locale === "ar" ? "en" : "ar";

  useEffect(() => {
    if (!open) return;
    const page = document.getElementById("page");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 80rem)");
    const close = () => setOpen(false);

    document.body.style.overflow = "hidden";
    page.inert = true;
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", close);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      page.inert = false;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", close);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5"
        >
          <Logo />
          <span className="font-display text-lg font-semibold">
            {t.site.shortName}
          </span>
        </Link>

        <nav className="hidden h-full items-center gap-5 xl:flex">
          {barLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  "flex h-full items-center border-y-3 border-transparent text-[0.9375rem] transition-colors",
                  isActive
                    ? "border-b-link font-medium"
                    : "text-muted hover:text-ink",
                )
              }
            >
              {t.nav[link.key]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            lang={otherLocale}
            onClick={() => setLocale(otherLocale)}
            className="h-11 rounded-md px-3 text-[0.9375rem] font-medium transition-colors hover:bg-surface"
          >
            {languages[otherLocale]}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.header.themeToggle}
            className={iconButton}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
          <Button
            to="/contact"
            onClick={() => setOpen(false)}
            className="ms-2 hidden sm:inline-flex"
          >
            {t.nav.contact}
          </Button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={open}
            aria-controls="site-menu"
            className={cn(iconButton, "xl:hidden")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="site-menu"
          className="fixed inset-x-0 bottom-0 top-[4.0625rem] overflow-y-auto bg-page xl:hidden"
        >
          <ul className="container-wide py-4">
            {navLinks.map((link) => (
              <li key={link.path} className="border-b border-line">
                <NavLink
                  to={link.path}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block py-3.5 font-display text-xl",
                      isActive && "font-semibold text-link",
                    )
                  }
                >
                  {t.nav[link.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
