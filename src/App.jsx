import { useState, useEffect } from "react";
import "../styles.css";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Signup from "./Signup";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null); // JWT
  const [showSignup, setShowSignup] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // 🔹 Detectar automáticamente si estamos en producción (Vercel) o local
  const API_URL =
    import.meta.env.VITE_API_URL ||
    (window.location.hostname === "localhost"
      ? "http://localhost:4000/api"
      : `${window.location.origin}/api`);

  // Mantener sesión al recargar
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    if (savedUser && savedToken) {
      setUser(savedUser);
      setToken(savedToken);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(username);
        setToken(data.token);
        localStorage.setItem("user", username);
        localStorage.setItem("token", data.token);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Error al conectarse al servidor");
      console.error(err);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setUsername("");
    setPassword("");
    setShowProfile(false);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  if (user && showProfile)
    return (
      <Profile
        username={user}
        token={token}
        handleLogout={handleLogout}
        setShowProfile={setShowProfile}
      />
    );

  if (user)
    return (
      <Dashboard
        username={user}
        token={token}
        handleLogout={handleLogout}
        setShowProfile={setShowProfile}
      />
    );

  if (showSignup)
    return <Signup handleBackToLogin={() => setShowSignup(false)} />;

  return (
    <div className="login-container">
      <div className="background-animation"></div>
      <div className="login-card">
        <h1 className="login-title">Clyx</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <span className="icon"></span>
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <span className="icon"></span>
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">
            Iniciar Sesión
          </button>
        </form>
        <div className="login-links">
          <a href="#" onClick={() => setShowSignup(true)}>
            Crear cuenta
          </a>
          <a href="#">¿Olvidaste tu contraseña?</a>
        </div>
      </div>
    </div>
  );
}
