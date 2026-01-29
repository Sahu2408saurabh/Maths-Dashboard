import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Recent.css";

const recentData = [
  {
    id: 1,
    title: "New user registered",
    desc: "Rahul Sharma joined the platform",
    time: "2 mins ago",
  },
  {
    id: 2,
    title: "Campaign sent",
    desc: "Email campaign sent to 1,250 users",
    time: "20 mins ago",
  },
  {
    id: 3,
    title: "Payment received",
    desc: "₹4,999 subscription payment received",
    time: "1 hour ago",
  },
  {
    id: 4,
    title: "Template updated",
    desc: "Marketing email template edited",
    time: "3 hours ago",
  },
  {
    id: 5,
    title: "New admin added",
    desc: "Admin access given to Ankit",
    time: "Yesterday",
  },
];

const Recent = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredData = recentData.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase())
  );

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/daily_performance");
    }
  };

  return (
    <div className="recent-card">
      {/* Header */}
      <div className="recent-header">
        <div className="header-left">
          <button className="arrow" onClick={handleBack}>
            ←
          </button>
          <h1>Recent Activities</h1>
        </div>

        <input
          type="text"
          placeholder="Search activity..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

    
      <div className="recent-list">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div className="recent-item" key={item.id}>
              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

              <span className="time">{item.time}</span>
            </div>
          ))
        ) : (
          <p className="no-data">No activity found</p>
        )}
      </div>
    </div>
  );
};

export default Recent;
