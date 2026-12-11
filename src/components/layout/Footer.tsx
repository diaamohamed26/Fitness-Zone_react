import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand">
              FITNESS<span>ZONE.</span>
            </Link>

            <p>
              Stronger every day. Better every version of you.
            </p>

            <div className="social-links">
              <a href="#instagram" aria-label="Instagram">IG</a>
              <a href="#facebook" aria-label="Facebook">FB</a>
              <a href="#youtube" aria-label="YouTube">YT</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link to="/about">About Us</Link>
            <Link to="/programs">Our Programs</Link>
            <Link to="/trainers">Our Trainers</Link>
            <Link to="/pricing">Membership</Link>
          </div>

          <div className="footer-column">
            <h4>Get in touch</h4>
            <a href="mailto:hello@fitnesszone.com">
              hello@fitnesszone.com
            </a>
            <a href="tel:+201000000000">
              +20 100 000 0000
            </a>
            <span>Cairo, Egypt</span>
          </div>

          <div className="footer-newsletter">
            <h4>Stay motivated.</h4>
            <p>Get fitness tips and updates.</p>
            <a
              href="mailto:hello@fitnesszone.com"
              className="newsletter-link"
            >
              Contact us <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Fitness-Zone. All rights reserved.
          </p>
          <p>Designed for a stronger you.</p>
        </div>
      </div>
    </footer>
  );
}
