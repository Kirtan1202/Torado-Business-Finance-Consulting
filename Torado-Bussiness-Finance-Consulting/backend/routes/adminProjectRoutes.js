const express = require("express");
const { getProjects, createProject, updateProject, deleteProject } = require("../controllers/projectAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

const router = express.Router();

router.get("/", protect, getProjects);
router.post("/", protect, upload.single("coverImage"), createProject);
router.put("/:id", protect, upload.single("coverImage"), updateProject);
router.delete("/:id", protect, authorize("super-admin"), deleteProject);

module.exports = router;
