const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

router.get("/", (req, res) => {
  res.send("Authentication Route Working");
});

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

module.exports = router;