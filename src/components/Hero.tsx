import { Download, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../i18n/LanguageProvider";
import { downloadCv } from "../data/profile";
// Square 800x800 crop of IMG_1856.JPG. To change it, replace this file with another square image.
import profilePhoto from "../assets/profile.jpg";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-ink-900"
    >
      {/* Editor-style grid and soft accent glows */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-fg)_1px,transparent_1px),linear-gradient(90deg,var(--color-fg)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="absolute -top-32 -left-32 size-[28rem] rounded-full bg-cyan/15 blur-3xl" />
      <div aria-hidden className="absolute -right-32 -bottom-32 size-[28rem] rounded-full bg-blue/15 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-24 pb-16 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p {...fadeUp(0.1)} className="mb-3 font-mono text-cyan">
            <span className="text-fg-subtle">&gt;</span> {t.hero.greeting}
          </motion.p>

          <motion.h1 {...fadeUp(0.2)} className="text-4xl font-bold md:text-6xl">
            Adriano Rabello
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="mt-3 text-xl text-blue md:text-2xl">
            {t.hero.role}
          </motion.p>

          <motion.p {...fadeUp(0.4)} className="mx-auto mt-6 max-w-xl leading-relaxed text-fg-muted md:mx-0">
            {t.hero.tagline}
          </motion.p>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink-500 bg-ink-700/70 px-4 py-1.5 text-sm text-fg-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            {t.hero.current}
          </motion.div>

          <motion.div {...fadeUp(0.6)} className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
            <button
              type="button"
              onClick={() => downloadCv(lang)}
              className="inline-flex items-center gap-2 rounded-md bg-cyan px-6 py-3 text-sm font-medium tracking-wider text-ink-900 uppercase shadow-z1 transition-all hover:bg-cyan-strong hover:shadow-z2"
            >
              <Download className="size-4" />
              {t.hero.downloadCv}
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-fg/40 px-6 py-3 text-sm font-medium tracking-wider text-fg uppercase transition-all hover:border-cyan hover:bg-cyan/10 hover:text-cyan"
            >
              <Mail className="size-4" />
              {t.hero.contact}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-1 mx-auto md:order-2"
        >
          <div className="relative">
            {/* Offset outline frame behind the photo */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl border-2 border-cyan/60 md:translate-x-4 md:translate-y-4"
            />
            <div className="relative rounded-xl bg-gradient-to-br from-cyan via-blue to-purple p-1.5 shadow-z3">
              <img
                src={profilePhoto}
                alt={t.hero.photoAlt}
                className="size-48 rounded-lg object-cover md:size-72"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
