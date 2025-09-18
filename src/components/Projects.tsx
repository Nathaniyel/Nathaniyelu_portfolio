import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Play, Database, Globe, Smartphone } from "lucide-react";
import { useInView } from "react-intersection-observer";

const projects = [
  {
    title: "MovieMate",
    subtitle: "Online Movie Ticket Booking System",
    description: "A comprehensive full-stack platform for online movie ticket booking with user authentication, seat selection, and food ordering capabilities. Features a modern, responsive design with real-time seat availability and secure payment processing.",
    features: [
      "User authentication and authorization",
      "Interactive seat selection interface",
      "Food ordering system integration",
      "Real-time booking updates",
      "Responsive design for all devices",
      "Secure payment gateway integration"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
    githubUrl: "https://github.com/Nathaniyelu/MovieMate",
    liveUrl: "#", // Add actual URL when available
    icon: Globe,
    color: "from-blue-500 to-purple-600",
    image: "/api/placeholder/600/300" // We'll generate this
  },
  {
    title: "Image-to-Telugu Voice Generator",
    subtitle: "OCR + Text-to-Speech Accessibility Tool",
    description: "An innovative OCR-based application that extracts text from images and generates Telugu speech output, specifically designed to improve accessibility for visually impaired users. Uses advanced text recognition and natural language processing.",
    features: [
      "Advanced OCR text extraction",
      "Telugu language text-to-speech conversion",
      "Support for multiple image formats",
      "Accessibility-focused design",
      "Real-time processing",
      "Voice customization options"
    ],
    technologies: ["Python", "Pytesseract", "Google Translate API", "gTTS", "OpenCV", "Tkinter"],
    githubUrl: "https://github.com/nathaniyelu", // Add actual repo URL
    liveUrl: "#",
    icon: Smartphone,
    color: "from-green-500 to-teal-600",
    image: "/api/placeholder/600/300"
  },
  {
    title: "AI Workflow Automation Suite",
    subtitle: "Intelligent Agent Collection",
    description: "A collection of AI-powered automation agents designed to streamline various business processes. Includes WhatsApp auto-reply bot, resume scanner, automated email systems, and rejection email automation.",
    features: [
      "WhatsApp auto-reply bot with NLP",
      "Intelligent resume scanning and parsing",
      "Automated email sender with templates",
      "Rejection email automation system",
      "Workflow management dashboard",
      "Custom integration capabilities"
    ],
    technologies: ["n8n", "Python", "AI APIs", "Webhook Integration", "Natural Language Processing"],
    githubUrl: "https://github.com/nathaniyelu",
    liveUrl: "#",
    icon: Database,
    color: "from-purple-500 to-pink-600",
    image: "/api/placeholder/600/300"
  }
];

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="projects" className="py-20 bg-background">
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
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of my development work, featuring full-stack applications, 
              AI-powered tools, and innovative solutions to real-world problems.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card
                key={index}
                className={`card-gradient border-0 shadow-xl hover-lift overflow-hidden transition-all duration-500 ${
                  inView ? "animate-bounce-in" : "opacity-0 scale-95"
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-0">
                  <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} min-h-[500px]`}>
                    {/* Project Image/Icon */}
                    <div className="lg:w-1/2 relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                      <div className={`w-32 h-32 rounded-full bg-gradient-to-r ${project.color} flex items-center justify-center shadow-2xl animate-float`}>
                        <project.icon className="h-16 w-16 text-white" />
                      </div>
                      {/* Decorative elements */}
                      <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
                      <div className="absolute bottom-8 left-8 w-16 h-16 bg-primary/20 rounded-full blur-lg" />
                    </div>

                    {/* Project Content */}
                    <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                      <div className="mb-6">
                        <h3 className="text-3xl font-bold text-foreground mb-2">
                          {project.title}
                        </h3>
                        <p className="text-primary font-semibold text-lg mb-4">
                          {project.subtitle}
                        </p>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {project.description}
                        </p>
                      </div>

                      {/* Key Features */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {project.features.slice(0, 4).map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                              <span className="text-muted-foreground text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mb-8">
                        <h4 className="font-semibold text-foreground mb-3">Built with:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge
                              key={techIndex}
                              variant="secondary"
                              className="hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                          size="lg"
                          className="bg-gradient-to-r from-primary to-accent hover:from-primary-glow hover:to-accent shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          asChild
                        >
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-5 w-5" />
                            View Code
                          </a>
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          asChild
                        >
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-5 w-5" />
                            Live Demo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* More Projects CTA */}
          <div className="text-center mt-16">
            <Card className="card-gradient border-0 shadow-xl inline-block">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gradient mb-4">
                  Interested in seeing more projects?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Check out my GitHub profile for additional projects and contributions
                </p>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  asChild
                >
                  <a href="https://github.com/nathaniyelu" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" />
                    View All Projects
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}