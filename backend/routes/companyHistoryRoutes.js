const express = require("express");
const { getCompanyHistoryContent } = require("../controllers/companyHistoryController");

const router = express.Router();

router.get("/", getCompanyHistoryContent);

module.exports = router;

