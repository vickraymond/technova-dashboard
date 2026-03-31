import React, { lazy, Suspense } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const UserOverview = lazy(() => import("./UserOverview"));
const ActivityLogs = lazy(() => import("./ActivityLogs"));

function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area">
          <Suspense fallback={<div className="loading">Loading...</div>}>
            <UserOverview />
            <ActivityLogs />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;