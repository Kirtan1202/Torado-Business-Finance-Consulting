const express = require("express");
const { getAllPortfolioContent } = require("../controllers/allPortfolioContentController");

const router = express.Router();

router.get("/", getAllPortfolioContent);

module.exports = router;
