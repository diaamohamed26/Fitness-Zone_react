import { motion } from "framer-motion";
import { ArrowUpRight, Play, MoveDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow"><span className="live-dot" /> YOUR FITNESS JOURNEY STARTS HERE</span>
          <h1>
            BUILD YOUR
            <br />
            <span>STRONGER</span>
            <br />
            SELF.
          </h1>
          <p>
            No shortcuts. No excuses. Just dedication, expert coaching
            and a community that pushes you to become your best.
          </p>
          <div className="hero-actions">
            <Link to="/pricing" className="btn btn-primary">
              Start Your Journey <ArrowUpRight size={19} />
            </Link>
            <Link to="/programs" className="hero-video-link">
              <span><Play size={17} fill="currentColor" /></span>
              Explore Programs
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom container">
        <div><strong>01</strong><span> / 03 — TRANSFORM YOURSELF</span></div>
        <a href="#about">SCROLL TO EXPLORE <MoveDown size={16} /></a>
      </div>
      <div className="hero-side-text">TRAIN HARDER. LIVE STRONGER.</div>
    </section>
  );
}
