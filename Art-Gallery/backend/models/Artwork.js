const mongoose = require("mongoose");

const artworkSchema = new mongoose.Schema({
  title: String,
  artist: String,
  description: String,
  image: String,
});

module.exports = mongoose.model("Artwork", artworkSchema);

