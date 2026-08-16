import type { TabId } from "../types";
import {
  ChartNoAxesColumnIncreasing,
  Dumbbell,
  Home,
  MessageCircle,
  Utensils,
} from "lucide-react";
import "../styles/nav.css";

const items: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: "today", label: "Today", icon: Home },
  { id: "meals", label: "Meals", icon: Utensils },
  { id: "coach", label: "Coach", icon: MessageCircle },
  { id: "train", label: "Train", icon: Dumbbell },
  { id: "progress", label: "Progress", icon: ChartNoAxesColumnIncreasing },
];

type BottomNavigationProps = {
  activeId: TabId;
  onChange: (id: TabId) => void;
};

export default function BottomNavigation({
  activeId,
  onChange,
}: BottomNavigationProps) {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-items">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.id === activeId;
          const coachGlow = item.id === "coach" && active;
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav-item${active ? " active" : ""}${coachGlow ? " coach-glow" : ""}`}
              onClick={() => onChange(item.id)}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
            >
              {coachGlow ? (
                <span className="coach-orb">
                  <Icon size={20} strokeWidth={2.1} color="#ffffff" />
                </span>
              ) : (
                <Icon size={20} strokeWidth={active ? 2.15 : 1.8} />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
