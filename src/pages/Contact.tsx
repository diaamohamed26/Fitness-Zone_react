import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="inner-page section contact-section" id="contact">
      <div className="container">
        <SectionTitle
          eyebrow="LET'S GET STARTED"
          title="YOUR NEXT CHAPTER STARTS HERE."
          description="Have questions or ready to join? Send us a message."
        />
        <div className="contact-grid">
          <div className="contact-info">
            <div><MapPin /><span><strong>Our Location</strong>Cairo, Egypt</span></div>
            <div><Phone /><span><strong>Call Us</strong>+20 100 000 0000</span></div>
            <div><Mail /><span><strong>Email Us</strong>hello@fitnesszone.com</span></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Full Name<input required placeholder="Your name" /></label>
            <label>Email Address<input type="email" required placeholder="you@example.com" /></label>
            <label>Phone Number<input type="tel" placeholder="+20" /></label>
            <label>Your Message<textarea required rows={5} placeholder="Tell us about your fitness goals..." /></label>
            <button type="submit" className="btn btn-primary">
              Send Message <Send size={17} />
            </button>
            {submitted && <p className="form-success">Thank you! Your message has been captured in this demo.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
