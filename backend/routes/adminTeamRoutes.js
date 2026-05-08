const express = require("express");
const {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require("../controllers/teamAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

const router = express.Router();

router.get("/", protect, getTeamMembers);
router.post("/", protect, upload.single("image"), createTeamMember);
router.put("/:id", protect, upload.single("image"), updateTeamMember);
router.delete("/:id", protect, authorize("super-admin"), deleteTeamMember);

module.exports = router;
