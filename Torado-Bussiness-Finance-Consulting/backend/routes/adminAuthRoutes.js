const express = require("express");
const { loginAdmin, getProfile, changePassword } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/profile", protect, getProfile);
router.post("/change-password", protect, changePassword);

module.exports = router;
