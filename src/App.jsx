import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Topbar from "./components/Topbar";
import Challenge from "./components/Challenge";
import Progress from "./components/Progress";
import Instructor from "./components/Instructor";
import Upcoming from "./components/Upcoming";
import Quicktips from "./components/Quicktips";
import Middle from "./components/Middle_Content/Middle";
import DailyPerformance from "./pages/DailyPerformance.jsx";
import { Routes, Route } from "react-router-dom";
import Profile from "./pages/Profile.jsx";
import Course from "./pages/Course.jsx";
import Attedence from "./pages/Attedence.jsx";
import ActivityClass from "./pages/ActivityClass.jsx";
import ViewNote from "./pages/ViewNote.jsx";
import Recent from "./pages/Recent.jsx";


import "./App.css";

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  const handleMenuClick = () => {
    if (window.innerWidth < 1024) {
      setIsMobileOpen(true);
    } else {
      toggleSidebar();
    }
  };

  return (
    <BrowserRouter>
      <div className="flex h-screen">
        <div
          className={`fixed left-0 top-0 h-screen w-[280px] z-40 transition-transform duration-300
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0`}
        >
          <Navbar
            isCollapsed={isCollapsed}
            isMobileOpen={isMobileOpen}
            onCloseMobile={() => setIsMobileOpen(false)}
          />
        </div>

        {isMobileOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
        )}

        <div
          className={`flex flex-col w-full transition-all duration-300
          ${isCollapsed ? "lg:ml-[100px]" : "lg:ml-[280px]"}`}
        >
          <div className="sticky top-0 z-50 bg-white">
            <Topbar onMenuClick={handleMenuClick} />
          </div>

          <div className="flex-1 overflow-y-auto bg-[#FAF5FF] p-4 sm:p-6 lg:p-3">
            <div className="bg-gray-50 min-h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="lg:col-span-2 space-y-6">
                   <Routes>

                      <Route path="/" element={<Middle />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/course" element={<Course />} />
                      <Route path="/attendance" element={<Attedence />} />

                   
                      <Route path="/daily_performance" element={<DailyPerformance />} />

                      <Route path="/activityclass" element={<ActivityClass />} /> 
                      <Route path="/viewnotes" element={<ViewNote />} />
                      <Route path="/daily_performance/recent" element={ <Recent />} />

                    </Routes>
                </div>

                {/* <div className="lg:col-span-1 space-y-6"> */}
                  {/* <Challenge />
                  <Progress />
                  <Instructor />
                  <Upcoming />
                  <Quicktips /> */}
                {/* </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
     





    </BrowserRouter>
  );
}

export default App;
