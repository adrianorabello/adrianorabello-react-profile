import type { ReactNode } from "react";
import { motion } from "motion/react";

// Renders **highlighted** fragments of dictionary text.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-medium text-cyan">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

// Fades content in as it scrolls into view.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  index,
  title,
  tone = "base",
  children,
}: {
  id: string;
  index: string;
  title: string;
  tone?: "base" | "alt";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${tone === "alt" ? "bg-ink-800" : "bg-ink-700"}`}
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-12 md:mb-16">
          <p className="mb-2 font-mono text-sm text-cyan">
            <span className="text-fg-subtle">{index}.</span> {id}
          </p>
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-cyan" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-ink-500 bg-ink-700/60 px-3 py-1 font-mono text-xs text-fg-muted">
      {children}
    </span>
  );
}

export const cardClass =
  "rounded-lg bg-ink-600 shadow-z1 transition-shadow duration-300 hover:shadow-z2";
