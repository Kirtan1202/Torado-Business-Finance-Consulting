const express = require("express");
const {
  getPageContentList,
  getPageContentByKey,
  createPageContentByKey,
  updatePageContentByKey,
  deletePageContentByKey,
  resetPageContentByKey,
} = require("../controllers/pageContentAdminController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getPageContentList);
router.get("/:pageKey", protect, getPageContentByKey);
router.post("/:pageKey", protect, createPageContentByKey);
router.put("/:pageKey", protect, updatePageContentByKey);
router.delete("/:pageKey", protect, deletePageContentByKey);
router.post("/:pageKey/reset", protect, resetPageContentByKey);

module.exports = router;
