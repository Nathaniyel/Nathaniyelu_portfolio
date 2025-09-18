import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { useInView } from "react-intersection-observer";

const educationData = [
  {
    institution: "Kallam Haranadhareddy Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Guntur, Andhra Pradesh",
    period: "Sept 2021 – Apr 2025",
    cgpa: "7.97",
    icon: GraduationCap,
  },
  {
    institution: "Jayabharathi Junior College",
    degree: "Board of Intermediate Education",
    location: "Andhra Pradesh",
    period: "June 2019 – May 2021",
    cgpa: "8.39",
    icon: GraduationCap,
  },
  {
    institution: "St. Joseph's High School Rentachintala",
    degree: "Board of Secondary Education (BSEAP)",
    location: "Andhra Pradesh",
    period: "June 2018 – Apr 2019",
    cgpa: "8.7",
    icon: GraduationCap,
  },
];

export function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="py-20 bg-muted/30">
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
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm a Computer Science & Engineering graduate (2025) passionate about full-stack development, 
              AI agents, and problem-solving. With hands-on experience in modern web technologies and 
              automation tools, I'm dedicated to creating innovative solutions that make a difference.
            </p>
          </div>

          {/* Introduction Card */}
          <div className="mb-16">
            <Card className="card-gradient border-0 shadow-xl hover-lift">
              <CardContent className="p-8 text-center">
                <div className="max-w-4xl mx-auto">
                  <h3 className="text-2xl font-bold mb-4 text-gradient">
                    Passionate Developer & Problem Solver
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    My journey in software development started with curiosity about how technology can solve 
                    real-world problems. Through my academic projects and internships, I've developed expertise 
                    in full-stack development, particularly with the MERN stack, and have ventured into the 
                    exciting world of AI agents and workflow automation.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
                    <span className="px-4 py-2 bg-primary/10 text-primary rounded-full">
                      🎯 Problem Solver
                    </span>
                    <span className="px-4 py-2 bg-accent/10 text-accent rounded-full">
                      💡 Innovation Enthusiast
                    </span>
                    <span className="px-4 py-2 bg-secondary/50 text-secondary-foreground rounded-full">
                      🚀 Tech Explorer
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education Timeline */}
          <div>
            <h3 className="text-3xl font-bold text-center mb-12 text-gradient">
              Educational Journey
            </h3>
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <Card
                  key={index}
                  className={`card-gradient border-0 shadow-lg hover-lift transition-all duration-500 ${
                    inView ? "animate-slide-in-right" : "opacity-0 translate-x-8"
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-glow">
                          <edu.icon className="h-8 w-8 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h4 className="text-xl font-bold text-foreground">
                            {edu.institution}
                          </h4>
                          <div className="flex items-center text-muted-foreground mt-2 md:mt-0">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium">{edu.period}</span>
                          </div>
                        </div>
                        
                        <p className="text-primary font-semibold mb-2">{edu.degree}</p>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          <div className="flex items-center text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span className="text-sm">{edu.location}</span>
                          </div>
                          <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                            CGPA: {edu.cgpa}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}