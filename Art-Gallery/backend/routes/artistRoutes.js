const express = require("express");
const router = express.Router();
const { createArtist, getArtists } = require("../controllers/artistController");

router.post("/", createArtist);
router.get("/", getArtists);

module.exports = router;
