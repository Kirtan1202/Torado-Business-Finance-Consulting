const express = require("express");
const { getFaqContent } = require("../controllers/faqContentController");

const router = express.Router();

router.get("/", getFaqContent);

module.exports = router;
