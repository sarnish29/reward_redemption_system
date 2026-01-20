import React from "react";
import "./StudentHome.css";

const Home = () => {
  return (
    <div className="main-content1">
      <h1 className="page-title">Student Dashboard</h1>

      <div className="card-grid">
        {/* ROW 1 – LARGE */}
        <Card
          cls="detail-card large blue card-1"
          title="Student Name"
          value="Sarnish C"
        />
        <Card
          cls="detail-card large blue card-2"
          title="Register Number"
          value="7376222CT145"
        />
        <Card
          cls="detail-card large blue card-3"
          title="Department & Year"
          value="Computer Technology - 3rd Year"
        />

        {/* ROW 2 – SMALL */}
        <Card
          cls="detail-card small green card-4"
          title="Total Rewards Points"
          value="2000"
        />
        <Card
          cls="detail-card small amber card-5"
          title="Average Rewards Points"
          value="1500"
        />
        <Card
          cls="detail-card small red card-6"
          title="Next Redemption Date"
          value="25-05-2024"
        />
      </div>
    </div>
  );
};

const Card = ({ title, value, cls }) => (
  <div className={cls}>
    <div className="card-title">{title}</div>
    <div className="card-value">{value}</div>
  </div>
);

export default Home;
