// Language-neutral profile data. Translatable text lives in src/i18n.
import type { Lang } from "../i18n/LanguageProvider";

export const contact = {
  email: "adrianorabello@icloud.com",
  phone: "+351 960 335 117",
  phoneHref: "tel:+351960335117",
  linkedin: "https://www.linkedin.com/in/adriano-rabello-4151a0106/",
  github: "https://github.com/adrianorabello",
};

// One CV per language, served from /public. If a language's file is missing,
// the download falls back to the English CV (see downloadCv below).
export const cvFiles: Record<Lang, string> = {
  en: "/CV-Adriano-Rabello.pdf",
  de: "/CV-Adriano-Rabello-DE.pdf",
  pt: "/CV-Adriano-Rabello-PT.pdf",
};

const cvDownloadNames: Record<Lang, string> = {
  en: "Adriano-Rabello-CV.pdf",
  de: "Adriano-Rabello-Lebenslauf.pdf",
  pt: "Adriano-Rabello-Curriculo.pdf",
};

async function isPdfAvailable(path: string) {
  try {
    const res = await fetch(path, { method: "HEAD" });
    // A dev server or SPA fallback may answer 200 with index.html, so check the type.
    return res.ok && (res.headers.get("content-type") ?? "").includes("pdf");
  } catch {
    return false;
  }
}

export async function downloadCv(lang: Lang) {
  const path = (await isPdfAvailable(cvFiles[lang])) ? cvFiles[lang] : cvFiles.en;
  const link = document.createElement("a");
  link.href = path;
  link.download = path === cvFiles[lang] ? cvDownloadNames[lang] : cvDownloadNames.en;
  link.click();
}

// Core stack shown in the hero, most relevant first.
export const heroStack = ["Java 21", "Spring Boot", "Angular 21", "Kafka", "MongoDB", "AWS", "Azure", "Claude", "GitHub Copilot"];

// Tech stack per job, in the same order as experience.jobs in the dictionaries.
export const jobStacks: string[][] = [
  ["Java 21", "Spring Boot", "Project Reactor", "Angular 21", "Kafka", "MongoDB", "Azure", "Scrum"],
  ["Java", "Spring Boot", "Angular", "AWS", "Kafka", "Microservices", "CI/CD"],
  ["Java", "Spring Boot", "Angular", "Docker", "CI/CD"],
  ["Java", "Spring MVC", "Hibernate", "MySQL"],
];

export const skillGroups = {
  backend: ["Java 21", "Spring Boot", "Project Reactor", "Hibernate", "Maven", "Microservices"],
  frontend: ["Angular 21", "TypeScript", "RxJS"],
  data: ["Apache Kafka", "MongoDB", "MySQL", "Liquibase"],
  cloud: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD"],
  ai: ["Claude", "GitHub Copilot"],
  practices: ["Reactive programming", "Event-driven architecture", "DDD", "Clean Architecture", "Scrum"],
};

// Tech stack per project, in the same order as projects.items in the dictionaries.
export const projectStacks: string[][] = [
  ["Java", "Spring Boot", "Angular", "AWS", "PostgreSQL"],
  ["Microservices", "Docker", "Kubernetes", "Azure", "React"],
  ["Java", "Spring Boot", "AWS", "Kafka", "Angular"],
];
