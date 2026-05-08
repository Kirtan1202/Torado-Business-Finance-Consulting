const express = require("express");
const {
  getContactContent,
  createContactMessage,
} = require("../controllers/contactContentController");

const router = express.Router();

router.get("/", getContactContent);
router.post("/messages", createContactMessage);

module.exports = router;
