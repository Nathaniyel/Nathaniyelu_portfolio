import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Medal, Star, Code, FileText } from "lucide-react";
import { useInView } from "react-intersection-observer";

const achievements = [
  {
    title: "1st Place - Codetantra Coding Hackathon",
    year: "2025",
    category: "Competitive Programming",
    description: "Secured first position in a competitive coding hackathon, demonstrating exceptional problem-solving skills and algorithmic thinking.",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500",
    badge: "Winner"
  },
  {
    title: "Winner - Codesprint Challenge",
    year: "2025",
    category: "Sprint Coding",
    description: "Won the Codesprint Challenge by solving complex programming problems under time constraints with optimal solutions.",
    icon: Award,
    color: "from-green-500 to-emerald-600",
    badge: "1st Place"
  },
  {
    title: "Runner-up - Codecipher Competition",
    year: "2024",
    category: "Algorithmic Programming",
    description: "Achieved second position in the Codecipher competition, showcasing strong competitive programming abilities.",
    icon: Medal,
    color: "from-blue-500 to-cyan-600",
    badge: "2nd Place"
  },
  {
    title: "3rd Place - CodeKaze Challenge",
    year: "2023",
    category: "Coding Ninjas",
    description: "Secured third position in the CodeKaze Coding Challenge by Coding Ninjas, competing against hundreds of participants.",
    icon: Star,
    color: "from-purple-500 to-pink-600",
    badge: "3rd Place"
  }
];

const certifications = [
  {
    title: "Python Programming Certification",
    issuer: "NPTEL",
    year: "2023",
    icon: Code,
    color: "from-blue-600 to-blue-800"
  },
  {
    title: "Salesforce Trailhead Virtual Internship",
    issuer: "Salesforce",
    year: "2023",
    icon: FileText,
    color: "from-blue-400 to-blue-600"
  },
  {
    title: "Cisco Networking Essentials Certificate",
    issuer: "Cisco",
    year: "2024",
    icon: FileText,
    color: "from-green-600 to-green-800"
  }
];

const problemSolvingStats = [
  {
    platform: "LeetCode",
    count: "400+",
    description: "Problems Solved",
    color: "from-orange-500 to-red-600",
    icon: Code
  },
  {
    platform: "HackerRank",
    count: "100+",
    description: "Challenges Completed",
    color: "from-green-500 to-green-700",
    icon: Star
  }
];

export function Achievements() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="achievements" className="py-20 bg-muted/30">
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
              Achievements & Recognition
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A collection of my competitive programming victories, certifications, 
              and problem-solving milestones that demonstrate my commitment to excellence.
            </p>
          </div>

          {/* Competitive Programming Achievements */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12 text-gradient">
              Competitive Programming Wins
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className={`card-gradient border-0 shadow-xl hover-lift transition-all duration-500 ${
                    inView ? "animate-bounce-in" : "opacity-0 scale-95"
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${achievement.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                        <achievement.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-foreground text-lg leading-tight">
                              {achievement.title}
                            </h4>
                            <p className="text-muted-foreground text-sm">
                              {achievement.category} • {achievement.year}
                            </p>
                          </div>
                          <Badge variant="secondary" className="ml-2 flex-shrink-0">
                            {achievement.badge}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Problem Solving Statistics */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12 text-gradient">
              Problem Solving Statistics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {problemSolvingStats.map((stat, index) => (
                <Card
                  key={index}
                  className={`card-gradient border-0 shadow-xl hover-lift text-center transition-all duration-500 ${
                    inView ? "animate-fade-up" : "opacity-0 translate-y-8"
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-glow`}>
                      <stat.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">{stat.count}</div>
                    <div className="text-xl font-semibold text-foreground mb-1">{stat.platform}</div>
                    <div className="text-muted-foreground">{stat.description}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-3xl font-bold text-center mb-12 text-gradient">
              Professional Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <Card
                  key={index}
                  className={`card-gradient border-0 shadow-xl hover-lift transition-all duration-500 ${
                    inView ? "animate-slide-in-right" : "opacity-0 translate-x-8"
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r ${cert.color} flex items-center justify-center shadow-lg`}>
                      <cert.icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-foreground mb-2 leading-tight">
                      {cert.title}
                    </h4>
                    <p className="text-muted-foreground text-sm mb-2">
                      {cert.issuer}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {cert.year}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Summary Card */}
          <div className="mt-16">
            <Card className="card-gradient border-0 shadow-xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold text-gradient mb-4">
                  Continuous Learning & Growth
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  These achievements reflect my dedication to continuous learning, competitive programming, 
                  and staying updated with the latest technologies. I believe in pushing boundaries and 
                  challenging myself to grow as a developer.
                </p>
                <div className="flex justify-center mt-6">
                  <Badge variant="secondary" className="px-6 py-2">
                    Always Learning • Always Growing
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}