import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    obtenerFavoritos();
  }, []);

  async function obtenerFavoritos() {
    const res = await fetch("http://localhost:3000/favorites");
    const data = await res.json();
    setFavorites(data);
  }

  async function eliminarFavorito(id) {
    await fetch(`http://localhost:3000/favorites/${id}`, {
      method: "DELETE"
    });

    obtenerFavoritos(); // refrescar lista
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
