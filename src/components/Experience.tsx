import { Briefcase } from "lucide-react";
import { Card } from "./ui/card";
import { motion } from "motion/react";

export function Experience() {
  const experiences = [
    {
      title: "Senior Full Stack Engineer",
      company: "Randstad Digital (Germany)",
      period: "Oct 2025 – Present",
      description:
        "Contributing to a high-performance global engineering team at Randstad Digital. Architecting and implementing cutting-edge enterprise solutions using Angular 21 and Java 21. Driving software excellence through modern architectural patterns, distributed systems design, and collaborative innovation across international borders.",
      color: "teal",
    },
    {
      title: "Senior Software Engineer",
      company: "Capgemini",
      period: "2022 – 2025",
      description:
        "Led critical digital transformation initiatives for major financial institutions. Architected and deployed scalable microservices architectures using Spring Boot and Angular on AWS. Mentored engineering teams, established CI/CD best practices, and improved system reliability through robust design patterns.",
      color: "blue",
    },
    {
      title: "Software Consultant",
      company: "Self-employed",
      period: "2020 – 2022",
      description:
        "Provided high-level technical consultancy and custom software solutions for diverse public and private sector clients. Engineered performance-critical applications, automated DevOps workflows, and provided architectural guidance to ensure high-quality, scalable product delivery.",
      color: "indigo",
    },
    {
      title: "Software Developer",
      company: "Military Fire Department",
      period: "2017 – 2020",
      description:
        "Developed mission-critical internal systems using Java/Spring MVC, significantly enhancing operational response times and data integrity. Collaborated in cross-functional teams to modernize legacy systems and implement secure, efficient enterprise features.",
      color: "teal",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#1a1a2e] mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal-200 transform -translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`mb-12 flex flex-col md:flex-row gap-6 items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
            >
              {/* Content */}
              <div
                className={`w-full md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:text-left" : "md:text-left"
                  }`}
              >
                <Card className="p-6 border-gray-200 hover:border-teal-500 hover:shadow-xl transition-all duration-300">
                  <div className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full mb-3">
                    {exp.period}
                  </div>
                  <h3 className="text-[#1a1a2e] mb-2">{exp.title}</h3>
                  <div className="text-teal-600 mb-3">{exp.company}</div>
                  <p className="text-gray-600 text-justify leading-relaxed">
                    {exp.description}
                  </p>
                </Card>
              </div>

              {/* Timeline dot */}
              <div className="hidden md:flex w-16 h-16 bg-teal-500 rounded-full items-center justify-center shadow-lg z-10 flex-shrink-0">
                <Briefcase className="w-8 h-8 text-white" />
              </div>

              {/* Spacer */}
              <div className="hidden md:block w-[calc(50%-2rem)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
