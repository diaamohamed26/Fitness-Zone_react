import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-content">
        <span className="eyebrow">THIS IS YOUR MOMENT</span>
        <h2>STOP WAITING.<br /><span>START TRANSFORMING.</span></h2>
        <p>Your strongest version is waiting. Let's build it together.</p>
        <Link to="/contact" className="btn btn-primary">
          Join Fitness-Zone <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
