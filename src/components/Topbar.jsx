import { MenuIcon, Star } from "lucide-react";
import { useState } from "react";
import CountUp from "react-countup";

export default function Topbar({ onMenuClick }) {
  const [formData, setFormData] = useState({
    name: "Akshansh",
    xp: "1250",
  });

  return (
    <div className="navbar h-15  rounded-2xl flex justify-between items-center px-4">
      <div className="flex items-center gap-2">
        <MenuIcon className="cursor-pointer" onClick={onMenuClick} />
        <button className="rounded-[100%] h-10 w-10  text-[#ffffff] flex items-center bg-[#4F46E5] px-4 ">
          {formData.name.charAt(0)}
        </button>
        <div>
          <span className="text-sm font-semibold">Welcome Back, &nbsp;</span>
          <span className="text-[#5B5FED] font-bold"> {formData.name} !</span>
          <p className="lg:text-[13px] text-[8px]  text-[#6B7280]">
            Ready for Today's Challenge
          </p>
        </div>
      </div>

      <div className="flex">
        <div className="bg-[#FCD34D] rounded-full p-1 flex gap-2 items-center justify-between">
          <Star height={16} stroke="#ffffff" />
        </div>
        <span className="text-[13px] text-[#B45309] font-bold">
          <CountUp start={0} end={formData.xp} duration={0.6} />
        </span>
      </div>
    </div>
  );
}
