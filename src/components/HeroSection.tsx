import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, Mail } from "lucide-react";
import ProfileImage from "../assets/Profile.jpg";

const roles = ["Full Stack Developer", "UI/UX Enthusiast", "Problem Solver", "Tech Explorer"];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-neon-purple/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: "3s" }} />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-medium mb-4 tracking-widest uppercase text-sm">Welcome to my portfolio</p>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            Hi, I'm{" "}
            <span className="gradient-text">Satyam Kumar</span>
          </h1>

          <div className="h-12 md:h-16 flex items-center justify-center mb-8">
            <span className="font-display text-2xl md:text-4xl text-muted-foreground">
              {displayed}
            </span>
            <span className="w-[3px] h-8 md:h-10 bg-accent ml-1 animate-typing-cursor" />
          </div>

          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 text-balance">
            Building scalable and modern web applications with passion for clean code and exceptional user experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-purple to-accent font-semibold transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--neon-purple)/0.4)] hover:scale-105 text-primary-foreground"
            >
              <ExternalLink size={18} />
              View Projects
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-glass-border font-semibold transition-all duration-300 hover:bg-secondary hover:scale-105 text-foreground"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-12 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-accent rounded-2xl blur-2xl opacity-30 animate-pulse" />
              <img
                src={ProfileImage}
                alt="Profile"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl border-2 border-accent/20"
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-accent transition-colors">
            <ArrowDown size={24} className="animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
