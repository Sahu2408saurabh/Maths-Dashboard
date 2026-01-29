import { MessageCircle, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Instructor() {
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
      className="bg-[#F5F3FF] p-7 w-full rounded-3xl"
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="bg-[#A855F7] p-3 rounded-xl">
          <Users stroke="#ffffff" />
        </div>
        <p className="font-bold">My Instructors</p>
      </div>

      {/* Instructor Info */}
      <div className="flex gap-4 mt-4 w-full">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-[#F3E8FF] h-17 w-17 rounded-2xl"
        />

        <div className="flex flex-col">
          <p className="font-bold">{formData.teacherName}</p>
          <p className="text-[#6B7280] text-[13px]">
            Teaches: {formData.course}
          </p>

          {/* Stars */}
          <motion.span
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.08 },
              },
            }}
            className="flex items-center text-[#FACC15]"
          >
            {[1, 2, 3, 4, 5].map((_, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.25 }}
              >
                <Star strokeWidth={3} />
              </motion.span>
            ))}

            <span className="text-[#9CA3AF] text-[13px] ml-1">(4.9)</span>
          </motion.span>
        </div>
      </div>

      {/* Button */}
      <button
        className="
          flex bg-[#9333EA] text-white text-[12px] w-full
          items-center justify-center gap-2
          rounded-lg p-3 mt-4 font-semibold
          transition-all duration-300
          hover:bg-[#7e22ce] hover:scale-[1.02]
        "
      >
        <MessageCircle height={18} />
        View Teacher Profile
      </button>
    </motion.div>
  );
}
