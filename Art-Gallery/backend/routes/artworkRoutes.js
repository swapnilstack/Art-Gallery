const express = require("express");
const router = express.Router();
const {
  createArtwork,
  getArtworks,
  getArtworkById,
  deleteArtwork,
} = require("../controllers/artworkController");

router.post("/", createArtwork);
router.get("/", getArtworks);
router.get("/:id", getArtworkById);
router.delete("/:id", deleteArtwork);

module.exports = router;



// createArtwork → new artwork save karta hai
// getArtworks → saare artworks deta hai
// getArtworkById → ek single artwork deta hai
// deleteArtwork → artwork delete karta hai

// :id ek dynamic parameter hai.
// Yeh ek specific artwork ko uske ID se return karega.

// Yeh file backend me API endpoints banati hai.
// Har route ek controller function ko call karta hai.
// POST = create, GET = read, DELETE = delete.