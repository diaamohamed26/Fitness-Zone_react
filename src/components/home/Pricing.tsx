import { Check, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { plans } from "../../data/pricing";
import SectionTitle from "../ui/SectionTitle";

export default function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <SectionTitle
          eyebrow="INVEST IN YOURSELF"
          title="YOUR GOALS. YOUR PLAN."
          description="Choose the membership that fits your ambition. Start today and build a better tomorrow."
          centered
        />
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              className={`price-card ${plan.featured ? "featured" : ""}`}
              key={plan.id}
            >
              {plan.featured && <span className="popular-label">MOST POPULAR</span>}
              <h3>{plan.name}</h3>
              <p className="price-description">Membership plan</p>
              <div className="price">
                <span>EGP</span> {plan.price.toLocaleString("en-EG")}
                <small> / {plan.period}</small>
              </div>
              <div className="price-divider" />
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}><Check size={17} /> {feature}</li>
                ))}
              </ul>
              <Link to="/contact" className={`btn ${plan.featured ? "btn-primary" : "btn-outline"}`}>
                Choose Plan <ArrowUpRight size={18} />
              </Link>
            </article>
          ))}
        </div>
        <p className="pricing-note">* Prices are sample values and can be customized for your gym.</p>
      </div>
    </section>
  );
}
