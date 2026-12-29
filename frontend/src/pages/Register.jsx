import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (form.name.trim().length < 2) return setError("Name must contain at least 2 characters.");
    if (form.password.length < 8) return setError("Password must contain at least 8 characters.");
    try { setBusy(true); await register(form); navigate("/", { replace: true }); }
    catch (err) { setError(err.response?.data?.message || "Could not create account."); }
    finally { setBusy(false); }
  }

  return (
    <main className="auth-page">
      <section className="auth-aside"><div className="auth-brand">taskflow<i>.</i></div><div><p className="eyebrow">START WITH A PLAN</p><h1>Turn intentions into done.</h1><p>Create a space for your tasks and make steady progress every day.</p></div><span className="aside-foot">A WEEK 3 MERN PROJECT</span></section>
      <section className="auth-panel"><div className="auth-form-wrap"><p className="eyebrow">GET STARTED</p><h2>Create account</h2><p className="muted">It only takes a moment.</p>
        <form onSubmit={submit}>
          <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input type="password" minLength="8" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /><small>At least 8 characters.</small></label>
          {error && <p className="error-text">{error}</p>}
          <button className="button button-primary full-button" disabled={busy}>{busy ? "Creating..." : "Create account"}</button>
        </form>
        <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
      </div></section>
    </main>
  );
}
