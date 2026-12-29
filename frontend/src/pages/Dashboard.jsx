import React from "react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import ImageUpload from "../components/ImageUpload";

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [priority, setPriority] = useState("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    try {
      setLoading(true);
      const params = {};
      if (filter !== "all") params.status = filter;
      if (priority !== "all") params.priority = priority;
      if (search.trim()) params.search = search.trim();
      const { data } = await api.get("/tasks", { params });
      setTasks(data);
      setError("");
    } catch (err) { setError(err.response?.data?.message || "Could not load tasks."); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadTasks(); }, [filter, priority, search]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "completed").length,
    active: tasks.filter((task) => task.status !== "completed").length
  }), [tasks]);

  async function saveTask(payload) {
    try {
      if (editing) await api.put(`/tasks/${editing._id}`, payload);
      else await api.post("/tasks", payload);
      setEditing(null); setShowForm(false); await loadTasks();
    } catch (err) { setError(err.response?.data?.message || "Could not save task."); }
  }

  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;
    try { await api.delete(`/tasks/${id}`); await loadTasks(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete task."); }
  }

  async function toggleStatus(task) {
    const status = task.status === "completed" ? "pending" : "completed";
    try { await api.put(`/tasks/${task._id}`, { status }); await loadTasks(); }
    catch (err) { setError(err.response?.data?.message || "Could not update task."); }
  }

  function editTask(task) { setEditing(task); setShowForm(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function newTask() { setEditing(null); setShowForm(true); }

  return (
    <div className="dashboard">
      <section className="welcome-row">
        <div><p className="eyebrow">YOUR WORKSPACE</p><h1>Good to see you, {user?.name?.split(" ")[0] || "there"}.</h1><p className="muted">A little progress each day adds up.</p></div>
        <button className="button button-primary" onClick={newTask}>＋ New task</button>
      </section>

      <section className="stats-grid">
        <div className="stat-card"><span className="stat-label">TASKS SHOWN</span><strong>{stats.total}</strong><span className="stat-note">Based on current filters</span></div>
        <div className="stat-card"><span className="stat-label">ACTIVE</span><strong>{stats.active}</strong><span className="stat-note">Still in progress</span></div>
        <div className="stat-card"><span className="stat-label">COMPLETED</span><strong>{stats.completed}</strong><span className="stat-note">Finished tasks</span></div>
      </section>

      <div className="dashboard-grid">
        <section className="tasks-section">
          <div className="section-heading"><div><p className="eyebrow">TASK OVERVIEW</p><h2>Your tasks</h2></div><span className="muted">{tasks.length} result(s)</span></div>
          <div className="filter-bar">
            <input className="search-input" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status"><option value="all">All status</option><option value="pending">Pending</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Filter by priority"><option value="all">All priority</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
          </div>
          {error && <p className="error-banner">{error}</p>}
          {loading ? <div className="empty-state">Loading your tasks…</div> :
            tasks.length ? <div className="task-list">{tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={editTask} onDelete={deleteTask} onStatus={toggleStatus} />)}</div> :
            <div className="empty-state"><div className="empty-mark">✓</div><h3>No tasks found</h3><p>Try changing the filters or add a new task.</p><button className="button button-secondary button-small" onClick={newTask}>Create a task</button></div>}
        </section>

        <aside className="side-column">
          {showForm && <TaskForm initialTask={editing} onSave={saveTask} onCancel={() => { setShowForm(false); setEditing(null); }} />}
          <ImageUpload currentAvatar={user?.avatar} onUploaded={(avatar) => setUser({ ...user, avatar })} />
          <div className="tip-card"><p className="eyebrow">A SMALL REMINDER</p><p>Break big work into small tasks. Finish one, then move to the next.</p></div>
        </aside>
      </div>
    </div>
  );
}
