import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Plus, Search, ClipboardList } from "lucide-react";

import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API
});

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/tasks", {
        params: { search, status, priority }
      });

      setTasks(response.data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [search, status, priority]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const saveTask = async (taskData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, taskData);
        setNotice("Task updated successfully!");
      } else {
        await api.post("/tasks", taskData);
        setNotice("Task created successfully!");
      }

      setShowForm(false);
      setEditingTask(null);
      await fetchTasks();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
      return false;
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await api.delete(`/tasks/${id}`);
      setNotice("Task deleted successfully!");
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
      setNotice("Task status updated!");
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    }
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const openCreateForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">
            <ClipboardList size={25} />
          </div>
          <div>
            <h2>TaskFlow</h2>
            <p>Organize. Prioritize. Achieve.</p>
          </div>
        </div>

        <button className="primary-btn" onClick={openCreateForm}>
          <Plus size={18} /> Add New Task
        </button>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <h1>Task Dashboard</h1>
            <p>Manage your daily activities and stay productive.</p>
          </div>
        </section>

        {notice && (
          <div className="success-message">
            {notice}
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        <Dashboard tasks={tasks} />

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>View and manage your tasks.</p>
            </div>
          </div>

          <div className="filters">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading tasks...</div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={openEditForm}
              onDelete={deleteTask}
              onStatusChange={updateStatus}
            />
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 TaskFlow. Built with the MERN Stack.</p>
      </footer>

      {showForm && (
        <TaskForm
          onClose={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
          onSave={saveTask}
          editingTask={editingTask}
        />
      )}
    </div>
  );
}

export default App;