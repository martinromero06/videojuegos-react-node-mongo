const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  gameId: Number,
  name: String,
  image: String,
});

module.exports = mongoose.model("Favorite", FavoriteSchema);
