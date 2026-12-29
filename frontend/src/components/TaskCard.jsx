import React from "react";
export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  return (
    <article className={`task-card ${task.status === "completed" ? "is-complete" : ""}`}>
      <button className={`check-button ${task.status === "completed" ? "checked" : ""}`} onClick={() => onStatus(task)} aria-label="Toggle completed">
        {task.status === "completed" ? "✓" : ""}
      </button>
      <div className="task-body">
        <div className="task-title-row"><h3>{task.title}</h3><span className={`priority priority-${task.priority}`}>{task.priority}</span></div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`status status-${task.status}`}>{task.status.replace("-", " ")}</span>
          {task.dueDate && <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>}
        </div>
      </div>
      <div className="task-actions">
        <button className="text-button" onClick={() => onEdit(task)}>Edit</button>
        <button className="text-button danger-text" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </article>
  );
}
