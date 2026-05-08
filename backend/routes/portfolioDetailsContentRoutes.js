const express = require("express");
const {
  getPortfolioDetailsContent,
} = require("../controllers/portfolioDetailsContentController");

const router = express.Router();

router.get("/", getPortfolioDetailsContent);

module.exports = router;
