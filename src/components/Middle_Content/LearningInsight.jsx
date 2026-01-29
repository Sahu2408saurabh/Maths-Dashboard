import {
  ChartColumn,
  Clock,
  Flame,
  SquareCheckBig,
  Target,
} from "lucide-react";
import CountUp from "react-countup";

export default function LearningInsight() {
  return (
    <div className="p-4 rounded-2xl">
      <div className="flex justify-between">
        <div className="flex gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-[#0D9488] p-3 w-fit rounded-2xl">
              <ChartColumn stroke="#ffffff" />
            </div>
            <p className="font-bold">Learning Insights</p>
          </div>
        </div>
        <div className="bg-[#FFEDD5] text-[#FB923C] font-bold text-[12px] w-fit h-fit flex items-center py-1 px-3  rounded-2xl">
          <Flame height={16} strokeWidth={3} />
          <span>
            <CountUp start={0} end={3} duration={1.5} /> day streak!
          </span>
        </div>
      </div>

      <div className="flex gap-2 my-3">
        <ChartColumn stroke="#14B8A6" />
        <p className="text-[#6B7280]">
          Track your progress and see how far you've come!
        </p>
      </div>

      <div className="flex  justify-around my-10">
        <div className="flex items-center gap-2">
          <div className="bg-[#0891B2] w-fit p-4 rounded-2xl">
            <Clock stroke="#ffffff" />
          </div>
          <div className="flex flex-col">
            <p className="text-[#9CA3AF] text-[12px] font-bold">
              POWER PRACTICE
            </p>
            <p className="text-[13px] font-semibold">
              <span className="text-3xl font-bold">
                <CountUp start={0} end={10} duration={2} />{" "}
              </span>
              hours
            </p>
            <p className="text-[#0D9488] font-bold text-[12px]">This week</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-[#A855F7] w-fit p-4 rounded-2xl">
            <SquareCheckBig stroke="#ffffff" />
          </div>
          <div className="flex flex-col">
            <p className="text-[#9CA3AF] text-[12px] font-bold">
              PROBLEM CONQUERED
            </p>
            <span className="text-3xl font-bold">
              <CountUp start={0} end={24} duration={2} />
            </span>
            <p className="text-[#16A34A] font-bold text-[12px]">+5 Days</p>
          </div>
        </div>
      </div>

      <div className="bg-[#ECFEFF] flex gap-2 items-center p-4 rounded-2xl">
        <div className="rounded-full p-2  w-fit bg-[#CFFAFE]">
          <Target stroke="#0891B2" />
        </div>
        <p className="text-[#164E63] font-semibold">
          <span className="text-[#164E63] font-bold">Weekly Goal:</span>&nbsp;
          &nbsp; Solve <CountUp start={0} end={39} duration={1.2} /> Problems -
          you're <CountUp start={0} end={81} duration={1.2} />% there!
        </p>
      </div>
    </div>
  );
}
