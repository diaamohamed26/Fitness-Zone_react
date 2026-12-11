import SectionTitle from "../components/ui/SectionTitle";

export default function About() {
  return (
    <section className="inner-page section">
      <div className="container">
        <SectionTitle
          eyebrow="OUR STORY"
          title="MORE THAN A FITNESS CLUB."
          description="Fitness-Zone is a community built around movement, progress and a stronger lifestyle."
        />
        <div className="inner-image">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
            alt="Fitness gym"
          />
        </div>
        <p className="inner-copy">
          Our mission is to create an environment where everyone can work
          toward their goals with professional support, quality equipment
          and a community that believes in progress.
        </p>
      </div>
    </section>
  );
}
