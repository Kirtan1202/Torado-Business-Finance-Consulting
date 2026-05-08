const express = require("express");
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

const router = express.Router();

router.get("/", protect, getTestimonials);
router.post("/", protect, upload.single("image"), createTestimonial);
router.put("/:id", protect, upload.single("image"), updateTestimonial);
router.delete("/:id", protect, authorize("super-admin"), deleteTestimonial);

module.exports = router;
