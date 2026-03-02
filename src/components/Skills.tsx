import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { motion } from "motion/react";
import {
  Code2,
  Database,
  Cloud,
  Boxes,
  GitBranch,
  Users,
  MessageSquare,
  Lightbulb,
  Target,
} from "lucide-react";

export function Skills() {
  const technicalSkills = [
    { name: "Java 21", icon: Code2 },
    { name: "Spring Boot", icon: Code2 },
    { name: "Angular 21", icon: Code2 },
    { name: "Docker", icon: Boxes },
    { name: "Kubernetes", icon: Boxes },
    { name: "AWS", icon: Cloud },
    { name: "Azure", icon: Cloud },
    { name: "MySQL", icon: Database },
    { name: "Hibernate", icon: Database },
    { name: "Maven", icon: GitBranch },
    { name: "Liquibase", icon: Database },
    { name: "Microservices", icon: Boxes },
  ];

  const softSkills = [
    { name: "Leadership", icon: Users },
    { name: "Team Mentoring", icon: Users },
    { name: "Communication", icon: MessageSquare },
    { name: "Problem Solving", icon: Lightbulb },
    { name: "Adaptability", icon: Target },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#1a1a2e] mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 border-gray-200 hover:border-teal-500 hover:shadow-xl transition-all duration-300 h-full">
              <h3 className="text-[#1a1a2e] mb-6 flex items-center gap-2">
                <Code2 className="w-6 h-6 text-teal-500" />
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {technicalSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.05 * index }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Badge
                      variant="secondary"
                      className="px-4 py-2 bg-teal-50 text-teal-700 hover:bg-teal-100 flex items-center gap-2 cursor-default"
                    >
                      <skill.icon className="w-4 h-4" />
                      {skill.name}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="p-8 border-gray-200 hover:border-teal-500 hover:shadow-xl transition-all duration-300 h-full">
              <h3 className="text-[#1a1a2e] mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-teal-500" />
                Soft Skills
              </h3>
              <div className="space-y-4">
                {softSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <skill.icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <span className="text-gray-700">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
