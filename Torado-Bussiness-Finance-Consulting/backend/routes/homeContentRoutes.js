const express = require("express");
const { getHomeContent } = require("../controllers/homeContentController");

const router = express.Router();

router.get("/", getHomeContent);

module.exports = router;
