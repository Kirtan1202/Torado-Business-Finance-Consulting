const express = require("express");
const { getMessages, updateMessageStatus, deleteMessage } = require("../controllers/messageAdminController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getMessages);
router.patch("/:id", protect, updateMessageStatus);
router.delete("/:id", protect, authorize("super-admin"), deleteMessage);

module.exports = router;
