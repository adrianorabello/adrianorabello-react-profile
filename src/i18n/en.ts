// English is the source dictionary: de.ts and pt.ts must match this shape.
// Text wrapped in **double asterisks** is rendered as a highlight.

export const en = {
  meta: {
    title: "Adriano Rabello · Senior Full Stack Software Engineer",
  },
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    greeting: "Hello, I'm",
    role: "Senior Full Stack Software Engineer",
    tagline:
      "I design and build scalable, reactive systems for the financial sector, from Kafka event streams and Spring Boot services to Angular front ends.",
    current: "Currently at Randstad Digital · Germany",
    downloadCv: "Download CV",
    contact: "Get in touch",
    photoAlt: "Portrait of Adriano Rabello",
    stats: [
      { value: "8+", label: "years of experience" },
      { value: "1M+", label: "transactions a day on platforms I've built" },
      { value: "Finance", label: "and public-sector expertise" },
    ],
  },
  about: {
    title: "About me",
    paragraphs: [
      "I'm a Brazilian senior software engineer with **over 8 years of experience** building enterprise systems for financial institutions and the public sector. Today I work at **Randstad Digital Germany** on a large-scale financial platform, building reactive, event-driven services with Spring Boot, Kafka, MongoDB and Azure.",
      "I care deeply about **software architecture**, clean code and technical leadership. I apply Domain-Driven Design, proven architectural patterns and agile practices to turn complex requirements into systems that scale, stay maintainable and are easy to evolve.",
      "I'm completing an **MBA in Software Engineering** at FIAP, keeping my knowledge of architecture, cloud and DevOps current so I can keep delivering real value through high-quality software.",
    ],
    highlights: [
      {
        title: "Clean Architecture",
        description: "DDD, SOLID and clean code as everyday practice.",
      },
      {
        title: "Scalable systems",
        description: "Reactive, event-driven services built for high load.",
      },
      {
        title: "Team leadership",
        description: "Mentoring engineers and raising the quality bar.",
      },
      {
        title: "Agile delivery",
        description: "Scrum teams shipping in short, reliable iterations.",
      },
    ],
  },
  experience: {
    title: "Professional experience",
    current: "Current",
    jobs: [
      {
        role: "Senior Full Stack Engineer",
        company: "Randstad Digital",
        location: "Germany",
        period: "Oct 2025 – Present",
        summary:
          "Member of an international engineering team building a large-scale, business-critical platform for a client in the financial sector, designed to scale with growing transaction volumes.",
        bullets: [
          "Design and build reactive, non-blocking backend services with Spring Boot (Project Reactor) and Java 21, built to stay responsive under high and variable load.",
          "Develop event-driven integrations with Apache Kafka, keeping data consistent across distributed services.",
          "Model and tune MongoDB data stores for high-throughput reads and writes.",
          "Build modern, responsive user interfaces with Angular 21.",
          "Deploy and operate cloud-native workloads on Microsoft Azure.",
          "Work in Scrum with a distributed team: sprint planning, backlog refinement, code reviews and continuous delivery.",
        ],
      },
      {
        role: "Senior Software Engineer",
        company: "Capgemini",
        location: "",
        period: "2022 – 2025",
        summary:
          "Delivered digital transformation programmes for major financial institutions, from architecture to production.",
        bullets: [
          "Designed and deployed scalable microservice architectures with Spring Boot and Angular on AWS.",
          "Built event-driven integrations for core banking operations handling millions of transactions a day.",
          "Set up CI/CD pipelines and engineering standards that made releases faster and systems more reliable.",
          "Mentored developers through code reviews, pair programming and technical guidance.",
        ],
      },
      {
        role: "Software Consultant",
        company: "Self-employed",
        location: "",
        period: "2020 – 2022",
        summary:
          "Independent consultant delivering custom software for public- and private-sector clients.",
        bullets: [
          "Took products from requirements to production, owning architecture, implementation and delivery.",
          "Built performance-critical web applications and APIs with Java, Spring Boot and Angular.",
          "Automated build and deployment workflows with Docker and CI/CD pipelines.",
          "Advised clients on architecture, code quality and scalability.",
        ],
      },
      {
        role: "Software Developer",
        company: "Military Fire Department",
        location: "",
        period: "2017 – 2020",
        summary:
          "Developed mission-critical internal systems supporting emergency-response operations.",
        bullets: [
          "Built internal systems with Java and Spring MVC that shortened operational response times and improved data integrity.",
          "Modernised legacy applications in a cross-functional team.",
          "Delivered secure, maintainable enterprise features for day-to-day operations.",
        ],
      },
    ],
  },
  skills: {
    title: "Skills & expertise",
    groups: {
      backend: "Backend",
      frontend: "Frontend",
      data: "Data & messaging",
      cloud: "Cloud & DevOps",
      ai: "AI-assisted development",
      practices: "Architecture & methods",
    },
    softTitle: "Soft skills",
    soft: [
      "Leadership",
      "Team mentoring",
      "Communication",
      "Problem solving",
      "Adaptability",
    ],
  },
  projects: {
    title: "Featured projects",
    items: [
      {
        title: "Alpha Nutri App",
        description:
          "MBA capstone project connecting nutritionists with healthy-meal providers. A full platform for communication, meal planning and order management, with real-time updates and personalised recommendations.",
      },
      {
        title: "Auto Parts Digital Platform",
        description:
          "Digital transformation of a large auto-parts retailer: a modern e-commerce platform with inventory management, real-time order tracking and integrated payments, which increased online sales by 40%.",
      },
      {
        title: "Financial Platform at Capgemini",
        description:
          "Scalable microservice platform integrating complex banking operations. Event-driven architecture handling millions of transactions a day with high availability and security compliance.",
      },
    ],
  },
  education: {
    title: "Education",
    inProgress: "In progress",
    items: [
      {
        degree: "MBA in Software Engineering",
        institution: "FIAP",
        period: "In progress",
        description:
          "Advanced studies in software architecture, DevOps, cloud computing and enterprise systems, with a focus on modern architectural patterns, scalability and software quality.",
      },
      {
        degree: "Bachelor's degree in Information Systems",
        institution: "Estácio de Sá University · Espírito Santo, Brazil",
        period: "Completed in 2020",
        description:
          "Solid foundation in software architecture, object-oriented programming, databases and enterprise systems, with an emphasis on scalable design, performance and real-world project work.",
      },
    ],
  },
  contact: {
    title: "Get in touch",
    subtitle:
      "I'm always open to discussing new opportunities, interesting projects or collaborations.",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Espinho, Portugal",
    connect: "Connect with me",
    sendEmail: "Send an email",
  },
  footer: {
    rights: "All rights reserved.",
  },
};

export type Dictionary = typeof en;
