const express = require("express");
const router = express.Router();
const {
  registerUser, // Signup
  loginUser,    // Login
} = require("../controllers/authController");

// POST /api/auth/register -> Signup
router.post("/register", registerUser);

// POST /api/auth/login -> Login
router.post("/login", loginUser);

module.exports = router;
