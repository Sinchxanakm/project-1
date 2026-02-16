import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Registration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const API = "http://localhost:5000";

  const registerUser = async () => {
    await fetch(`${API}/api/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    alert("User registered successfully!");
    setName("");
    setEmail("");
    setPassword("");
    navigate("/tasks");
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🎯 Student Task Manager</h1>
        <p>Create your account to get started</p>
      </div>

      <div className="container">
        <div className="card">
          <h3>👤 Register User</h3>
          <div className="form-group">
            <input
              className="input"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              className="input"
              placeholder="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              className="input"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn" onClick={registerUser}>
            Create Account
          </button>
          <button 
            className="btn" 
            style={{marginTop: "10px", backgroundColor: "#6c757d"}}
            onClick={() => navigate("/tasks")}
          >
            Go to Tasks
          </button>
        </div>
      </div>
    </div>
  );
}

export default Registration;