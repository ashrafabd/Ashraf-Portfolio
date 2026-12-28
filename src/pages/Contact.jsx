import { useState } from "react";
import { useTranslation } from "@/context/LocaleContext";
import { usePageSEO } from "@/hooks/usePageSEO";
import { siteConfig } from "@/data/portfolio";
import { PageHeader } from "@/components/ui/Section";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

function Field({ id, label, as: Control = Input, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      <Control id={id} name={id} {...props} />
    </div>
  );
}

/** The site has no server, so the form hands the message to the email app. */
function draftUrl(form) {
  const { name, email, company, subject, message } = Object.fromEntries(form);
  const signature = [name, company, email].filter(Boolean).join("\n");
  const body = `${message}\n\n${signature}`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const t = useTranslation();
  const [drafted, setDrafted] = useState(false);

  usePageSEO({
    title: t.nav.contact,
    description: t.contact.description,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = draftUrl(new FormData(e.currentTarget));
    setDrafted(true);
  };

  const details = [
    {
      label: t.contact.email,
      text: siteConfig.email,
      href: siteConfig.social.email,
    },
    {
      label: t.contact.phone,
      text: <bdi dir="ltr">{siteConfig.phone}</bdi>,
      href: `tel:${siteConfig.phone}`,
    },
    {
      label: t.footer.linkedin,
      text: siteConfig.name,
      href: siteConfig.social.linkedin,
    },
    {
      label: t.footer.github,
      text: siteConfig.social.github.split("/").pop(),
      href: siteConfig.social.github,
    },
    { label: t.contact.location, text: siteConfig.location },
  ];

  return (
    <>
      <PageHeader title={t.contact.title} description={t.contact.description} />

      <div className="container-wide split gap-y-14 pb-20 lg:pb-28">
        <section className="order-last lg:order-first">
          <h2 className="text-xl font-semibold">{t.contact.direct}</h2>
          <dl className="mt-5 space-y-5">
            {details.map(({ label, text, href }) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="inline-link break-words"
                    >
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-lg bg-surface p-5 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="name"
              label={t.contact.name}
              autoComplete="name"
              required
            />
            <Field
              id="email"
              type="email"
              label={t.contact.email}
              autoComplete="email"
              placeholder={t.contact.placeholders.email}
              required
            />
          </div>
          <Field
            id="company"
            label={t.contact.company}
            autoComplete="organization"
          />
          <Field id="subject" label={t.contact.subject} required />
          <Field
            id="message"
            as={Textarea}
            label={t.contact.message}
            placeholder={t.contact.placeholders.message}
            required
          />
          <Button type="submit">{t.contact.send}</Button>
          <div role="status">
            {drafted && (
              <>
                <p className="font-medium">{t.contact.draftReady}</p>
                <p className="mt-1">
                  {t.contact.draftFallback}{" "}
                  <a href={siteConfig.social.email} className="inline-link">
                    {siteConfig.email}
                  </a>
                </p>
              </>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
