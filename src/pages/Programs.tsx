import { programs } from "../data/programs";
import ProgramCard from "../components/ui/ProgramCard";
import SectionTitle from "../components/ui/SectionTitle";

export default function ProgramsPage() {
  return (
    <section className="inner-page section">
      <div className="container">
        <SectionTitle eyebrow="FIND YOUR FOCUS" title="OUR PROGRAMS." description="Training options for every level and every ambition." />
        <div className="program-grid">
          {programs.map((program) => <ProgramCard key={program.id} program={program} />)}
        </div>
      </div>
    </section>
  );
}
