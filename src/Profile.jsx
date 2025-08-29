import React from "react";
import "../styles.css";

export default function Profile({ username, token, handleLogout, setShowProfile }) {
  return (
    <div className="login-container">
      <div className="background-animation"></div>

      <div className="dashboard-container">
        <div className="profile-card">
          <h2>Perfil</h2>
          <p>Usuario: {username}</p>

          {/* Botón para volver al Dashboard */}
          <button
            className="login-btn"
            onClick={() => setShowProfile(false)}
          >
            Volver
          </button>

          {/* Botón para cerrar sesión */}
          <button
            className="logout-button"
            onClick={handleLogout}
            style={{ marginTop: "10px" }}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
}
