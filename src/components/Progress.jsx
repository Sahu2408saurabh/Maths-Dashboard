import { ArrowRight, BookOpen, Pi, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Progress() {
  const [formData, setFormData] = useState({
    teacherName: "Adarsh Rastogi",
    day: "Monday",
    lastweekProgress: "42",
    courseProgress: "52",
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(formData.courseProgress);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="bg-[#F0FDFA] w-full h-fit p-7 rounded-3xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="bg-[#14B8A6] p-3 rounded-2xl">
          <BookOpen stroke="#ffffff" strokeWidth={2} />
        </div>
        <p className="font-bold">My Courses & Progress</p>
      </div>

      {/* Instructor */}
      <div className="flex gap-4 mt-4 items-center">
        <div className="bg-[#14B8A6] p-3 w-fit rounded-2xl">
          <Pi className="stroke-[#ffffff]" />
        </div>
        <div>
          <span className="text-[#4B5563] text-[14px]">Instructor:</span>{" "}
          <span className="text-[#111827] font-bold">test teacher</span>
          <p className="text-[#9CA3AF] text-[12px]">
            Weekly Sessions (Tuesday)
          </p>
        </div>
      </div>

      {/* Progress Header */}
      <div className="flex justify-between items-center mt-4">
        <span className="text-[#6B7280] text-[13px]">Courses Progress</span>
        <span className="flex items-center text-[#0D9488] text-[10px] font-bold">
          <TrendingUp height={15} strokeWidth={3} />
          {formData.courseProgress - formData.lastweekProgress}% this week
        </span>
      </div>

      {/* Progress Bar */}
      <div className="py-2">
        <div className="h-3 w-full rounded-full bg-teal-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-teal-500
                       transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Percentage Text */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="flex justify-end text-[#0D9488] font-bold text-[10px]"
      >
        {progress}% Completed
      </motion.span>

      {/* Button */}
      <div className="flex justify-center items-center mt-3">
        <button
          className="
          w-full bg-[#14B8A6] text-white text-[12px]
          flex justify-center items-center gap-2
          py-3 rounded-2xl font-bold
          transition-all duration-300
          hover:bg-teal-400 hover:scale-[1.02]
        "
        >
          Go to Course <ArrowRight height={18} />
        </button>
      </div>
    </motion.div>
  );
}
