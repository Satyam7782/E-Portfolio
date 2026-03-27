import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-glass-border py-8">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <a href="#home" className="font-display text-lg font-bold gradient-text">
        {"<Satyam />"}
      </a>
      <p className="text-muted-foreground text-sm flex items-center gap-1">
        © 2024 Satyam Kumar. Made with <Heart size={14} className="text-accent" /> All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
