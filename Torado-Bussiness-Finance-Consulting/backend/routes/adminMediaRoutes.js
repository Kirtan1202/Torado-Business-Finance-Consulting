const express = require("express");
const {
  getMediaAssets,
  createMediaAsset,
  updateMediaAsset,
  deleteMediaAsset,
} = require("../controllers/mediaAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

const router = express.Router();

router.get("/", protect, getMediaAssets);
router.post("/", protect, upload.single("file"), createMediaAsset);
router.put("/:id", protect, updateMediaAsset);
router.delete("/:id", protect, authorize("super-admin"), deleteMediaAsset);

module.exports = router;
