import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Program } from "../../types";

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <motion.article
      className="program-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="program-image"
        style={{
          backgroundImage: `url(https://images.unsplash.com/${program.image}?auto=format&fit=crop&w=900&q=85)`,
        }}
      >
        <span className="program-number">{program.number}</span>
        <span className="program-duration">{program.duration}</span>
      </div>
      <div className="program-content">
        <span className="program-level">{program.level}</span>
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <a href="/programs" className="text-link">
          Explore program <ArrowUpRight size={17} />
        </a>
      </div>
    </motion.article>
  );
}
