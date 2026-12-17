import { Briefcase, MapPin } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { jobStacks } from "../data/profile";
import { Chip, Reveal, Section, cardClass } from "./shared";

export function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience" index="02" title={t.experience.title} tone="alt">
      <ol className="relative space-y-8 border-l-2 border-ink-500 pl-8 md:ml-4 md:pl-12">
        {t.experience.jobs.map((job, i) => {
          const isCurrent = i === 0;
          return (
            <li key={i} className="relative">
              <span
                aria-hidden
                className={`absolute top-6 -left-[calc(3.125rem+1px)] flex size-9 items-center justify-center rounded-full shadow-z1 ring-4 ring-ink-800 md:-left-[calc(4.125rem+1px)] ${
                  isCurrent ? "bg-cyan text-ink-900" : "bg-ink-600 text-fg-muted"
                }`}
              >
                <Briefcase className="size-4" />
              </span>

              <Reveal delay={0.05 * i}>
                <article
                  className={`${cardClass} p-6 md:p-8 ${isCurrent ? "border-l-4 border-cyan" : ""}`}
                >
                  <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl md:text-2xl">{job.role}</h3>
                      <p
                        className={`mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-medium ${
                          isCurrent ? "text-cyan" : "text-fg-muted"
                        }`}
                      >
                        {job.company}
                        {job.location && (
                          <span className="inline-flex items-center gap-1 text-sm font-normal text-fg-muted">
                            <MapPin className="size-3.5" />
                            {job.location}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {isCurrent && (
                        <span className="rounded-full bg-cyan/15 px-2.5 py-1 text-xs font-medium text-cyan">
                          {t.experience.current}
                        </span>
                      )}
                      <span className="rounded-full bg-ink-700 px-3 py-1 font-mono text-xs text-orange">
                        {job.period}
                      </span>
                    </div>
                  </header>

                  <p className="mt-4 leading-relaxed text-fg">{job.summary}</p>

                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 leading-relaxed text-fg-muted">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {(jobStacks[i] ?? []).map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
