const express = require("express");
const {
  getErrorPageContent,
} = require("../controllers/errorPageContentController");

const router = express.Router();

router.get("/", getErrorPageContent);

module.exports = router;
