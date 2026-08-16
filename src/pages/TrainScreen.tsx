import { useEffect, useState } from "react";
import PrimaryWorkoutButton from "../components/PrimaryWorkoutButton";
import SecondaryWorkoutButton from "../components/SecondaryWorkoutButton";
import TrainHeader from "../components/TrainHeader";
import TrainingAdherenceCard from "../components/TrainingAdherenceCard";
import WorkoutSessionCard from "../components/WorkoutSessionCard";
import { useWorkoutRuntime } from "../hooks/useWorkoutRuntime";
import {
  leaveSession,
  loadWorkout,
  markWorkoutDone,
  startSession,
} from "../services/workoutSessionService";
import WorkoutSessionScreen from "./WorkoutSessionScreen";
import "../styles/train.css";

type TrainScreenProps = {
  onBack: () => void;
  startWorkoutId?: string | null;
  onStartConsumed?: () => void;
};

export default function TrainScreen({
  onBack,
  startWorkoutId,
  onStartConsumed,
}: TrainScreenProps) {
  const runtime = useWorkoutRuntime();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!startWorkoutId) return;
    loadWorkout(startWorkoutId, true);
    onStartConsumed?.();
  }, [startWorkoutId, onStartConsumed]);

  function openSession() {
    if (runtime.session.completed) return;
    setLoading(true);
    window.setTimeout(() => {
      startSession();
      setLoading(false);
    }, 220);
  }

  if (runtime.view === "session") {
    return <WorkoutSessionScreen onBack={leaveSession} />;
  }

  return (
    <div className="train-screen">
      <TrainHeader onBack={onBack} />
      <WorkoutSessionCard session={runtime.session} />
      <PrimaryWorkoutButton
        label={runtime.session.inProgress ? "Resume session" : "Start session"}
        onClick={openSession}
        disabled={runtime.session.completed}
        loading={loading}
      />
      <SecondaryWorkoutButton
        label={runtime.session.completed ? "Completed ✓" : "Mark as done"}
        onClick={markWorkoutDone}
        disabled={runtime.session.completed}
      />
      <TrainingAdherenceCard days={runtime.week} />
    </div>
  );
}
