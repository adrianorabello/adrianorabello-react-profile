import { Code2, Layers, Users, Workflow } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { Reveal, Rich, Section, cardClass } from "./shared";

const highlightStyle = [
  { icon: Code2, color: "text-cyan bg-cyan/15" },
  { icon: Layers, color: "text-blue bg-blue/15" },
  { icon: Users, color: "text-purple bg-purple/15" },
  { icon: Workflow, color: "text-green bg-green/15" },
];

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" index="01" title={t.about.title}>
      <div className="grid items-start gap-12 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-fg-muted">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.about.highlights.map((h, i) => {
            const { icon: Icon, color } = highlightStyle[i];
            return (
              <Reveal key={i} delay={0.08 * i}>
                <div className={`${cardClass} h-full p-6`}>
                  <div className={`mb-4 inline-flex rounded-lg p-2.5 ${color}`}>
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mb-1.5 text-lg">{h.title}</h3>
                  <p className="text-sm leading-relaxed text-fg-muted">{h.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
