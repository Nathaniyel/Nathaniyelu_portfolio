import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Code2, 
  Database, 
  Globe, 
  Cpu, 
  GitBranch, 
  Smartphone,
  Brain,
  Settings
} from "lucide-react";
import { useInView } from "react-intersection-observer";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "from-blue-500 to-purple-600",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "Objective-C", level: 75 },
      { name: "SQL", level: 80 },
      { name: "HTML", level: 92 },
      { name: "CSS", level: 90 },
    ]
  },
  {
    title: "Technologies & Tools",
    icon: Settings,
    color: "from-green-500 to-teal-600",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "REST API", level: 85 },
    ]
  },
  {
    title: "AI & Automation",
    icon: Brain,
    color: "from-purple-500 to-pink-600",
    skills: [
      { name: "AI Agents", level: 85 },
      { name: "n8n", level: 80 },
      { name: "Workflow Automation", level: 82 },
      { name: "OCR (Pytesseract)", level: 75 },
      { name: "Text-to-Speech", level: 78 },
    ]
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    color: "from-orange-500 to-red-600",
    skills: [
      { name: "Data Structures", level: 88 },
      { name: "Algorithms", level: 85 },
      { name: "OOP", level: 90 },
      { name: "Computer Networks", level: 80 },
      { name: "Database Design", level: 82 },
    ]
  }
];

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [animatedSkills, setAnimatedSkills] = useState<{[key: string]: boolean}>({});

  useEffect(() => {
    if (inView) {
      // Animate skill bars with delay
      skillCategories.forEach((category, categoryIndex) => {
        category.skills.forEach((skill, skillIndex) => {
          setTimeout(() => {
            setAnimatedSkills(prev => ({
              ...prev,
              [`${categoryIndex}-${skillIndex}`]: true
            }));
          }, (categoryIndex * 200) + (skillIndex * 100));
        });
      });
    }
  }, [inView]);

  return (
    <section id="skills" className="py-20 bg-background">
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
              Technical Skills
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and proficiency levels 
              across various programming languages, frameworks, and tools.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <Card
                key={category.title}
                className={`card-gradient border-0 shadow-xl hover-lift transition-all duration-500 ${
                  inView ? "animate-bounce-in" : "opacity-0 scale-95"
                }`}
                style={{ animationDelay: `${categoryIndex * 200}ms` }}
              >
                <CardContent className="p-8">
                  {/* Category Header */}
                  <div className="flex items-center mb-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mr-4 shadow-lg`}>
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => {
                      const isAnimated = animatedSkills[`${categoryIndex}-${skillIndex}`];
                      return (
                        <div key={skill.name} className="group">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-sm font-semibold text-muted-foreground">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                            <div
                              className={`skill-bar h-full transition-all duration-1000 ease-out ${
                                isAnimated ? '' : 'w-0'
                              }`}
                              style={{
                                width: isAnimated ? `${skill.level}%` : '0%',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements Banner */}
          <Card className="card-gradient border-0 shadow-xl">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gradient mb-6">
                Problem Solving Achievements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">400+</div>
                  <p className="text-muted-foreground">LeetCode Problems</p>
                  <Badge variant="secondary" className="mt-2">Solved</Badge>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">100+</div>
                  <p className="text-muted-foreground">HackerRank Problems</p>
                  <Badge variant="secondary" className="mt-2">Completed</Badge>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-glow mb-2">5+</div>
                  <p className="text-muted-foreground">Competitive Wins</p>
                  <Badge variant="secondary" className="mt-2">Achieved</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}