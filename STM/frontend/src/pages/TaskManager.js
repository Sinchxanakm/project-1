import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TaskManager() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const API = "http://localhost:5000";

  const fetchTasks = async () => {
    const res = await fetch(`${API}/api/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    await fetch(`${API}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/api/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🎯 Student Task Manager</h1>
        <p>Organize your academic life with style</p>
        <button 
          className="btn" 
          style={{backgroundColor: "#6c757d"}}
          onClick={() => navigate("/")}
        >
          Back to Registration
        </button>
      </div>

      <div className="container">
        <div className="card">
          <h3>📝 Add New Task</h3>
          <div className="form-group">
            <input
              className="input"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              className="input"
              placeholder="Task Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <button className="btn" onClick={addTask}>
            Add Task
          </button>
        </div>
      </div>

      <div className="tasks-section">
        <h3>📋 Your Tasks</h3>
        {tasks.length === 0 ? (
          <div className="empty-state">
            No tasks yet. Add your first task above! 🚀
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="task-item">
              <div className="task-content">
                <h4>{task.title}</h4>
                <p>{task.description}</p>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskManager;