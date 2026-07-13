const Artwork = require("../models/Artwork");

// Create new artwork
exports.createArtwork = async (req, res) => {
  try {
    const artwork = new Artwork(req.body);
    const savedArtwork = await artwork.save();
    res.status(201).json(savedArtwork);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all artworks
exports.getArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find();
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single artwork by ID
exports.getArtworkById = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete artwork by ID
exports.deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findByIdAndDelete(req.params.id);
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });
    res.json({ message: "Artwork deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// req.body me frontend se jo artwork ka data aata hai, usse hum ek naya Artwork object bana rahe hain.
// .save() se artwork database me store ho jata hai.
// Agar sab sahi ho gaya → status 201 (created) ke saath saved data return hota hai.
// Agar data galat ho ya validation error aaye → 400 (bad request) error bhejte hain.

// .find() se database ke saare artworks fetch ho jate hain.
// Successfully milne par JSON format me return kar dete hain.
// Agar server/DB issue ho jaye → 500 (server error) return hota hai.

// .findByIdAndDelete(id) se artwork database se delete kar diya jata hai.
// Agar delete hone wala artwork mila hi nahi → 404 return karte hain.
// Agar delete ho gaya → message: "Artwork deleted"
// Backend error aaye → 500 error.

// Artwork controller file me hum artworks ke CRUD operations handle karte hain.
// CreateArtwork function new artwork ko req.body se leta hai aur database me save karta hai.
// GetArtworks function saare artworks return karta hai.
// GetArtworkById specific ID wala artwork deta hai aur 404 agar nahi mile.
// DeleteArtwork ID se artwork delete karta hai.
// Har function me try-catch use kiya hai taaki errors properly handle ho saken.