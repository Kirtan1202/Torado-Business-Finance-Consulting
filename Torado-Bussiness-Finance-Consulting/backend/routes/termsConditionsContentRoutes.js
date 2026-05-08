const express = require("express");
const {
  getTermsConditionsContent,
} = require("../controllers/termsConditionsContentController");

const router = express.Router();

router.get("/", getTermsConditionsContent);

module.exports = router;
