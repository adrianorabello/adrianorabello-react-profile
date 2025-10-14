import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { ExternalLink, Apple, ShoppingBag, Building2 } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Alpha Nutri App",
      description:
        "MBA capstone project connecting nutritionists with healthy meal providers. Built a comprehensive platform enabling seamless communication, meal planning, and order management with real-time updates and personalized recommendations.",
      icon: Apple,
      technologies: ["Java", "Spring Boot", "Angular", "AWS", "PostgreSQL"],
      color: "from-green-500 to-teal-500",
    },
    {
      title: "Auto Parts Digital Platform",
      description:
        "Led digital transformation initiative for a major retail business. Developed a modern e-commerce platform with inventory management, real-time order tracking, and integrated payment systems, resulting in 40% increase in online sales.",
      icon: ShoppingBag,
      technologies: ["Microservices", "Docker", "Kubernetes", "Azure", "React"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Financial Platform at Capgemini",
      description:
        "Architected and implemented a scalable microservice-based system integrating complex banking operations. Designed event-driven architecture handling millions of transactions daily with high availability and security compliance.",
      icon: Building2,
      technologies: ["Java", "Spring Boot", "AWS", "Kafka", "Angular"],
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#1a1a2e] mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
            >
              <Card className="p-6 border-gray-200 hover:border-teal-500 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                {/* Icon with gradient background */}
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <project.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-[#1a1a2e] mb-3 flex items-center justify-between">
                  {project.title}
                  <ExternalLink className="w-5 h-5 text-gray-400 hover:text-teal-500 transition-colors cursor-pointer" />
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-4 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="bg-gray-100 text-gray-700 hover:bg-gray-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
