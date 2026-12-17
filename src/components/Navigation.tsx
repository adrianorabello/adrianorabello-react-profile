import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { LANGUAGES, useLanguage } from "../i18n/LanguageProvider";

const SECTIONS = ["about", "experience", "skills", "projects", "education", "contact"] as const;

function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`inline-flex rounded-md border border-ink-500 bg-ink-900/60 p-0.5 font-mono text-xs ${className}`}
    >
      {LANGUAGES.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            title={l.name}
            lang={l.code}
            className={`rounded px-2.5 py-1.5 transition-colors ${
              active ? "bg-cyan text-ink-900 shadow-z1" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}

export function Navigation() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = isScrolled || isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-ink-800/95 shadow-z1 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a
          href="#top"
          onClick={() => setIsOpen(false)}
          className="font-mono text-lg font-medium text-fg transition-colors hover:text-cyan"
        >
          <span className="text-cyan">&lt;</span>AR<span className="text-cyan"> /&gt;</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm text-fg-muted transition-colors hover:text-cyan"
            >
              {t.nav[id]}
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-expanded={isOpen}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="rounded-md p-2 text-fg hover:bg-ink-600"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-ink-600 bg-ink-800 md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {SECTIONS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setIsOpen(false)}
                  className="py-3 text-fg-muted transition-colors hover:text-cyan"
                >
                  {t.nav[id]}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
