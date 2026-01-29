import {
  ArrowRight,
  GlassWater,
  GrabIcon,
  Rocket,
  Star,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import CountUp from "react-countup";
import { useState, useEffect } from "react";
export default function Status() {
  const formData = {
    level: "5",
    xp: "1250",
    badge: [Zap, GrabIcon, GlassWater],
  };
  const progress = 80; // backend value (0–100)
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    // progress can come from JSON / props
    setAnimatedProgress(Math.trunc((formData.xp * 100) / 1500));
  }, [progress]);

  return (
    <div className="p-4 rounded-2xl">
      <div className=" py-2 px-3 rounded-2xl">
        <div className="flex justify-between ]">
          <div className="flex items-center  gap-2">
            <div className="bg-[#F97316] p-1 rounded-full">
              <Star stroke="#ffffff" />
            </div>
            <p className="font-bold">Math Skills</p>
          </div>
          <button className="flex text-[#5B5FED] text-[13px] bg-[#f9f3fd] font-bold cursor-pointer px-2 py-1 rounded-2xl">
            View All <ArrowRight height={20} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1 my-2">
        <Target stroke="#eb569a" />
        <span className="text-[#858f97] text-[12px]">
          You're unlocking new powers! See your recent achievements.
        </span>
      </div>
      <div>
        <div className="font-bold">Recent Badges</div>
        <div className="flex gap-2">
          {formData.badge.map((Icon) => (
            <div className="bg-[#5B5FED] w-fit p-3 rounded-2xl my-2">
              <Icon stroke="#ffffff" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 justify-between">
        <div className=" flex w-fit  text-[#6c5bdf] px-3 py-1 rounded-2xl">
          <div>
            <Rocket stroke="#6e54f3" strokeWidth={3} />
          </div>
          <span className="font-bold">GO!</span>
        </div>
        <span className="font-bold">You're Leveling Up!</span>
        <div className="bg-[#f0e7fc] text-[#826be2] text-[10px] font-bold px-2 py-1 rounded-2xl">
          LEVEL <CountUp start={0} end={formData.level} duration={1.2} />
        </div>
      </div>

      <div className="w-full relative py-9">
        {/* Track wrapper (NO overflow hidden here) */}
        <div className="relative w-full">
          {/* Track */}
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            {/* Progress fill */}
            <div
              className="h-full rounded-full
                   bg-gradient-to-r from-teal-400 via-indigo-500 to-purple-500
                   transition-all duration-700 ease-out"
              style={{ width: `${animatedProgress}%` }}
            />
          </div>

          {/* Percentage pill  */}
          <div
            className="absolute -top-8 text-xs font-semibold text-white
                 px-3 py-1 rounded-full shadow-lg
                 bg-gradient-to-br from-indigo-500 to-purple-600
                 transition-all duration-900 ease-out"
            style={{
              left: `calc(${animatedProgress}% - 22px)`,
            }}
          >
            {animatedProgress}%
          </div>
        </div>
      </div>

      <div className="w-full ">
        <div
          className="h-[6px] w-full rounded-full
                  bg-gradient-to-r
                  from-teal-400
                  via-indigo-400
                  to-amber-400"
        />
      </div>
    </div>
  );
}
