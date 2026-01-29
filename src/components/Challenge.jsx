import { Calendar, RefreshCw, Sigma, Zap } from "lucide-react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Challenge() {
  const [formData, setFormData] = useState({
    teacherName: "Adarsh Rastogi",
    course: "Algebra Fundamentals",
  });
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="
        bg-[#FFF7ED] w-full h-fit p-7 rounded-3xl
        transition-all duration-300
        hover:shadow-lg
      "
    >
      {/* Header */}
      <div className="flex justify-between items-center font-sans">
        <div className="flex items-center font-bold">
          <div className="bg-[#F97316] text-white p-2.5 rounded-xl">
            <Calendar />
          </div>
          <p className="mx-3 text-[13px]">Next Challenge!</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Time Counter */}
          <span className="text-[8px] text-[#EA580C] font-bold bg-[#FFEDD5] px-[15px] py-[5px] rounded-xl flex gap-1">
            <CountUp
              start={0}
              end={2}
              duration={0.8}
              enableScrollSpy
              scrollSpyOnce
            />
            DAYS
            <CountUp
              start={0}
              end={1}
              duration={0.8}
              enableScrollSpy
              scrollSpyOnce
            />
            H
          </span>

          <RefreshCw height={21} strokeWidth={3} className="text-gray-400" />
        </div>
      </div>

      {/* Challenge Info */}
      <div className="flex items-start justify-center gap-5 m-5">
        <div className="bg-[#F97316] text-white p-2.5 rounded-xl">
          <Sigma />
        </div>

        <div className="flex flex-col gap-1">
          <p className="font-bold text-[12px]">Problem Solving Strategies</p>

          <p className="text-[#6B7280] text-[10px]">
            with {formData.teacherName}
          </p>

          {/* Animated Date */}
          <motion.p
            className="text-[#EA580C] text-[12px] font-bold w-max"
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            Tue, Jan 13 - 16:30
          </motion.p>

          <span className="text-[#9CA3AF] text-[12px]">
            Course: {formData.course}
          </span>
        </div>

        {/* Pulse Icon */}
        <Zap stroke="#EA580C" className="animate-pulse" />
      </div>

      {/* Join Button */}
      <button
        className="
          w-full flex items-center justify-center gap-2
          bg-[#2563EB] text-white text-[12px]
          py-3 rounded-xl font-bold
          transition-all duration-300
          hover:bg-[#5473d6] hover:scale-[1.02]
        "
      >
        <Zap height={18} />
        Join Challenge
      </button>
    </motion.div>
  );
}
