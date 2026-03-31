import React, { memo } from "react";

const Sidebar = memo(function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>TechNova</h2>
      </div>
      <ul className="sidebar-nav">
        <li className="nav-item active">📊 Dashboard</li>
        <li className="nav-item">👤 Profile</li>
        <li className="nav-item">📈 Analytics</li>
        <li className="nav-item">⚙️ Settings</li>
        <li className="nav-item logout">🚪 Logout</li>
      </ul>
    </aside>
  );
});

export default Sidebar;