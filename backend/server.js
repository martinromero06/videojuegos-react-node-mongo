const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://martin:212006@cluster0.vwn5tsd.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => console.error("Error conectando MongoDB:", err));

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "870a3177a47d4485808552fd61219086";

app.get("/games", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.rawg.io/api/games?key=${API_KEY}`
    );
    
    res.json(response.data.results);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los juegos" });
  }
});

app.listen(3000, () => {
  console.log("Servidor backend corriendo en http://localhost:3000");
});


const Favorite = require("./models/Favorite");

// Obtener favoritos
app.get("/favorites", async (req, res) => {
  const favs = await Favorite.find();
  res.json(favs);
});

// Guardar favorito
app.post("/favorites", async (req, res) => {
  const { gameId, name, image } = req.body;

  const exists = await Favorite.findOne({ gameId });
  if (exists) return res.json({ message: "Ya existe en favoritos" });

  const fav = new Favorite({ gameId, name, image });
  await fav.save();

  res.json({ message: "Guardado en favoritos" });
});

// Eliminar favorito
app.delete("/favorites/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await Favorite.findByIdAndDelete(id);
    res.json({ message: "Favorito eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar favorito" });
  }
});


