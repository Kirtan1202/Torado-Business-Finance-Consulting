const express = require("express");
const { getAboutUsContent } = require("../controllers/aboutUsController");

const router = express.Router();

router.get("/", getAboutUsContent);

module.exports = router;

