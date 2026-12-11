import { trainers } from "../data/trainers";
import TrainerCard from "../components/ui/TrainerCard";
import SectionTitle from "../components/ui/SectionTitle";

export default function TrainersPage() {
  return (
    <section className="inner-page section">
      <div className="container">
        <SectionTitle eyebrow="EXPERT GUIDANCE" title="MEET THE TEAM." description="Get motivated and supported by experienced fitness professionals." />
        <div className="trainer-grid">
          {trainers.map((trainer) => <TrainerCard key={trainer.id} trainer={trainer} />)}
        </div>
      </div>
    </section>
  );
}
