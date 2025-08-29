import { useState } from "react";
import "../styles.css";

export default function Signup({ handleBackToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Cuenta creada correctamente. Ahora puedes iniciar sesión.");
        handleBackToLogin();
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Error al conectarse al servidor");
      console.error(err);
    }
  };

  return (
    <div className="login-container">
      <div className="background-animation"></div>

      <div className="login-card">
        <h1 className="login-title"> Crear Cuenta</h1>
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
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            Crear Cuenta
          </button>
        </form>

        <div className="login-links">
          <button className="link-btn" onClick={handleBackToLogin}>
            Volver al login
          </button>
        </div>
      </div>
    </div>
  );
}
