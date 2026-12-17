import { Apple, Building2, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../i18n/LanguageProvider";
import { projectStacks } from "../data/profile";
import { Chip, Reveal, Section, cardClass } from "./shared";

const projectStyle = [
  { icon: Apple, band: "from-green/80 to-cyan/80" },
  { icon: ShoppingBag, band: "from-blue/80 to-cyan/80" },
  { icon: Building2, band: "from-purple/80 to-blue/80" },
];

export function Projects() {
  const { t } = useLanguage();

  return (
    <Section id="projects" index="04" title={t.projects.title} tone="alt">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {t.projects.items.map((p, i) => {
          const { icon: Icon, band } = projectStyle[i] ?? projectStyle[0];
          return (
            <Reveal key={i} delay={0.08 * i} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className={`${cardClass} flex h-full flex-col overflow-hidden`}
              >
                <div className={`flex h-28 items-center justify-center bg-gradient-to-br ${band}`}>
                  <Icon className="size-12 text-ink-900/80" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-3 text-xl">{p.title}</h3>
                  <p className="mb-6 flex-1 leading-relaxed text-fg-muted">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {(projectStacks[i] ?? []).map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
