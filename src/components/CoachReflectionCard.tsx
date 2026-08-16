import { Brain, Clock, Cookie, Info, Users, Utensils } from "lucide-react";
import CoachReflectionOption from "./CoachReflectionOption";
import type { ReflectionId } from "../services/coachService";
import "../styles/coach.css";

const options: {
  id: ReflectionId;
  label: string;
  color: string;
  icon: typeof Brain;
}[] = [
  { id: "stress", label: "Stress", color: "#4B84FF", icon: Brain },
  { id: "time", label: "Time", color: "#32D17D", icon: Clock },
  { id: "hunger", label: "Hunger", color: "#F5B83D", icon: Utensils },
  { id: "social", label: "Social event", color: "#9A6CFF", icon: Users },
  { id: "cravings", label: "Cravings", color: "#FF5E72", icon: Cookie },
];

type CoachReflectionCardProps = {
  selected: ReflectionId | null;
  onSelect: (id: ReflectionId) => void;
};

export default function CoachReflectionCard({
  selected,
  onSelect,
}: CoachReflectionCardProps) {
  return (
    <section className="coach-reflect">
      <div className="coach-reflect-head">
        <div>
          <h2>60-second reflection</h2>
          <p>How are you feeling right now?</p>
        </div>
        <button type="button" className="coach-info" aria-label="About reflection">
          <Info size={14} strokeWidth={1.7} />
        </button>
      </div>
      <div className="coach-reflect-row">
        {options.map((opt) => {
          const Icon = opt.icon;
          return (
            <CoachReflectionOption
              key={opt.id}
              label={opt.label}
              color={opt.color}
              selected={selected === opt.id}
              onSelect={() => onSelect(opt.id)}
              icon={<Icon size={16} strokeWidth={1.85} />}
            />
          );
        })}
      </div>
    </section>
  );
}
