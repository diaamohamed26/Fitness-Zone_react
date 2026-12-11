import { Star, Quote } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import SectionTitle from "../ui/SectionTitle";

export default function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <SectionTitle
          eyebrow="REAL PEOPLE. REAL RESULTS."
          title="THEIR JOURNEY. THEIR WORDS."
          centered
        />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <Quote className="quote-icon" size={34} />
              <div className="stars">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <p>"{item.text}"</p>
              <div className="testimonial-person">
                <div className="avatar">{item.name.charAt(0)}</div>
                <div><strong>{item.name}</strong><span>{item.role}</span></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
