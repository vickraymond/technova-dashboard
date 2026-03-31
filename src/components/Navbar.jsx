import React, { memo } from "react";

const Navbar = memo(function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>TechNova</h1>
      </div>
      <div className="navbar-user">
        <span className="welcome-text">Welcome, Aigbologa</span>
        <div className="avatar">A</div>
      </div>
    </nav>
  );
});

export default Navbar;