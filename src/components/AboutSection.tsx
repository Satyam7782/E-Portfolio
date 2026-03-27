import { motion } from "framer-motion";
import { Code2, Palette, Rocket } from "lucide-react";
import profileImg from "@/assets/profile1.jpg";

const highlights = [
  { icon: Code2, title: "Clean Code", desc: "Writing maintainable, scalable solutions" },
  { icon: Palette, title: "UI/UX Focus", desc: "Crafting intuitive user experiences" },
  { icon: Rocket, title: "Performance", desc: "Optimizing for speed and efficiency" },
];

const AboutSection = () => (
  <section id="about" className="py-24 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-accent text-sm tracking-widest uppercase mb-2">Get to know me</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold">About Me</h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-br from-neon-purple to-accent rounded-2xl blur-lg opacity-40" />
            <img
              src={profileImg}
              alt="Satyam Kumar - Full Stack Developer"
              width={400}
              height={400}
              className="relative rounded-2xl w-80 h-80 object-cover border-2 border-glass-border"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            Hi, I'm Satyam. I'm a B.Tech student and application developer passionate about building dynamic, full-stack web applications.
            I specialize in creating end-to-end solutions using React, Node.js, and Python Django, with a strong
            focus on performance, scalability, and beautiful user interfaces.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            I am developing my Project Management skills while studying at Malla Reddy University. Through academic projects, team collaborations, and real-time assignments, I am gaining hands-on experience in planning, organizing, and executing tasks within deadlines.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="glass-card p-4 rounded-xl text-center group hover:neon-border transition-all duration-300"
              >
                <item.icon className="w-8 h-8 text-accent mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="font-display font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-muted-foreground text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
