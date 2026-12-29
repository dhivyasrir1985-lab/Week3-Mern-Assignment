import React from "react";
import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/login"); }

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">task<span>flow</span><i>.</i></NavLink>
        <div className="top-actions">
          <span className="user-chip">{user?.name || "Account"}</span>
          <button className="button button-quiet button-small" onClick={signOut}>Log out</button>
        </div>
      </header>
      <main className="main-content"><Outlet /></main>
      <footer className="footer">WEEK 3 · FULL STACK MERN PRACTICE PROJECT</footer>
    </div>
  );
}
