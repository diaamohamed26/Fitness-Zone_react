import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";

const benefits = [
  "Certified professional trainers",
  "Modern premium gym equipment",
  "Personalized fitness programs",
  "Supportive fitness community",
];

export default function AboutPreview() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85"
            alt="Modern Fitness-Zone gym"
            loading="lazy"
          />
          <div className="about-experience">
            <strong>10<span>+</span></strong>
            <small>YEARS OF<br />EXCELLENCE</small>
          </div>
        </motion.div>

        <div className="about-copy">
          <SectionTitle
            eyebrow="MORE THAN A GYM"
            title="WE BUILD STRONGER LIVES."
            description="Fitness is not just about how you look. It's about how you feel, how you grow and what you believe you can achieve."
          />

          <p className="about-description">
            At Fitness-Zone, we combine expert coaching, world-class
            equipment and a positive environment to help you reach
            your personal goals.
          </p>

          <div className="benefits-list">
            {benefits.map((benefit) => (
              <div key={benefit}>
                <CheckCircle2 size={19} />
                {benefit}
              </div>
            ))}
          </div>

          <Link to="/about" className="btn btn-primary">
            Discover Our Story <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
