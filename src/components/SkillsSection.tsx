import { motion } from "framer-motion";

const skills = [
  { name: "HTML", level: 95, icon: "🌐" },
  { name: "CSS", level: 90, icon: "🎨" },
  { name: "JavaScript", level: 92, icon: "⚡" },
  { name: "React", level: 88, icon: "⚛️" },
  { name: "Node.js", level: 85, icon: "🟢" },
  { name: "Python Django", level: 80, icon: "🐍" },
  { name: "MySQL", level: 82, icon: "🗄️" },
  { name: "C++", level: 86, icon: "📘" },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 relative">
    <div className="absolute top-1/2 left-0 w-72 h-72 bg-neon-purple/5 rounded-full blur-[120px]" />

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-accent text-sm tracking-widest uppercase mb-2">What I work with</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold">Skills & Technologies</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-5 rounded-xl group hover:neon-border transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{skill.icon}</span>
                <span className="font-display font-semibold">{skill.name}</span>
              </div>
              <span className="text-accent font-mono text-sm">{skill.level}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-neon-purple to-accent progress-glow"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
