import { useLanguage } from "../i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-ink-600 bg-ink-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-sm text-fg-subtle md:flex-row">
        <p>
          © {new Date().getFullYear()} Adriano Rabello. {t.footer.rights}
        </p>
        <p className="font-mono">{t.hero.role}</p>
      </div>
    </footer>
  );
}
