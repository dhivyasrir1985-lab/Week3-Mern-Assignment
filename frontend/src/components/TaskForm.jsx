import React, { useState, useEffect } from "react";

const empty = { title: "", description: "", priority: "medium", dueDate: "" };

export default function TaskForm({ initialTask, onSave, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || "",
        description: initialTask.description || "",
        priority: initialTask.priority || "medium",
        dueDate: initialTask.dueDate ? new Date(initialTask.dueDate).toISOString().slice(0, 10) : ""
      });
    } else setForm(empty);
  }, [initialTask]);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (form.title.trim().length < 2) return setError("Please enter a title with at least 2 characters.");
    setError("");
    await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
    setForm(empty);
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <div className="form-heading">
        <div><p className="eyebrow">{initialTask ? "UPDATE TASK" : "NEW TASK"}</p><h2>{initialTask ? "Edit task" : "What needs doing?"}</h2></div>
        {onCancel && <button type="button" className="icon-button" onClick={onCancel} aria-label="Close form">×</button>}
      </div>
      <label>Task title<input name="title" value={form.title} onChange={update} placeholder="e.g. Finish the React assignment" maxLength="120" required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={update} placeholder="Add a few details..." rows="3" /></label>
      <div className="form-row">
        <label>Priority<select name="priority" value={form.priority} onChange={update}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
        <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={update} /></label>
      </div>
      {error && <p className="error-text">{error}</p>}
      <button className="button button-primary" type="submit">{initialTask ? "Save changes" : "Add task"}</button>
    </form>
  );
}
