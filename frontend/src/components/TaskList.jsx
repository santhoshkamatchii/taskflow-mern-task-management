import { CalendarDays, Pencil, Trash2 } from "lucide-react";

function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <h3>No tasks found</h3>
        <p>Create a new task or change your filters.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div className="task-card" key={task._id}>
          <div className="task-main">
            <div>
              <h3>{task.title}</h3>
              <p className="task-description">
                {task.description || "No description provided"}
              </p>
            </div>

            <div className="task-actions">
              <button
                className="icon-btn"
                onClick={() => onEdit(task)}
                title="Edit task"
              >
                <Pencil size={17} />
              </button>

              <button
                className="icon-btn delete-icon"
                onClick={() => onDelete(task._id)}
                title="Delete task"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>

          <div className="task-meta">
            <span className={`priority ${task.priority.toLowerCase()}`}>
              {task.priority} Priority
            </span>

            <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
              {task.status}
            </span>

            {task.dueDate && (
              <span className="due-date">
                <CalendarDays size={14} />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}

            <select
              className="status-select"
              value={task.status}
              onChange={(e) => onStatusChange(task._id, e.target.value)}
              aria-label={`Change status for ${task.title}`}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;