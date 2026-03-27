import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import project from "@/assets/project.jpg";

const projects = [
  {
    title: "ChatZone",
    desc: "Professional group chat rooms with instant secure real-time collaboration.",
    tech: ["React", "Node.js", "Socket.io", "Vercel"],
    image: project,
    live: "https://chatzone-nine.vercel.app/",
    github: "https://github.com/Satyam7782",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative">
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px]" />

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-accent text-sm tracking-widest uppercase mb-2">My work</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold">Featured Projects</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="glass-card rounded-xl overflow-hidden group hover:neon-border transition-all duration-500"
          >
            <div className="relative overflow-hidden h-48">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                width={768}
                height={512}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
            </div>

            <div className="p-6">
              <h3 className="font-display text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.desc}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-secondary text-accent font-mono">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.live}
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-foreground transition-colors"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
                <a
                  href={project.github}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
