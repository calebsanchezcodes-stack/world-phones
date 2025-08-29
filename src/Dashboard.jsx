import React, { useEffect, useState } from "react";
import "../styles.css";

export default function Dashboard({ username, token, handleLogout, setShowProfile }) {
  const [products, setProducts] = useState([]);

  // Obtener productos desde la API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products", {
          headers: {
            "Authorization": `Bearer ${token}` // usar token si quieres endpoints protegidos
          }
        });
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        } else {
          console.error("Error al cargar productos");
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, [token]);

  return (
    <div className="login-container">
      <div className="background-animation"></div>

      {/* Botón de Perfil */}
      <button
        className="profile-button"
        onClick={() => setShowProfile(true)}
        title="Perfil"
      >
        👤
      </button>

      <div className="dashboard-container">

        <div className="home-card">
          <h2>📱 Productos</h2>
          {products.length > 0 ? (
            <ul>
              {products.map((p) => (
                <li key={p._id}>{p.name} - ${p.price}</li>
              ))}
            </ul>
          ) : (
            <p>No hay productos disponibles.</p>
          )}
        </div>

        <div className="home-card">
          <h2>🛠 Servicios</h2>
          <p>Servicios disponibles en tu app.</p>
          <button className="login-btn">Ver Servicios</button>
        </div>

        <div className="home-card">
          <h2>📊 Estadísticas</h2>
          <p>Datos y reportes importantes.</p>
          <button className="login-btn">Ver Estadísticas</button>
        </div>

      </div>
    </div>
  );
}
