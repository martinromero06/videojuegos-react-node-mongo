import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Favorites from "./Favorites";
import { API_URL } from "./config";

function App() {
  const [games, setGames] = useState([]);
  const [pagina, setPagina] = useState("catalogo");

  useEffect(() => {
    axios
      .get(`${API_URL}/games`)
      .then((response) => setGames(response.data))
      .catch((err) => console.log(err));
  }, []);

  async function agregarFavorito(game) {
    await fetch(`${API_URL}/favorites`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gameId: game.id,
        name: game.name,
        image: game.background_image
      })
    });

    alert("Agregado a favoritos");
  }

  return (
    <div className="container">

      <div className="nav">
        <button onClick={() => setPagina("catalogo")}>Catálogo</button>
        <button onClick={() => setPagina("favoritos")}>Favoritos</button>
      </div>

      {pagina === "catalogo" && (
        <div>
          <h1>Catálogo de Videojuegos</h1>
          <div className="games-grid">
            {games.map((game) => (
              <div key={game.id} className="game-card">
                <img src={game.background_image} alt={game.name} />
                <h3>{game.name}</h3>

                <p><strong>Rating:</strong> ⭐ {game.rating}</p>
                <p><strong>Géneros:</strong> {game.genres.map(g => g.name).join(", ")}</p>
                <p><strong>Lanzamiento:</strong> {game.released}</p>

                <button 
                  className="fav-btn"
                  onClick={() => agregarFavorito(game)}
                >
                  Agregar a favoritos
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {pagina === "favoritos" && <Favorites />}

    </div>
  );
}

export default App;
