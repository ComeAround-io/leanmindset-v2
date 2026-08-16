import { Activity, Droplet, Info, Moon, UserRound, Zap } from "lucide-react";
import { useState } from "react";
import PrimaryCTA from "../components/PrimaryCTA";
import ReadinessHeader from "../components/ReadinessHeader";
import ReadinessHeroCard from "../components/ReadinessHeroCard";
import ReadinessMetricCard from "../components/ReadinessMetricCard";
import RecommendedPlanCard from "../components/RecommendedPlanCard";
import WeekReadyCard from "../components/WeekReadyCard";
import WhyScoreCard from "../components/WhyScoreCard";
import { useWeekState } from "../hooks/useWeekState";
import {
  defaultReadiness,
  type ReadinessMetric,
} from "../services/readinessService";
import { walkCoreA, walkMobility } from "../services/trainService";
import { completedWeekNumber } from "../services/weekReviewService";
import "../styles/today.css";

const metricIcons = {
  sleep: Moon,
  energy: Zap,
  stress: UserRound,
  soreness: Activity,
  hydration: Droplet,
} as const;

type TodayReadinessScreenProps = {
  onBack: () => void;
  onOpenWorkout: (workoutId: string) => void;
  onOpenMeals: () => void;
  onOpenWeekReview: (week: number) => void;
};

export default function TodayReadinessScreen({
  onBack,
  onOpenWorkout,
  onOpenMeals,
  onOpenWeekReview,
}: TodayReadinessScreenProps) {
  const data = defaultReadiness;
  const weekState = useWeekState();
  const reviewReady =
    weekState.reviewPending && weekState.dayInWeek >= weekState.weekLength;
  const [sheet, setSheet] = useState<"how" | ReadinessMetric | null>(null);

  function continuePlan() {
    if (data.workoutIncomplete) {
      onOpenWorkout(walkCoreA.id);
      return;
    }
    onOpenMeals();
  }

  return (
    <div className="today-screen">
      <div className="today-scroll">
        <ReadinessHeader onBack={onBack} />
        <ReadinessHeroCard data={data} />
        {reviewReady && (
          <WeekReadyCard
            week={completedWeekNumber()}
            onClick={() => onOpenWeekReview(completedWeekNumber())}
          />
        )}

        <div className="breakdown-head">
          <h2>Readiness breakdown</h2>
          <button
            type="button"
            className="how-works"
            onClick={() => setSheet("how")}
            aria-label="How it works"
          >
            How it works
            <Info size={12} strokeWidth={2} />
          </button>
        </div>

        <div className="metric-row">
          {data.metrics.map((metric) => {
            const Icon = metricIcons[metric.id];
            return (
              <ReadinessMetricCard
                key={metric.id}
                label={metric.label}
                value={metric.value}
                status={metric.status}
                statusColor={metric.statusColor}
                iconColor={metric.iconColor}
                icon={<Icon size={15} strokeWidth={1.9} />}
                onClick={() => setSheet(metric)}
              />
            );
          })}
        </div>

        <RecommendedPlanCard
          onPrimary={() => onOpenWorkout(walkCoreA.id)}
          onLighter={() => onOpenWorkout(walkMobility.id)}
        />
        <WhyScoreCard reasons={data.reasons} />
        <PrimaryCTA label="Continue with today's plan" onClick={continuePlan} />
      </div>

      {sheet && (
        <div className="today-sheet" onClick={() => setSheet(null)}>
          <div
            className="today-sheet-card"
            onClick={(event) => event.stopPropagation()}
          >
            {sheet === "how" ? (
              <>
                <h2>How it works</h2>
                <p>
                  Readiness blends last night's sleep, today's energy, stress, soreness, and hydration. A higher score means your body is better prepared for the assigned session.
                </p>
              </>
            ) : (
              <>
                <h2>{sheet.label}</h2>
                <p>{sheet.detail}</p>
              </>
            )}
            <button type="button" onClick={() => setSheet(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
