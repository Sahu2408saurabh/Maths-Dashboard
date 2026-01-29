import { Sparkles, Star, Target } from "lucide-react";

export default function LearningGoals() {
  const path = [
    {
      index: 1,
      topic: "Number Foundations",
      iconColor: "#0aa27e",
      bgColor: "#eafaf8",
      stages: [
        "I can count and recognize numbers upto 100.",
        "I can compare numbers using greater than, less than, equal. ",
        "I can identify odd and even numbers.",
      ],
    },
    {
      index: 2,
      topic: "Arithematic Fluency",
      iconColor: "#1b7be4",
      bgColor: "",
      stages: [
        "I can add and subtract two-digit numbers.",
        "I can multiply single-digit numbers quickly.",
        "I can solve word problems with basic operations.",
      ],
    },
    {
      index: 3,
      topic: "Logical Thinking",
      iconColor: "#8d52f3",
      bgColor: "#f6f2fc",
      stages: [
        "I can identify patterns in number sequences.",
        "I can solve puzzles using logical reasoning.",
        "I can explain my problem-solving steps clearly.",
      ],
    },
    {
      index: 4,
      topic: "Applied Math",
      iconColor: "#e6750e",
      bgColor: "#fef6f1",
      stages: [
        "I can work with fractions and decimals.",
        "I can solve real-world measurement problems.",
        "I can interpret simple graphs and charts.",
      ],
    },
  ];
  return (
    <div className="p-4 rounded-2xl">
      <div className="flex items-center gap-3 space-y-3">
        <div className="bg-[#913bec] p-2 w-fit rounded-2xl">
          <Target stroke="#ffffff" />
        </div>
        <p className="font-bold">My Learning Goals</p>
      </div>
      <div className="flex justify-between space-y-3">
        <div className="flex gap-3 items-center">
          <Sparkles stroke="#9365ef" />
          <p className="text-[#9365ef] font-bold">Math Mastery Path</p>
        </div>
        <div className="bg-[#f0e9fb] text-[#9365ef] text-[11px] font-bold text-center h-fit px-2 py-1 rounded-xl">
          LEVEL 4
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 p-4">
        {path.map((item, index) => (
          <div
            key={index}
            style={{
              background: item.bgColor,
              borderLeftColor: item.iconColor,
            }}
            className="h-full p-4 border-1 border-[#e9eaef] rounded-2xl border-l-4 shadow-sm"
          >
            <div className="flex items-center justify-between w-full mb-4">
              <div className="flex items-center gap-2">
                <div
                  style={{ background: item.iconColor }}
                  className="w-fit p-1 rounded-2xl"
                >
                  <Star stroke="#ffffff" />
                </div>
                <p className="font-bold">
                  Level {item.index}: {item.topic}
                </p>
              </div>
              <div className="text-sm">0/3</div>
            </div>

            <div>
              <ul className="flex flex-col gap-2 w-full">
                {item.stages.map((stage) => (
                  <li className="relative pl-6 before:absolute before:left-0 before:content-['Ｏ'] before:text-green-600 text-left">
                    {stage}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
