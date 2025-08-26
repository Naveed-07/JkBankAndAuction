import React, { useState } from "react";
import "../css/main.css";

interface ClientLoginProps {
  onLogin: () => void; // callback to set isLoggedIn
}

const ClientLogin: React.FC<ClientLoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Only one valid client
    const CLIENT_USERNAME = "AfsalAppu";
    const CLIENT_PASSWORD = "Appu@afsal4854";

    if (username === CLIENT_USERNAME && password === CLIENT_PASSWORD) {
      onLogin(); // set isLoggedIn = true in App.tsx
      setError("");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-page">
      <div className="container login-container">
        <h2>Client Login</h2>
        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn primary">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default ClientLogin;
