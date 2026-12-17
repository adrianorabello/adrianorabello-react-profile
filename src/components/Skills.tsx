import {
  Cloud,
  Compass,
  Database,
  Lightbulb,
  MessageSquare,
  Monitor,
  Server,
  Shuffle,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { skillGroups } from "../data/profile";
import { Chip, Reveal, Section, cardClass } from "./shared";

const groupStyle = {
  backend: { icon: Server, color: "text-blue bg-blue/15" },
  frontend: { icon: Monitor, color: "text-blue bg-blue/15" },
  data: { icon: Database, color: "text-blue bg-blue/15" },
  cloud: { icon: Cloud, color: "text-blue bg-blue/15" },
  ai: { icon: Sparkles, color: "text-blue bg-blue/15" },
  practices: { icon: Compass, color: "text-blue bg-blue/15" },
} as const;

const softIcons = [Users, UserCheck, MessageSquare, Lightbulb, Shuffle];

export function Skills() {
  const { t } = useLanguage();
  const keys = Object.keys(skillGroups) as (keyof typeof skillGroups)[];

  return (
    <Section id="skills" index="03" title={t.skills.title}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {keys.map((key, i) => {
          const { icon: Icon, color } = groupStyle[key];
          return (
            <Reveal key={key} delay={0.06 * i}>
              <div className={`${cardClass} h-full p-6`}>
                <h3 className="mb-5 flex items-center gap-3 text-lg">
                  <span className={`inline-flex rounded-lg p-2 ${color}`}>
                    <Icon className="size-5" />
                  </span>
                  {t.skills.groups[key]}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroups[key].map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}

        <Reveal delay={0.3} className="md:col-span-2 lg:col-span-3">
          <div className={`${cardClass} h-full p-6`}>
            <h3 className="mb-5 flex items-center gap-3 text-lg">
              <span className="inline-flex rounded-lg bg-blue/15 p-2 text-blue">
                <Users className="size-5" />
              </span>
              {t.skills.softTitle}
            </h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {t.skills.soft.map((s, i) => {
                const Icon = softIcons[i] ?? Users;
                return (
                  <li key={s} className="flex items-center gap-3 text-fg-muted">
                    <Icon className="size-4 text-blue" />
                    {s}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
