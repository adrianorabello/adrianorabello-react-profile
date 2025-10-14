import { Briefcase } from "lucide-react";
import { Card } from "./ui/card";
import { motion } from "motion/react";

export function Experience() {
  const experiences = [
    {
      title: "Senior Software Engineer",
      company: "Capgemini",
      period: "2022 – 2025",
      description:
        "Led digital transformation initiatives in large financial projects, implementing scalable microservices using Java, Spring Boot, and Angular. Architected cloud-native solutions on AWS, mentored junior developers, and drove adoption of best practices in software design and testing.",
      color: "teal",
    },
    {
      title: "Software Consultant",
      company: "Self-employed",
      period: "2020 – 2022",
      description:
        "Delivered custom software solutions for public and private organizations, focusing on performance optimization and DevOps automation. Provided technical leadership and architectural guidance for multiple concurrent projects, ensuring high-quality deliverables and client satisfaction.",
      color: "blue",
    },
    {
      title: "Software Developer",
      company: "Military Fire Department",
      period: "2017 – 2020",
      description:
        "Contributed to internal systems using Java/Spring MVC, improving operational efficiency and system reliability. Developed features for mission-critical applications, participated in code reviews, and collaborated with cross-functional teams to deliver robust solutions.",
      color: "indigo",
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
              className={`mb-12 flex flex-col md:flex-row gap-6 items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
         <div
            className={`w-full md:w-[calc(50%-2rem)] ${
              index % 2 === 0 ? "md:text-left" : "md:text-left"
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
