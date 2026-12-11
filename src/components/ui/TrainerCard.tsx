import { Dumbbell, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Trainer } from "../../types";

interface TrainerCardProps {
  trainer: Trainer;
}

export default function TrainerCard({
  trainer,
}: TrainerCardProps) {
  return (
    <motion.article
      className="trainer-card"
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
    >
      <div className="trainer-image">
        <img
          src={`https://images.unsplash.com/${trainer.image}?auto=format&fit=crop&w=700&q=85`}
          alt={trainer.name}
          loading="lazy"
        />

        <a
          href="/contact"
          aria-label={`Contact ${trainer.name}`}
        >
          <ArrowUpRight />
        </a>
      </div>

      <div className="trainer-info">
        <div>
          <h3>{trainer.name}</h3>
          <p>{trainer.role}</p>
          <span>{trainer.specialty}</span>
        </div>

        <Dumbbell size={21} />
      </div>
    </motion.article>
  );
}
