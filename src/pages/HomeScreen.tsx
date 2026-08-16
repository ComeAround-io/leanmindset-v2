import type { ReactNode } from "react";
import {
  Check,
  ChevronRight,
  CircleCheck,
  Droplets,
  Dumbbell,
  Info,
  Leaf,
  Moon,
  Quote,
  Smartphone,
  Star,
  Utensils,
} from "lucide-react";
import { homeContent as content } from "../services/homeContent";
import "../styles/home.css";

type HomeScreenProps = {
  onContinue?: () => void;
  onOpenProgram?: () => void;
  onOpenMeals?: () => void;
  onOpenTrain?: () => void;
};

function ProgressRing({
  size,
  strokeWidth,
  progress,
  fillColor,
  trackColor,
  children,
}: {
  size: number;
  strokeWidth: number;
  progress: number;
  fillColor: string;
  trackColor: string;
  children?: ReactNode;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0, progress));
  const offset = circumference * (1 - clamped);
  const center = size / 2;

  return (
    <div className="home-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={fillColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>
      <div className="home-ring-center">{children}</div>
    </div>
  );
}

export default function HomeScreen({
  onContinue,
  onOpenProgram,
  onOpenMeals,
  onOpenTrain,
}: HomeScreenProps) {
  return (
    <div className="home-screen">
      <div className="home-atmosphere" aria-hidden="true" />

      <div className="home-scroll">
      <header className="home-header">
        <div>
          <p className="home-date">{content.dateLabel}</p>
          <h1 className="home-greeting">{content.greeting}</h1>
        </div>
        <div className="home-avatar" aria-label="Profile avatar">
          {content.avatarInitial}
          <span className="home-online" />
        </div>
      </header>

      <section className="home-ready">
        <div className="home-ready-row">
          <ProgressRing
            size={110}
            strokeWidth={9}
            progress={content.readyPercent / 100}
            fillColor="#F7F8FA"
            trackColor="rgba(247, 248, 250, 0.22)"
          >
            <strong>{content.readyPercent}%</strong>
            <span>READY</span>
          </ProgressRing>
          <div className="home-ready-copy">
            <h2>{content.readyHeadline}</h2>
            <p>
              {content.energyLabel} <em className="good">{content.energyValue}</em>
              {" · "}
              {content.recoveryLabel} <em className="fair">{content.recoveryValue}</em>
              {" · "}
              {content.onTrackLabel}
            </p>
            <span className="home-day-badge">{content.dayBadge}</span>
          </div>
        </div>
        <button type="button" className="home-cta" onClick={onContinue}>
          {content.continueLabel}
        </button>
      </section>

      <div className="home-plan-head">
        <h2>{content.planTitle}</h2>
        <button type="button" className="home-link" onClick={onOpenProgram}>
          {content.viewProgramLabel}
        </button>
      </div>

      <div className="home-tasks">
        {content.tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            className="home-task"
            onClick={() => {
              if (task.icon === "restaurant") onOpenMeals?.();
              if (task.icon === "barbell") onOpenTrain?.();
            }}
          >
            <span className="home-task-num">
              {task.number}
              {task.complete ? (
                <span className="home-task-check">
                  <Check size={8} strokeWidth={3} color="#0B1220" />
                </span>
              ) : null}
            </span>
            <span className="home-task-icon">
              {task.icon === "restaurant" ? (
                <Utensils size={18} strokeWidth={1.8} />
              ) : task.icon === "barbell" ? (
                <Dumbbell size={18} strokeWidth={1.8} />
              ) : (
                <span className="home-phone-wrap">
                  <Smartphone size={18} strokeWidth={1.8} />
                  <i />
                </span>
              )}
            </span>
            <span className="home-task-copy">
              <strong>{task.title}</strong>
              <em>{task.meta}</em>
            </span>
            <ChevronRight size={18} strokeWidth={2} className="home-chevron" />
          </button>
        ))}
      </div>

      <div className="home-two-up">
        <section className="home-panel">
          <div className="home-panel-title">
            <span>{content.leanScore.title}</span>
            <Info size={13} strokeWidth={1.8} />
          </div>
          <div className="home-score-body">
            <ProgressRing
              size={64}
              strokeWidth={6}
              progress={content.leanScore.value / content.leanScore.max}
              fillColor="#4C86FF"
              trackColor="rgba(247, 248, 250, 0.16)"
            >
              <strong className="sm">{content.leanScore.value}</strong>
              <span className="sm">/{content.leanScore.max}</span>
            </ProgressRing>
            <div className="home-score-rows">
              {content.leanScore.rows.map((row) => (
                <div key={row.id} className="home-score-row">
                  {row.icon === "nutrition" ? (
                    <Leaf size={13} color="#3DDC84" />
                  ) : row.icon === "barbell" ? (
                    <Dumbbell size={13} color="#7AA4FF" />
                  ) : row.icon === "moon" ? (
                    <Moon size={13} color="#7AA4FF" />
                  ) : (
                    <CircleCheck size={13} color="#3DDC84" />
                  )}
                  <em>{row.label}</em>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
          </div>
          <p className="home-win">
            <Star size={13} fill="#D4A017" color="#D4A017" />
            {content.leanScore.win}
          </p>
        </section>

        <section className="home-panel">
          <div className="home-panel-title">
            <span>{content.thisWeek.title}</span>
            <Info size={13} strokeWidth={1.8} />
          </div>
          <div className="home-week-bars">
            {content.thisWeek.bars.map((bar) => {
              const fill = bar.tone === "green" ? "#3DDC84" : "#4C86FF";
              const pct = Math.round((bar.value / bar.max) * 100);
              return (
                <div key={bar.id} className="home-week-row">
                  <div className="home-week-meta">
                    <span className="home-week-label">
                      {bar.id === "workouts" ? (
                        <Dumbbell size={13} color="#7AA4FF" />
                      ) : bar.id === "meals" ? (
                        <Utensils size={13} color="#7AA4FF" />
                      ) : (
                        <Droplets size={13} color="#7AA4FF" />
                      )}
                      {bar.label}
                    </span>
                    <strong>
                      {bar.value}/{bar.max}
                    </strong>
                  </div>
                  <div className="home-bar-track">
                    <i style={{ width: `${pct}%`, background: fill }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <button type="button" className="home-mindset">
        <span className="home-quote-mark">
          <Quote size={20} color="#F7F8FA" />
        </span>
        <span className="home-mindset-copy">
          <em>{content.mindset.label}</em>
          <strong>“{content.mindset.quote}”</strong>
          <span>{content.mindset.support}</span>
        </span>
        <ChevronRight size={18} strokeWidth={2} className="home-chevron" />
      </button>
      </div>
    </div>
  );
}
