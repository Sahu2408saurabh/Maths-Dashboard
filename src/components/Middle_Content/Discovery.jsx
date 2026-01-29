import { Compass, Gamepad, Sparkles, Star } from "lucide-react";
import CountUp from "react-countup";

export default function () {
  return (
    <div className="p-4 rounded-2xl">
      <div className="flex items-center gap-2">
        <div className="bg-[#EC4899] w-fit h-fit p-2 rounded-full">
          <Compass stroke="#ffffff" />
        </div>
        <p className="font-bold">Discovery Zone</p>
      </div>

      <div className="flex items-center my-3  gap-2">
        <Star fill="#FACC15" stroke="#FCD34D" />
        <span className="text-[#6B7280]">
          Explore maths concept and discover new ways to solve problem
        </span>
      </div>

      <div className="flex gap-2 my-6 items-center">
        <Sparkles height={20} stroke="#EC4899" />
        <span className="font-bold">Explore More!</span>
      </div>

      <div className="flex items-center justify-between  p-5 rounded-2xl">
        <div className="flex gap-2">
          <div className="bg-[#EC4899] w-fit h-fit p-3 rounded-2xl">
            <Gamepad stroke="#ffffff" />
          </div>
          <div className="flex flex-col">
            <p className="text-[#EC4899] font-bold">Math Games!</p>
            <p className="text-[#4B5563]">
              Practice arithematic and logic puzzles.
            </p>
          </div>
        </div>
        <div className="bg-[#FCD34D] text-[#92400E] px-4 py-1 rounded-2xl text-[12px] w-fit h-fit font-bold">
          +<CountUp start={0} end={10} duration={1.2} /> XP
        </div>
      </div>
    </div>
  );
}
