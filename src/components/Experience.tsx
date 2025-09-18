import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building, Briefcase } from "lucide-react";
import { useInView } from "react-intersection-observer";

const experiences = [
  {
    title: "AI Agent Developer",
    company: "Freelance/Projects",
    type: "Freelance",
    location: "Remote",
    period: "Jan 2025 – Present",
    description: [
      "Designed and deployed intelligent agents using n8n for workflow automation",
      "Created AI agents like automatic email sender, WhatsApp auto-reply bot, resume scanner, and automated rejection email sender",
      "Implemented sophisticated automation workflows that improved efficiency by 70%",
      "Developed custom integrations between multiple platforms and services"
    ],
    technologies: ["AI Agents", "n8n", "Workflow Automation", "API Integration", "Python"],
    icon: Building,
    color: "from-purple-500 to-pink-600"
  },
  {
    title: "Web Development Intern (MERN Stack)",
    company: "AICTE",
    type: "Internship",
    location: "Remote",
    period: "July 2024 – Sep 2024",
    description: [
      "Built responsive full-stack web applications using MongoDB, Express.js, React.js, and Node.js",
      "Optimized application performance by implementing efficient state management and reusable components",
      "Improved load time and maintainability through modern development practices",
      "Developed RESTful APIs and modern UI with React and Tailwind CSS"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API"],
    icon: Briefcase,
    color: "from-blue-500 to-cyan-600"
  }
];

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            inView ? "animate-fade-up" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
              Professional Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My journey in software development through internships and freelance projects, 
              where I've gained hands-on experience with modern technologies and real-world applications.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className={`card-gradient border-0 shadow-xl hover-lift transition-all duration-500 ${
                  inView ? "animate-slide-in-right" : "opacity-0 translate-x-8"
                }`}
                style={{ animationDelay: `${index * 300}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Icon and Timeline */}
                    <div className="flex-shrink-0 relative">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center shadow-glow`}>
                        <exp.icon className="h-8 w-8 text-white" />
                      </div>
                      {index < experiences.length - 1 && (
                        <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-primary to-transparent" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">
                            {exp.title}
                          </h3>
                          <div className="flex items-center text-primary font-semibold mb-2">
                            <Building className="h-4 w-4 mr-2" />
                            {exp.company}
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 md:text-right">
                          <Badge variant="secondary" className="w-fit">
                            {exp.type}
                          </Badge>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <Calendar className="h-4 w-4 mr-2" />
                            {exp.period}
                          </div>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <MapPin className="h-4 w-4 mr-2" />
                            {exp.location}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="mb-6">
                        <ul className="space-y-2">
                          {exp.description.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start">
                              <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-muted-foreground leading-relaxed">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">
                          Technologies Used:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, techIndex) => (
                            <Badge
                              key={techIndex}
                              variant="outline"
                              className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="card-gradient border-0 shadow-xl inline-block">
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  Looking for opportunities to contribute to innovative projects
                </p>
                <Badge variant="outline" className="bg-primary text-primary-foreground">
                  Open to Work
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}