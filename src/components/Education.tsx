import { BookOpen, GraduationCap } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { Reveal, Section, cardClass } from "./shared";

export function Education() {
  const { t } = useLanguage();

  return (
    <Section id="education" index="05" title={t.education.title}>
      <div className="grid gap-6 md:grid-cols-2">
        {t.education.items.map((edu, i) => {
          const inProgress = i === 0;
          const Icon = inProgress ? BookOpen : GraduationCap;
          return (
            <Reveal key={i} delay={0.08 * i} className="h-full">
              <article className={`${cardClass} h-full p-6 md:p-8 ${inProgress ? "border-t-4 border-cyan" : ""}`}>
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className={`inline-flex rounded-full p-3 ${
                      inProgress ? "bg-cyan text-ink-900" : "bg-ink-500 text-fg"
                    }`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs ${
                      inProgress ? "bg-cyan/15 text-cyan" : "bg-ink-700 text-orange"
                    }`}
                  >
                    {edu.period}
                  </span>
                </div>
                <h3 className="text-xl">{edu.degree}</h3>
                <p className="mt-1 mb-4 font-medium text-fg-muted">{edu.institution}</p>
                <p className="leading-relaxed text-fg-muted">{edu.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
