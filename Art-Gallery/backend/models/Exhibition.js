const mongoose = require("mongoose");

const exhibitionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, enum: ["Nature", "Modern", "Urban", "Portraits"], required: true },
    date: { type: String, required: true },
    location: { type: String, required: true },
    coordinates: { type: String, required: true },
    cover: { type: String, required: true },
    description: { type: String, required: true },
    gallery: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exhibition", exhibitionSchema);
