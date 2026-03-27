import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, Rocket } from "lucide-react";

const timeline = [
  {
    year: "2020",
    title: "Started Coding Journey",
    desc: "Began learning HTML, CSS, and JavaScript. Built first personal website.",
    icon: GraduationCap,
  },
  {
    year: "2021",
    title: "First Freelance Project",
    desc: "Delivered an e-commerce site for a local business using React and Node.js.",
    icon: Briefcase,
  },
  {
    year: "2022",
    title: "Full Stack Certification",
    desc: "Completed advanced certifications in React, Python Django, and cloud technologies.",
    icon: Award,
  },
  {
    year: "2023",
    title: "Junior Developer Role",
    desc: "Joined a tech startup as a full stack developer, working on scalable SaaS products.",
    icon: Briefcase,
  },
  {
    year: "2024",
    title: "Open Source & Growth",
    desc: "Contributing to open-source projects and mentoring aspiring developers.",
    icon: Rocket,
  },
];

const JourneySection = () => (
  <section id="journey" className="py-24 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-accent text-sm tracking-widest uppercase mb-2">My path</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold">Journey & Experience</h2>
      </motion.div>

      <div className="max-w-3xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-purple via-accent to-transparent" />

        {timeline.map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className={`relative flex items-start gap-6 mb-12 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Dot */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background z-10 progress-glow" />

            <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8 md:ml-auto"}`}>
              <div className="glass-card p-5 rounded-xl hover:neon-border transition-all duration-300">
                <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                  <item.icon size={18} className="text-accent" />
                  <span className="text-accent font-mono text-sm font-bold">{item.year}</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default JourneySection;
