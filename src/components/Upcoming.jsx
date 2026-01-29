import { Calendar } from "lucide-react";

export default function Upcoming() {
  return (
    <div className="bg-[#ffffff] w-full py-6 px-6 rounded-2xl ">
      <div className="flex gap-2 my-1 ">
        <Calendar stroke="#3B82F6" />
        <p className="font-bold">Upcoming Events:</p>
      </div>
      <p className="text-[#9CA3AF]">No upcoming events for this month.</p>
    </div>
  );
}
