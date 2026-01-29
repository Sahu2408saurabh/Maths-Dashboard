import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import "./DailyPerformance.css";

const metricConfig = {
  Attendance: {
    icon: "fas fa-check-circle",
    className: "attendance",
    bg: "bg-green-100 text-green-500",
  },
  Focus: {
    icon: "fas fa-bullseye",
    className: "focus",
    bg: "bg-blue-100 text-blue-500",
  },
  Improvement: {
    icon: "fas fa-chart-line",
    className: "improvement",
    bg: "bg-purple-100 text-purple-500",
  },
  Participation: {
    icon: "fas fa-users",
    className: "participation",
    bg: "bg-yellow-100 text-yellow-500",
  },
};


const getGrowthProgress = (growth) => {
  switch (growth?.toLowerCase()) {
    case "needs improvement":
      return 30;
    case "good":
      return 55;
    case "very good":
      return 75;
    case "excellent":
      return 100;
    default:
      return 0;
  }
};

const getTodayDate = () => {
  const today = new Date();

  return today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};


const DailyPerformance = () => {
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState("");
  const [overallGrowth, setOverallGrowth] = useState("");
  const [metrics, setMetrics] = useState([]);
  const [skills, setSkills] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [pastActivities, setPastActivities] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/daily-performance/123"
        );
        const data = await res.json();

        if (data.success) {
          setStudentName(data.studentName);
          setOverallGrowth(data.overallGrowth);
          setMetrics(data.dailyPerformanceMetrics || []);
          setSkills(data.skillProgress || []);
          setRecentActivities(data.recentActivities || []);
          setPastActivities(data.pastClassPerformance || []);
        }
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-slate-500">
        Loading Daily Performance...
      </div>
    );
  }

  return (
    <div>
      <Navbar />

    
    

      <div className="w-full flex justify-center">
  <div
    className="greeting-bar card11 w-full rounded-2xl shadow-sm
               bg-gradient-to-r from-indigo-50 via-white to-orange-50
               flex flex-col md:flex-row md:items-center md:justify-between
               gap-3 px-4 py-4"
  >
    
    <div className="greet-left flex items-center gap-3">
      <div
        className="avatar h-12 w-12 rounded-full bg-indigo-500 text-white
                   flex items-center justify-center font-semibold text-lg"
      >
        {studentName?.charAt(0) || "S"}
      </div>

      <div className="greet-text">
        <h2>Hi, {studentName || "Student"}</h2>
        <p>
          Today is{" "}
          <span className="date">{getTodayDate()}</span>
        </p>
      </div>
    </div>

   
    <div className="greet-right">
      <div className="status-row">
        <span className="label">Overall Growth:</span>
        <span className="status">{overallGrowth}</span>
        <span className="dot"></span>
      </div>
      <p className="updated">Last Updated: 10:55:56 AM</p>
    </div>
  </div>
</div>




      
      <div className="w-full flex justify-center">
        <div className="grid card22 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {metrics.map((item, i) => {
            const config = metricConfig[item.status];
            return (
              <div
                key={i}
                className={`rounded-2xl p-6 bg-white/70 backdrop-blur border border-slate-100 text-center ${config?.className}`}
              >
                <div
                  className={`mx-auto mb-3 h-10 w-10 rounded-full flex items-center justify-center ${config?.bg}`}
                >
                  <i className={config?.icon}></i>
                </div>
                <p className="font-medium text-slate-800">{item.status}</p>
                <p className="text-sm text-slate-500">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>

   
      <div className="w-full flex justify-center">
        <div className="card33 grid grid-cols-1 gap-6 w-full">
          <div className="rounded-2xl p-6 bg-white/70 backdrop-blur shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Today’s Skill Development
            </h3>

           
            <div className="flex items-center gap-3 mb-6">
            

              <div className="relative flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-2 rounded-full
                  bg-gradient-to-r from-red-400 via-yellow-400 via-green-400 to-emerald-500"
                  style={{ width: `${getGrowthProgress(overallGrowth)}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {skills.map((s, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4 text-center bg-white shadow-sm border border-slate-100"
                >
                  <div
                    className={`mx-auto mb-2 h-10 w-10 rounded-full flex items-center justify-center
                    ${
                      s.color === "green"
                        ? "bg-green-100 text-green-600"
                        : s.color === "blue"
                        ? "bg-blue-100 text-blue-600"
                        : s.color === "purple"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {s.progress}%
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    {s.skill}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Past Performance */}
      <div className="w-full flex justify-center mt-6">
        <div className="past-performance rounded-2xl shadow-sm bg-gradient-to-r from-orange-50 via-white to-indigo-50 px-4 sm:px-6 py-4 sm:py-5">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Past Class Performance
          </h3>

          <div className="space-y-3">
            {pastActivities.length === 0 && (
              <p className="text-sm text-slate-400">
                No past performance data
              </p>
            )}

            {pastActivities.slice(0, 5).map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl bg-white/70 border border-slate-100 px-3 sm:px-4 py-2 sm:py-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-700">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-400">{item.date}</p>
                </div>
                <span className="text-sm font-semibold text-indigo-500">
                  {item.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="rounded-2xl mt-6 p-4 sm:p-5 bg-white/70 backdrop-blur shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Recent Activities
        </h3>

        {recentActivities.length === 0 ? (
          <div className="text-sm text-slate-400 text-center">
            No recent activities
          </div>
        ) : (
          recentActivities.map((a, i) => <p key={i}>{a.title}</p>)
        )}
      </div>


      


    </div>
  );
};

export default DailyPerformance;
