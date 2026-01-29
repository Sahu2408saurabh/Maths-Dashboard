import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import { oratricslogo } from "../../Assets/index";
import {
  ChevronDownIcon,
  ArrowDownTrayIcon,
  HomeIcon,
  UserIcon,
  CubeIcon,
  ClipboardDocumentListIcon,
  CalendarDaysIcon,
  BookOpenIcon,
  ChartBarIcon,
  PaintBrushIcon,
  PencilIcon,
  StarIcon,
  CheckCircleIcon,
  GiftIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import "./Navbar.css";
import { BookOnline } from "@mui/icons-material";

//Akshansh Icons From Luicde React

import {
  House,
  User,
  NotepadText,
  Calendar,
  ChartColumn,
  Pencil,
  Calculator,
  Gamepad2Icon,
  Download,
  BookOpen,
  Award,
  Gift,
  Zap,
  Star,
  Trophy,
  Flame,
  BadgeQuestionMark,
  Brain,
  BookMarked,
  ChevronDown,
} from "lucide-react";

import CountUp from "react-countup";

const menuItems = [
  {
    text: "Dashboard",
    icon: House,
    path: "/",
    iconColor: "linear-gradient(90deg, #3136f2, #6f3dec)",
  },
  {
    text: "Profile",
    icon: User,
    path: "/profile",
    iconColor: "linear-gradient(90deg, #C084FC, #9333EA)",
  },
  {
    text: "Class Summary",
    icon: NotepadText,
    path: "/course",
    iconColor: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
  },
  {
    text: "Attendance",
    icon: Calendar,
    path: "/attendance",
    iconColor: "linear-gradient(90deg, #60A5FA, #2563EB)",
  },
  // { text: "My Curriculum", icon: BookOpenIcon, path: "/curriculum", iconColor: "#00BCD4" },
  {
    text: "Performance",
    icon: ChartColumn,
    path: "/daily_performance",
    iconColor: "linear-gradient(135deg, #22C55E, #84CC16)",
  },
  {
    text: "Activity Classes",
    icon: Pencil,
    iconColor: "linear-gradient(90deg, #F97316)",
    submenu: [
      {
        text: "Activity Class",
        path: "/activityclass",
        icon: Brain,
        iconColor: "#4CAF50",
      },
      {
        text: "Saved Activity Classes",
        path: "/viewnotes",
        icon: BookMarked,
        iconColor: "#673AB7",
      },
    ],
  },
  {
    text: "Quiz",
    icon: Calculator,
    path: "/quiz",
    iconColor: "linear-gradient(135deg, #A855F7)",
  },
  {
    text: "Maths Games",
    icon: Gamepad2Icon,
    path: "/game",
    iconColor: "linear-gradient(135deg, #F472B6, #EC4899)",
    alert: "new",
  },
  {
    text: "Downloads",
    icon: Download,
    path: "/download",
    iconColor: "linear-gradient(135deg, #34D399, #34D399)",
  },

  {
    text: "Homework",
    icon: BookOpen,
    path: "/homework",
    iconColor: "linear-gradient(135deg, #FACC15, #EAB308)",
  },

  {
    text: "Milestones",
    icon: Award,
    path: "/achivement",
    iconColor: "linear-gradient(135deg, #FB923C, #F97316)",
  },

  {
    text: "Rewards",
    icon: Gift,
    path: "/reward",
    iconColor: "linear-gradient(135deg, #34D399, #34D399)",
  },
  {
    text: "Help",
    icon: BadgeQuestionMark,
    path: "/help",
    iconColor: "linear-gradient(135deg, #bf240f, #962c1e)",
  },
];

const Navbar = ({ isCollapsed, isMobileOpen, onCloseMobile }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [userName, setUserName] = useState("User");
  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState({});

  const [formData, setFormData] = useState({
    name: "Akshansh",
    designation: "Learner",
    level: 5,
    xp: 1250,
    streak: 3,
    performance: 89,
    badge: 12,
    trophie: 2,
    levelProgress: 54,
  });

  const progress = [
    {
      text: "Performance",
      icon: Zap,
      iconColor: "#10B981",
      value: formData.performance,
      background: "#D1FAE5",
      color: "#047857",
    },
    {
      text: "Badges",
      icon: Star,
      iconColor: "#A855F7",
      value: formData.badge,
      background: "#E8E5FF",
      color: "#7E22CE",
    },
    {
      text: "Trophies",
      icon: Trophy,
      iconColor: "#EA580C",
      value: formData.trophie,
      background: "#FED7AA",
      color: "#C2410C",
    },
  ];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.name) {
      setUserName(user.name);
    }
  }, []);

  useEffect(() => {
    if (isCollapsed) {
      setOpenSubMenu({}); // Close all submenus when sidebar collapses
    }
  }, [isCollapsed]);

  const handleMenuItemClick = (path, hasSubMenu, text) => {
    if (hasSubMenu) {
      setOpenSubMenu((prev) => ({
        ...prev,
        [text]: !prev[text],
      }));
    } else {
      navigate(path);
      if (isMobileOpen) {
        onCloseMobile();
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    setOpenLogoutDialog(false);
  };

  const [levelProgress, setLevelProgress] = useState(0);
  useEffect(() => {
    setLevelProgress(formData.levelProgress); // or from JSON
  }, []);

  return (
    <nav
      className={`sidebar bg-white shadow-glass flex flex-col p-1  ${
        isCollapsed ? "collapsed" : ""
      } ${isMobileOpen ? "open-mobile" : ""}`}
    >
      <div className="flex items-center justify-center mb-3 lg:mb-4">
        <img
          src="https://www.oratrics.com/assets/oratricslogo.webp"
          alt="oratrics"
          className={`flex-shrink-0 transition-all duration-300 ${
            isCollapsed
              ? "w-15 h-15 rounded-full bg-white shadow-md"
              : "w-auto h-14"
          }`}
        />
      </div>

      <div className="flex-grow overflow-y-auto scrollbar-thin ">
        {isCollapsed ? (
          ""
        ) : (
          <div>
            <div className="w-full rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 mx-1 px-5 py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-400 flex items-center justify-center text-white">
                    <Trophy size={22} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      Level{" "}
                      <CountUp start={0} end={formData.level} duration={1.2} />
                    </p>
                    <p className="text-[10px] text-gray-500=">
                      <CountUp start={0} end={formData.xp} duration={0.9} /> /
                      1500 XP
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-100 text-orange-500 text-sm font-medium">
                  <Flame size={16} />
                  <CountUp start={0} end={formData.streak} duration={1.8} />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 h-2 w-full rounded-full bg-white overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500
               transition-all duration-1000 ease-out"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
            </div>
            <div className="flex justify-center gap-3 ">
              {progress.map((item) => (
                <div
                  className="w-[80px] flex flex-col p-[15px] justify-center items-center rounded-xl my-[10px]"
                  style={{ background: item.background }}
                >
                  <item.icon stroke={item.iconColor} />

                  {/* Animated Value */}
                  <p
                    className="font-bold cursor-default"
                    style={{ color: item.color }}
                  >
                    <CountUp start={0} end={item.value} duration={1.9} />
                  </p>

                  <p className="text-[10px] cursor-default text-[#6B7280] font-bold font-sans">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <ul className="space-y-2 overflow-x-hidden">
          {menuItems.map((item) => (
            <React.Fragment key={item.text}>
              <li>
                <button
                  className={`flex items-center w-full space-x-3 p-3 rounded-xl hover:bg-indigo-50 transition-all duration-200 ${
                    pathname === item.path
                      ? "bg-indigo-100 border-l-6 text-primary-dark font-semibold"
                      : "text-gray-700"
                  }`}
                  onClick={() =>
                    handleMenuItemClick(item.path, !!item.submenu, item.text)
                  }
                >
                  <item.icon
                    className="w-5 h-5 flex-shrink-0 p-[6px]  rounded-xl"
                    style={{
                      width: "35px",
                      height: "35px",
                      color: "white",
                      background: `${item.iconColor}`,
                      borderRadius: "",
                    }}
                  />
                  <span className="sidebar-text text-gray-800 font-medium flex-grow text-left">
                    {item.text}
                  </span>
                  {item.alert && (
                    <span className="text-[#047857] font-bold bg-[#D1FAE5] text-[8px] p-[3px] rounded-xl">
                      {item.alert.toUpperCase()}
                    </span>
                  )}
                </button>
              </li>
              {item.submenu && openSubMenu[item.text] && (
                <ul className="pl-6 space-y-2 animate-slide-down">
                  {item.submenu.map((subItem) => (
                    <li key={subItem.text}>
                      <button
                        className={`flex items-center w-full space-x-3 p-2 rounded-lg hover:bg-indigo-50 transition-all duration-200 ${
                          pathname === subItem.path
                            ? "bg-indigo-100 text-primary-dark font-semibold"
                            : "text-gray-700"
                        }`}
                        onClick={() => {
                          handleMenuItemClick(subItem.path, false);
                          // openCollapse
                        }}
                      >
                        <subItem.icon
                          className="w-6 h-6 flex-shrink-0"
                          style={{ color: subItem.iconColor }}
                        />
                        <span className="sidebar-text text-gray-700 flex-grow text-left">
                          {subItem.text}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6 border-t border-gray-200">
        <div className="flex items-center space-x-3 p-3 rounded-xl hover:bg-indigo-50 transition-all duration-200">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-md">
            {formData.name.charAt(0)}
          </div>
          <div className="sidebar-text">
            <p className="font-semibold text-gray-800">{formData.name}</p>
            <p className="text-sm text-gray-600">{formData.designation}</p>
          </div>
        </div>
      </div>

      {openLogoutDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white p-6 rounded-xl shadow-glass max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Confirm Logout
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to log out?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                onClick={() => setOpenLogoutDialog(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-accent-1 text-white rounded-lg hover:bg-red-600 transition-colors"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
