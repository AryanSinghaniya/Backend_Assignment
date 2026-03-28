import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
});

function App() {
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: ""
  });
  const [taskForm, setTaskForm] = useState({ title: "", description: "" });
  const [editTaskId, setEditTaskId] = useState("");
  const [editForm, setEditForm] = useState({ title: "", description: "" });
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const authHeaders = useMemo(
    () => ({ headers: { Authorization: `Bearer ${token}` } }),
    [token]
  );

  useEffect(() => {
    if (!token) {
      setUser(null);
      setTasks([]);
      return;
    }

    const bootstrap = async () => {
      try {
        const [meRes, tasksRes] = await Promise.all([
          api.get("/auth/me", authHeaders),
          api.get("/tasks", authHeaders)
        ]);
        setUser(meRes.data.data);
        setTasks(tasksRes.data.data);
      } catch (err) {
        localStorage.removeItem("token");
        setToken("");
        setError(err.response?.data?.message || "Session expired, please login again");
      }
    };

    bootstrap();
  }, [token, authHeaders]);

  const onAuthSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? authForm
        : { email: authForm.email, password: authForm.password };
      const res = await api.post(endpoint, payload);

      localStorage.setItem("token", res.data.data.token);
      setToken(res.data.data.token);
      setAuthForm({ name: "", email: "", password: "", adminCode: "" });
      setMessage(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const onCreateTask = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await api.post("/tasks", taskForm, authHeaders);
      setTasks((prev) => [res.data.data, ...prev]);
      setTaskForm({ title: "", description: "" });
      setMessage("Task created successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create task");
    }
  };

  const onToggleTask = async (task) => {
    setError("");
    setMessage("");
    try {
      const res = await api.patch(
        `/tasks/${task.id}`,
        { completed: !task.completed },
        authHeaders
      );
      setTasks((prev) => prev.map((t) => (t.id === task.id ? res.data.data : t)));
      setMessage("Task updated");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task");
    }
  };

  const onDeleteTask = async (taskId) => {
    setError("");
    setMessage("");
    try {
      await api.delete(`/tasks/${taskId}`, authHeaders);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      setMessage("Task deleted");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete task");
    }
  };

  const onStartEdit = (task) => {
    setEditTaskId(task.id);
    setEditForm({ title: task.title, description: task.description || "" });
    setError("");
    setMessage("");
  };

  const onCancelEdit = () => {
    setEditTaskId("");
    setEditForm({ title: "", description: "" });
  };

  const onSaveEdit = async (event, taskId) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await api.patch(
        `/tasks/${taskId}`,
        {
          title: editForm.title,
          description: editForm.description
        },
        authHeaders
      );
      setTasks((prev) => prev.map((t) => (t.id === taskId ? res.data.data : t)));
      setEditTaskId("");
      setEditForm({ title: "", description: "" });
      setMessage("Task updated");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task");
    }
  };

  const onLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    setTasks([]);
    setMessage("Logged out");
    setError("");
  };

  return (
    <div className="page">
      <div className="backdrop" aria-hidden="true" />
      <main className="shell">
        <header className="head">
          <h1>PrimeTrade Assignment Portal</h1>
          <p>JWT auth, role-aware dashboard, and versioned task API integration</p>
        </header>

        {error ? <p className="notice error">{error}</p> : null}
        {message ? <p className="notice ok">{message}</p> : null}

        {!token ? (
          <section className="panel">
            <div className="panel-title-row">
              <h2>{isRegister ? "Create account" : "Sign in"}</h2>
              <button className="ghost" onClick={() => setIsRegister((v) => !v)}>
                {isRegister ? "Have an account? Login" : "Need an account? Register"}
              </button>
            </div>

            <form className="grid-form" onSubmit={onAuthSubmit}>
              {isRegister ? (
                <label>
                  Name
                  <input
                    value={authForm.name}
                    onChange={(e) => setAuthForm((prev) => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </label>
              ) : null}
              <label>
                Email
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm((prev) => ({ ...prev, password: e.target.value }))}
                  required
                />
              </label>
              {isRegister ? (
                <label>
                  Admin Invite Code (optional)
                  <input
                    value={authForm.adminCode}
                    onChange={(e) =>
                      setAuthForm((prev) => ({ ...prev, adminCode: e.target.value }))
                    }
                    placeholder="Use company/admin code"
                  />
                </label>
              ) : null}
              <button className="cta" type="submit" disabled={loading}>
                {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
              </button>
            </form>
          </section>
        ) : (
          <section className="panel">
            <div className="panel-title-row">
              <h2>Dashboard</h2>
              <div className="user-chip">
                <span>{user?.name}</span>
                <strong>{user?.role}</strong>
                <button className="ghost" onClick={onLogout}>
                  Logout
                </button>
              </div>
            </div>

            <form className="grid-form" onSubmit={onCreateTask}>
              <label>
                Task title
                <input
                  value={taskForm.title}
                  onChange={(e) => setTaskForm((prev) => ({ ...prev, title: e.target.value }))}
                  minLength={3}
                  required
                />
              </label>
              <label>
                Description
                <textarea
                  rows={3}
                  value={taskForm.description}
                  onChange={(e) =>
                    setTaskForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                />
              </label>
              <button className="cta" type="submit">
                Create task
              </button>
            </form>

            <div className="task-list">
              {tasks.length === 0 ? (
                <p className="empty">No tasks yet. Create your first one.</p>
              ) : (
                tasks.map((task) => (
                  <article className="task-item" key={task.id}>
                    <div className="task-content">
                      {editTaskId === task.id ? (
                        <form className="edit-form" onSubmit={(e) => onSaveEdit(e, task.id)}>
                          <label>
                            Title
                            <input
                              value={editForm.title}
                              minLength={3}
                              onChange={(e) =>
                                setEditForm((prev) => ({ ...prev, title: e.target.value }))
                              }
                              required
                            />
                          </label>
                          <label>
                            Description
                            <textarea
                              rows={2}
                              value={editForm.description}
                              onChange={(e) =>
                                setEditForm((prev) => ({
                                  ...prev,
                                  description: e.target.value
                                }))
                              }
                            />
                          </label>
                          <div className="task-actions">
                            <button className="cta" type="submit">
                              Save
                            </button>
                            <button className="ghost" type="button" onClick={onCancelEdit}>
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <h3>{task.title}</h3>
                          <p>{task.description || "No description"}</p>
                          <p className="status-pill">
                            {task.completed ? "Completed" : "Pending"}
                          </p>
                        </>
                      )}
                    </div>
                    <div className="task-actions">
                      <button className="ghost" onClick={() => onToggleTask(task)}>
                        {task.completed ? "Mark pending" : "Mark done"}
                      </button>
                      <button className="ghost" onClick={() => onStartEdit(task)}>
                        Edit
                      </button>
                      <button className="danger" onClick={() => onDeleteTask(task.id)}>
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
