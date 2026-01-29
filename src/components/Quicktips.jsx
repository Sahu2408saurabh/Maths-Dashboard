import { BrainCircuit, Calculator, CircleCheck, Lightbulb } from "lucide-react";

const tips = [
  {
    border: "#FEF9C3",
    icon: Calculator,
    stroke: "#EA580C",
    bgIcon: "#FFEDD5",
    bgColor: "#FEFCE8",
    text: "Try solving without a calculator first to build your mental math skills.",
  },
  {
    border: "#F3E8FF",
    icon: BrainCircuit,
    stroke: "#9333EA",
    bgIcon: "#F3E8FF",
    bgColor: "#FAF5FF",
    text: "Try solving without a calculator first to build your mental math skills.",
  },
  {
    border: "#CCFBF1",
    icon: CircleCheck,
    stroke: "#0D9488",
    bgIcon: "#CCFBF1",
    bgColor: "#F0FDFA",
    text: "Try solving without a calculator first to build your mental math skills.",
  },
];

export default function Quicktips() {
  return (
    <div className="bg-[#FEFCE8] p-6 rounded-2xl flex flex-col ">
      <div className="flex">
        <div className="bg-[#FEFCE8] flex  ">
          <Lightbulb stroke="#EAB308" />
          <h2 className="font-bold text-[20px]">Quick Tips</h2>
        </div>
      </div>
      <p className="text-sm">Boost your math superpowers with these tips!</p>
      {tips.map((tip) => (
        <div>
          <div
            className="flex w-full border-2 border my-2  p-2 text-[10px] rounded-lg items-center gap-4 bg-[${tip.bgColor}]"
            style={{
              background: `${tip.bgColor}`,
              borderColor: `${tip.border}`,
            }}
          >
            <div className={`bg-[${tip.bgIcon}] p-1.5 rounded-xl`}>
              <tip.icon stroke={tip.stroke} className={`bg-[${tip.bgIcon}]`} />
            </div>
            <p className="text-[12px]">{tip.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
