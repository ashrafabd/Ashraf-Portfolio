import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { useTranslation } from "@/context/LocaleContext";
import { siteConfig, navLinks } from "@/data/portfolio";

const socials = [
  { key: "linkedin", Icon: LinkedinIcon },
  { key: "github", Icon: GithubIcon },
  { key: "email", Icon: Mail },
];

export function Footer() {
  const t = useTranslation();

  return (
    <footer className="border-t border-line py-12 lg:py-16">
      <div className="container-wide">
        <div className="split">
          <div>
            <p className="font-display text-lg font-semibold">{t.site.name}</p>
            <p className="mt-2 max-w-xs text-muted">{t.site.tagline}</p>
            <div className="-ms-3 mt-4 flex">
              {socials.map(({ key, Icon }) => (
                <a
                  key={key}
                  href={siteConfig.social[key]}
                  target={key === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={t.footer[key]}
                  className="flex h-11 w-11 items-center justify-center rounded-md transition-colors hover:bg-surface"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label={t.footer.navigation}>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-block py-2 underline-offset-4 hover:underline"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-1 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t.site.name}. {t.footer.copyright}
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
