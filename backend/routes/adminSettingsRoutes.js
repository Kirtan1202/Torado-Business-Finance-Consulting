const express = require("express");
const { getWebsiteSettings, updateWebsiteSettings } = require("../controllers/settingsAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

const router = express.Router();

router.get("/", protect, getWebsiteSettings);
router.put("/", protect, authorize("super-admin"), upload.single("logo"), updateWebsiteSettings);

module.exports = router;
