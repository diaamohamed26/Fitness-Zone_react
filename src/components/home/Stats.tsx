import { Users, Dumbbell, Trophy, Clock } from "lucide-react";

const stats = [
  { value: "2,500+", label: "Happy Members", icon: Users },
  { value: "15+", label: "Expert Trainers", icon: Dumbbell },
  { value: "20+", label: "Fitness Programs", icon: Trophy },
  { value: "24/7", label: "Motivation", icon: Clock },
];

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {stats.map(({ value, label, icon: Icon }) => (
          <div className="stat-item" key={label}>
            <Icon size={25} />
            <h3>{value}</h3>
            <p>{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
