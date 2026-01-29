import express from "express";
import cors from "cors";

const app = express();


app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("🚀 Daily Performance API is running");
});

// Daily Performance API
app.get("/api/daily-performance/:studentId", (req, res) => {
  const { studentId } = req.params;

  res.status(200).json({
    success: true,
    studentId,
    studentName: "teststudent may",
    overallGrowth: "Needs Improvement",

    dailyPerformanceMetrics: [
      {
        status: "Attendance",
        description: "85% Completion",
        icon: "fas fa-check-circle",
        color: "green",
      },
      {
        status: "Focus",
        description: "100% On-Time",
        icon: "fas fa-bullseye",
        color: "blue",
      },
      {
        status: "Improvement",
        description: "Avg Score: 80",
        icon: "fas fa-chart-line",
        color: "purple",
      },
    //   {
    //     status: "Participation",
    //     description: "0 Sessions",
    //     icon: "fas fa-users",
    //     color: "yellow",
    //   },
    ],

    skillProgress: [
      {  progress: 20, color: "green" },
      {  progress: 40, color: "blue" },
      {  progress: 60, color: "purple" },
      { progress: 80, color: "orange" },
      
    ],

   recentActivities: [
  {
    title: "Public Speaking Practice",
    date: "27 Jan 2026",
    duration: "45 mins",
    status: "Completed",
  },
  {
    title: "Maths Problem Solving",
    date: "26 Jan 2026",
    duration: "30 mins",
    status: "Completed",
  },
  {
    title: "Confidence Building Exercise",
    date: "25 Jan 2026",
    duration: "40 mins",
    status: "In Progress",
  }
]
,
    pastClassPerformance: [
  {
    title: "Public Speaking – Level 1",
    date: "12 Jan 2026",
    score: "82%",
  },
  {
    title: "Story Telling Workshop",
    date: "08 Jan 2026",
    score: "76%",
  },
  {
    title: "Confidence Building Session",
    date: "05 Jan 2026",
    score: "80%",
  },
  {
    title: "Group Discussion Practice",
    date: "02 Jan 2026",
    score: "74%",
  },
  {
    title: "Voice Modulation Training",
    date: "30 Dec 2025",
    score: "78%",
  }
]
,
  });
});





// Server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
