import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    try { setBusy(true); await login(form); navigate("/", { replace: true }); }
    catch (err) { setError(err.response?.data?.message || "Could not log in."); }
    finally { setBusy(false); }
  }

  return (
    <main className="auth-page">
      <section className="auth-aside"><div className="auth-brand">taskflow<i>.</i></div><div><p className="eyebrow">MAKE ROOM FOR PROGRESS</p><h1>One clear task at a time.</h1><p>Keep your work organised, stay focused, and see your progress add up.</p></div><span className="aside-foot">A WEEK 3 MERN PROJECT</span></section>
      <section className="auth-panel"><div className="auth-form-wrap"><p className="eyebrow">WELCOME BACK</p><h2>Log in</h2><p className="muted">Enter your account details to continue.</p>
        <form onSubmit={submit}>
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
          {error && <p className="error-text">{error}</p>}
          <button className="button button-primary full-button" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button>
        </form>
        <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
      </div></section>
    </main>
  );
}
