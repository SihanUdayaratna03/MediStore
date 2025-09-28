 import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      <Link to="/users/new">Register User</Link>
      <span style={{marginLeft:"auto",color:"#35a63aff"}}>{loc.pathname}</span>
    </nav>
  );
}

 