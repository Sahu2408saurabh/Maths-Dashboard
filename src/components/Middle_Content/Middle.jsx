import Status from "./Status";
import LearningInsight from "./LearningInsight";
import Discovery from "./Discovery";
import LearningGoals from "./LearningGoals";
export default function Middle() {
  return (
    <div className="flex flex-col gap-8">
      <Status />
      <LearningInsight />
      <Discovery />
      <LearningGoals />
    </div>
  );
}
