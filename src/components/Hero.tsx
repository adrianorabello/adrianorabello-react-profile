import { Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../i18n/LanguageProvider";
import { contact, downloadCv, heroStack } from "../data/profile";
// Square 800x800 crop of IMG_1856.JPG. To change it, replace this file with another square image.
import profilePhoto from "../assets/profile.jpg";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

// Slowly drifting glows. Each loops back and forth on its own path and timing,
// so together they never look like a repeating pattern.
const LIGHTS = [
  {
    className: "-top-40 -left-40 size-[34rem] bg-cyan/20",
    animate: { x: [0, 140, 60, 0], y: [0, 90, 180, 0], scale: [1, 1.15, 0.95, 1] },
    duration: 22,
  },
  {
    className: "-right-40 -bottom-40 size-[34rem] bg-blue/20",
    animate: { x: [0, -160, -60, 0], y: [0, -120, -40, 0], scale: [1, 0.9, 1.2, 1] },
    duration: 26,
  },
  {
    className: "top-1/3 left-1/2 size-[22rem] bg-cyan/10",
    animate: { x: [0, -120, 100, 0], y: [0, 80, -60, 0], opacity: [0.6, 1, 0.5, 0.6] },
    duration: 18,
  },
];

function BackgroundLights() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {LIGHTS.map((l, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${l.className}`}
          animate={l.animate}
          transition={{ duration: l.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {/* Soft light that follows the pointer (position set via CSS variables in Hero) */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(520px_circle_at_var(--spot-x)_var(--spot-y),rgb(108_192_192/0.10),transparent_45%)] group-data-[spot=on]/hero:opacity-100 motion-reduce:hidden" />
    </div>
  );
}

const GRID_SIZE = 48; // px; beams sit exactly on the grid's vertical lines

// White light beams running down grid columns. Columns are grid-line indexes
// (column 4 = 192px from the left); a few low ones keep beams visible on phones.
const BEAMS = [
  { column: 4, length: 180, duration: 5, delay: 0.5, pause: 4 },
  { column: 9, length: 220, duration: 6.5, delay: 3, pause: 5 },
  { column: 13, length: 150, duration: 4.5, delay: 1.5, pause: 6 },
  { column: 17, length: 200, duration: 6, delay: 5, pause: 3.5 },
  { column: 21, length: 160, duration: 5, delay: 2.5, pause: 5.5 },
  { column: 25, length: 210, duration: 7, delay: 6, pause: 4 },
  { column: 6, length: 140, duration: 4, delay: 8, pause: 7 },
];

function GridBeams() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
    >
      <div
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-fg)_1px,transparent_1px),linear-gradient(90deg,var(--color-fg)_1px,transparent_1px)]"
        style={{ backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px` }}
      />
      {BEAMS.map((b, i) => (
        <motion.span
          key={i}
          className="absolute top-0 w-px bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_8px_1px_rgb(255_255_255/0.35)] motion-reduce:hidden"
          style={{ left: b.column * GRID_SIZE, height: b.length }}
          initial={{ y: "-30vh", opacity: 0 }}
          animate={{ y: ["-30vh", "110vh"], opacity: [0, 0.9, 0.9, 0] }}
          transition={{
            y: { duration: b.duration, delay: b.delay, repeat: Infinity, repeatDelay: b.pause, ease: "easeIn" },
            opacity: {
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              repeatDelay: b.pause,
              times: [0, 0.15, 0.85, 1],
            },
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="top"
      className="group/hero relative flex min-h-screen items-center overflow-hidden bg-ink-900"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        // Update CSS variables directly so moving the mouse never re-renders React.
        el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
        el.dataset.spot = "on";
      }}
      onPointerLeave={(e) => {
        e.currentTarget.dataset.spot = "off";
      }}
    >
      {/* Soft accent glows, then the editor-style grid with light beams on top */}
      <BackgroundLights />
      <GridBeams />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-24 pb-16 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.div
            {...fadeUp(0.05)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-500 bg-ink-700/70 px-4 py-1.5 text-sm text-fg-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            {t.hero.current}
          </motion.div>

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

          <motion.ul {...fadeUp(0.5)} className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {heroStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-ink-500 bg-ink-700/70 px-2.5 py-1 font-mono text-xs text-fg"
              >
                {tech}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fadeUp(0.6)} className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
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
            <div className="flex gap-2">
              {[
                { icon: Linkedin, label: "LinkedIn", href: contact.linkedin },
                { icon: Github, label: "GitHub", href: contact.github },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex size-11 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-ink-600 hover:text-cyan"
                >
                  <s.icon className="size-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            {...fadeUp(0.7)}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-ink-500/70 pt-6 text-left"
          >
            {t.hero.stats.map((s) => (
              <div key={s.value}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-bold text-fg md:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-fg-muted md:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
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
            <div className="relative rounded-xl bg-gradient-to-br from-cyan to-blue p-1.5 shadow-z3">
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
