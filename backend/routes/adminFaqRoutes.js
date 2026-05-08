const express = require("express");
const { getFaqItems, createFaqItem, updateFaqItem, deleteFaqItem } = require("../controllers/faqAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getFaqItems);
router.post("/", protect, createFaqItem);
router.put("/:id", protect, updateFaqItem);
router.delete("/:id", protect, authorize("super-admin"), deleteFaqItem);

module.exports = router;
