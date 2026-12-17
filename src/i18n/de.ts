import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    title: "Adriano Rabello · Senior Full Stack Software Engineer",
  },
  nav: {
    about: "Über mich",
    experience: "Erfahrung",
    skills: "Kenntnisse",
    projects: "Projekte",
    education: "Ausbildung",
    contact: "Kontakt",
    language: "Sprache",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
  },
  hero: {
    greeting: "Hallo, ich bin",
    role: "Senior Full Stack Software Engineer",
    tagline:
      "Ich entwerfe und entwickle skalierbare, reaktive Systeme für die Finanzbranche: von Kafka-Event-Streams und Spring-Boot-Services bis zu Angular-Frontends.",
    current: "Aktuell bei Randstad Digital · Deutschland",
    downloadCv: "Lebenslauf herunterladen",
    contact: "Kontakt aufnehmen",
    photoAlt: "Porträt von Adriano Rabello",
    stats: [
      { value: "8+", label: "Jahre Berufserfahrung" },
      { value: "1 Mio.+", label: "Transaktionen pro Tag auf von mir entwickelten Plattformen" },
      { value: "Finanzen", label: "und Expertise im öffentlichen Sektor" },
    ],
  },
  about: {
    title: "Über mich",
    paragraphs: [
      "Ich bin ein brasilianischer Senior Software Engineer mit **mehr als 8 Jahren Erfahrung** in der Entwicklung von Unternehmenssystemen für Finanzinstitute und den öffentlichen Sektor. Derzeit arbeite ich bei **Randstad Digital Deutschland** an einer groß angelegten Finanzplattform und entwickle reaktive, ereignisgesteuerte Services mit Spring Boot, Kafka, MongoDB und Azure.",
      "Mir liegen **Softwarearchitektur**, Clean Code und technische Führung besonders am Herzen. Mit Domain-Driven Design, bewährten Architekturmustern und agilen Methoden setze ich komplexe Anforderungen in Systeme um, die skalieren, wartbar bleiben und sich leicht weiterentwickeln lassen.",
      "Zurzeit schließe ich einen **MBA in Software Engineering** an der FIAP ab und halte mein Wissen in Architektur, Cloud und DevOps auf dem neuesten Stand, um weiterhin echten Mehrwert durch hochwertige Software zu liefern.",
    ],
    highlights: [
      {
        title: "Clean Architecture",
        description: "DDD, SOLID und Clean Code als tägliche Praxis.",
      },
      {
        title: "Skalierbare Systeme",
        description: "Reaktive, ereignisgesteuerte Services für hohe Last.",
      },
      {
        title: "Technische Führung",
        description: "Entwickler fördern und die Qualität steigern.",
      },
      {
        title: "Agile Umsetzung",
        description: "Scrum-Teams, die in kurzen, verlässlichen Iterationen liefern.",
      },
    ],
  },
  experience: {
    title: "Berufserfahrung",
    current: "Aktuell",
    jobs: [
      {
        role: "Senior Full Stack Engineer",
        company: "Randstad Digital",
        location: "Deutschland",
        period: "Okt. 2025 – heute",
        summary:
          "Teil eines internationalen Engineering-Teams, das für einen Kunden aus der Finanzbranche eine groß angelegte, geschäftskritische Plattform entwickelt, ausgelegt auf wachsende Transaktionsvolumen.",
        bullets: [
          "Konzeption und Entwicklung reaktiver, nicht blockierender Backend-Services mit Spring Boot (Project Reactor) und Java 21, die auch bei hoher und schwankender Last reaktionsschnell bleiben.",
          "Entwicklung ereignisgesteuerter Integrationen mit Apache Kafka für konsistente Daten über verteilte Services hinweg.",
          "Modellierung und Optimierung von MongoDB-Datenbanken für hohen Lese- und Schreibdurchsatz.",
          "Entwicklung moderner, responsiver Benutzeroberflächen mit Angular 21.",
          "Bereitstellung und Betrieb cloud-nativer Anwendungen auf Microsoft Azure.",
          "Arbeit im Scrum-Team mit verteilten Kollegen: Sprint Planning, Backlog Refinement, Code Reviews und Continuous Delivery.",
        ],
      },
      {
        role: "Senior Software Engineer",
        company: "Capgemini",
        location: "",
        period: "2022 – 2025",
        summary:
          "Umsetzung digitaler Transformationsprogramme für große Finanzinstitute, von der Architektur bis zum produktiven Betrieb.",
        bullets: [
          "Entwurf und Bereitstellung skalierbarer Microservice-Architekturen mit Spring Boot und Angular auf AWS.",
          "Entwicklung ereignisgesteuerter Integrationen für Kernbankprozesse mit Millionen von Transaktionen pro Tag.",
          "Aufbau von CI/CD-Pipelines und Engineering-Standards für schnellere Releases und zuverlässigere Systeme.",
          "Mentoring von Entwicklern durch Code Reviews, Pair Programming und technische Beratung.",
        ],
      },
      {
        role: "Software-Berater",
        company: "Selbstständig",
        location: "",
        period: "2020 – 2022",
        summary:
          "Selbstständiger Berater für individuelle Softwarelösungen für Kunden aus dem öffentlichen und privaten Sektor.",
        bullets: [
          "Produkte von der Anforderung bis zum Produktivbetrieb verantwortet: Architektur, Implementierung und Auslieferung.",
          "Entwicklung performancekritischer Webanwendungen und APIs mit Java, Spring Boot und Angular.",
          "Automatisierung von Build- und Deployment-Prozessen mit Docker und CI/CD-Pipelines.",
          "Beratung von Kunden zu Architektur, Codequalität und Skalierbarkeit.",
        ],
      },
      {
        role: "Softwareentwickler",
        company: "Militärfeuerwehr",
        location: "",
        period: "2017 – 2020",
        summary:
          "Entwicklung geschäftskritischer interner Systeme zur Unterstützung von Notfalleinsätzen.",
        bullets: [
          "Entwicklung interner Systeme mit Java und Spring MVC, die Reaktionszeiten verkürzten und die Datenintegrität verbesserten.",
          "Modernisierung von Altanwendungen in einem funktionsübergreifenden Team.",
          "Umsetzung sicherer, wartbarer Unternehmensfunktionen für den täglichen Betrieb.",
        ],
      },
    ],
  },
  skills: {
    title: "Kenntnisse & Expertise",
    groups: {
      backend: "Backend",
      frontend: "Frontend",
      data: "Daten & Messaging",
      cloud: "Cloud & DevOps",
      ai: "KI-gestützte Entwicklung",
      practices: "Architektur & Methoden",
    },
    softTitle: "Soft Skills",
    soft: [
      "Führung",
      "Mentoring",
      "Kommunikation",
      "Problemlösung",
      "Anpassungsfähigkeit",
    ],
  },
  projects: {
    title: "Ausgewählte Projekte",
    items: [
      {
        title: "Alpha Nutri App",
        description:
          "MBA-Abschlussprojekt, das Ernährungsberater mit Anbietern gesunder Mahlzeiten verbindet. Eine Plattform für Kommunikation, Essensplanung und Bestellverwaltung mit Echtzeit-Updates und personalisierten Empfehlungen.",
      },
      {
        title: "Digitale Plattform für Autoteile",
        description:
          "Digitale Transformation eines großen Autoteilehändlers: eine moderne E-Commerce-Plattform mit Bestandsverwaltung, Echtzeit-Sendungsverfolgung und integrierten Zahlungen, die den Online-Umsatz um 40 % steigerte.",
      },
      {
        title: "Finanzplattform bei Capgemini",
        description:
          "Skalierbare Microservice-Plattform zur Integration komplexer Bankprozesse. Ereignisgesteuerte Architektur mit Millionen von Transaktionen pro Tag, hoher Verfügbarkeit und Einhaltung von Sicherheitsvorgaben.",
      },
    ],
  },
  education: {
    title: "Ausbildung",
    inProgress: "Laufend",
    items: [
      {
        degree: "MBA in Software Engineering",
        institution: "FIAP",
        period: "Laufend",
        description:
          "Vertiefung in Softwarearchitektur, DevOps, Cloud Computing und Unternehmenssystemen mit Schwerpunkt auf modernen Architekturmustern, Skalierbarkeit und Softwarequalität.",
      },
      {
        degree: "Bachelor in Wirtschaftsinformatik (Information Systems)",
        institution: "Universität Estácio de Sá · Espírito Santo, Brasilien",
        period: "Abschluss 2020",
        description:
          "Fundierte Grundlagen in Softwarearchitektur, objektorientierter Programmierung, Datenbanken und Unternehmenssystemen, mit Schwerpunkt auf skalierbarem Design, Performance und praxisnahen Projekten.",
      },
    ],
  },
  contact: {
    title: "Kontakt",
    subtitle:
      "Ich freue mich jederzeit über neue Möglichkeiten, spannende Projekte oder Kooperationen.",
    email: "E-Mail",
    phone: "Telefon",
    location: "Standort",
    locationValue: "Espinho, Portugal",
    connect: "Vernetzen Sie sich mit mir",
    sendEmail: "E-Mail senden",
  },
  footer: {
    rights: "Alle Rechte vorbehalten.",
  },
};
