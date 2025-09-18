import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Mail, Github, Linkedin, Code2 } from "lucide-react";
import { useInView } from "react-intersection-observer";

const titles = [
  "Aspiring Software Engineer",
  "Full-Stack Developer",
  "AI Enthusiast",
  "Problem Solver"
];

export function Hero() {
  const [currentTitle, setCurrentTitle] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Create floating particles
  const particles = Array.from({ length: 50 }, (_, i) => (
    <div
      key={i}
      className="particle absolute rounded-full bg-white opacity-10"
      style={{
        left: `${Math.random() * 100}%`,
        width: `${Math.random() * 4 + 2}px`,
        height: `${Math.random() * 4 + 2}px`,
        animationDelay: `${Math.random() * 20}s`,
        animationDuration: `${Math.random() * 10 + 15}s`,
      }}
    />
  ));

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 hero-gradient">
        <div className="particles">{particles}</div>
      </div>

      {/* Hero Content */}
      <div
        ref={ref}
        className={`relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto transition-all duration-1000 ${
          inView ? "animate-fade-up" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Greeting */}
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-sm font-medium animate-bounce-in">
            👋 Hello, I'm
          </span>
        </div>

        {/* Name */}
        <h1 className="hero-title mb-6 animate-fade-in">
          Nathaniyelu Injamuri
        </h1>

        {/* Dynamic Title */}
        <div className="mb-8 relative h-16">
          <h2 className="hero-subtitle absolute inset-0 flex items-center justify-center transition-all duration-500 transform">
            {titles.map((title, index) => (
              <span
                key={title}
                className={`absolute transition-all duration-500 ${
                  index === currentTitle
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                {title}
              </span>
            ))}
          </h2>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in">
          Computer Science & Engineering graduate (2025) passionate about building innovative solutions 
          with cutting-edge technologies. Specializing in full-stack development and AI-powered applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-in-right">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-semibold"
          >
            <Download className="mr-2 h-5 w-5" />
            View Resume
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-semibold"
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact Me
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-16 animate-bounce-in">
          <a
            href="https://github.com/Nathaniyel"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass-card hover:bg-white/20 transition-all duration-300 hover:scale-110 group"
          >
            <Github className="h-6 w-6 text-white group-hover:text-primary-glow transition-colors" />
          </a>
          <a
            href="https://www.linkedin.com/in/nathaniyelu-injamuri-613719259/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass-card hover:bg-white/20 transition-all duration-300 hover:scale-110 group"
          >
            <Linkedin className="h-6 w-6 text-white group-hover:text-primary-glow transition-colors" />
          </a>
          <a
            href="https://leetcode.com/u/Nathaniye_l/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass-card hover:bg-white/20 transition-all duration-300 hover:scale-110 group"
          >
            <Code2 className="h-6 w-6 text-white group-hover:text-primary-glow transition-colors" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ArrowDown className="h-6 w-6 text-white/70 mx-auto" />
        </div>
      </div>
    </section>
  );
}