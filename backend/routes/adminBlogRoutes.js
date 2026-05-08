const express = require("express");
const {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} = require("../controllers/blogAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

const router = express.Router();

router.get("/", protect, getBlogPosts);
router.post("/", protect, upload.single("featuredImage"), createBlogPost);
router.put("/:id", protect, upload.single("featuredImage"), updateBlogPost);
router.delete("/:id", protect, authorize("super-admin"), deleteBlogPost);

module.exports = router;
