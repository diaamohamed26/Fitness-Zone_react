import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { trainers } from "../../data/trainers";
import SectionTitle from "../ui/SectionTitle";
import TrainerCard from "../ui/TrainerCard";

export default function Trainers() {
  return (
    <section className="section trainers-section" id="trainers">
      <div className="container">
        <div className="section-heading-row">
          <SectionTitle
            eyebrow="THE PEOPLE BEHIND YOUR PROGRESS"
            title="MEET YOUR COACHES."
            description="Experienced professionals who are here to guide, challenge and inspire you."
          />
          <Link to="/trainers" className="text-link desktop-link">
            Meet All Trainers <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="trainer-grid">
          {trainers.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>
      </div>
    </section>
  );
}
