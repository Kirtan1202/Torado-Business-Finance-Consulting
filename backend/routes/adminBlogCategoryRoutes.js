const express = require("express");
const {
  getBlogCategories,
  createBlogCategory,
  updateBlogCategory,
  deleteBlogCategory,
} = require("../controllers/blogCategoryAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getBlogCategories);
router.post("/", protect, createBlogCategory);
router.put("/:id", protect, updateBlogCategory);
router.delete("/:id", protect, authorize("super-admin"), deleteBlogCategory);

module.exports = router;
