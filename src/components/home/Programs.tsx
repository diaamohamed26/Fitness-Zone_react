import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { programs } from "../../data/programs";
import SectionTitle from "../ui/SectionTitle";
import ProgramCard from "../ui/ProgramCard";

export default function Programs() {
  return (
    <section className="section programs-section" id="programs">
      <div className="container">
        <div className="section-heading-row">
          <SectionTitle
            eyebrow="WHAT WE OFFER"
            title="TRAIN WITH PURPOSE."
            description="Find your focus. Choose your challenge. Get results with programs designed around your goals."
          />
          <Link to="/programs" className="text-link desktop-link">
            All Programs <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="program-grid">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
