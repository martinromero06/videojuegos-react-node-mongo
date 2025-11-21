import { useEffect, useState } from "react";
import { API_URL } from "./config";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    obtenerFavoritos();
  }, []);

  async function obtenerFavoritos() {
    const res = await fetch(`${API_URL}/favorites/`);
    const data = await res.json();
    setFavorites(data);
  }

  async function eliminarFavorito(id) {
    await fetch(`${API_URL}/favorites/${id}`, {
      method: "DELETE"
    });

    obtenerFavoritos();
  }

  return (
    <div>
      <h1>Mis Favoritos</h1>

      <div className="games-grid">

        {favorites.map((f) => (
          <div key={f._id} className="game-card">
            <img src={f.image} alt={f.name} />
            <h3>{f.name}</h3>

            <button 
              className="fav-btn delete" 
              onClick={() => eliminarFavorito(f._id)}
            >
              Eliminar
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Favorites;
