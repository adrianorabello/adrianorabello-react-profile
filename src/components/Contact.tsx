import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { contact } from "../data/profile";
import { Reveal, Section, cardClass } from "./shared";

export function Contact() {
  const { t } = useLanguage();

  const items = [
    { icon: Mail, label: t.contact.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: t.contact.phone, value: contact.phone, href: contact.phoneHref },
    { icon: MapPin, label: t.contact.location, value: t.contact.locationValue, href: null },
  ];

  const socials = [
    { icon: Linkedin, label: "LinkedIn", href: contact.linkedin },
    { icon: Github, label: "GitHub", href: contact.github },
  ];

  return (
    <Section id="contact" index="06" title={t.contact.title} tone="alt">
      <Reveal>
        <p className="mb-10 max-w-2xl text-lg text-fg-muted">{t.contact.subtitle}</p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => {
          const body = (
            <>
              <span className="inline-flex rounded-full bg-cyan/15 p-3 text-cyan">
                <item.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-fg-subtle">{item.label}</span>
                <span className="block truncate text-fg">{item.value}</span>
              </span>
            </>
          );
          return (
            <Reveal key={item.label} delay={0.06 * i}>
              {item.href ? (
                <a
                  href={item.href}
                  className={`${cardClass} flex items-center gap-4 p-5 hover:ring-1 hover:ring-cyan`}
                >
                  {body}
                </a>
              ) : (
                <div className={`${cardClass} flex items-center gap-4 p-5`}>{body}</div>
              )}
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2} className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-2 rounded-md bg-cyan px-6 py-3 text-sm font-medium tracking-wider text-ink-900 uppercase shadow-z1 transition-all hover:bg-cyan-strong hover:shadow-z2"
        >
          <Send className="size-4" />
          {t.contact.sendEmail}
        </a>
        <div className="flex items-center gap-4">
          <span className="text-fg-muted">{t.contact.connect}</span>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex size-11 items-center justify-center rounded-full bg-ink-600 text-fg shadow-z1 transition-all hover:-translate-y-0.5 hover:bg-cyan hover:text-ink-900 hover:shadow-z2"
            >
              <s.icon className="size-5" />
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
