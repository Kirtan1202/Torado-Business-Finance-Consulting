const express = require("express");
const {
  getPrivacyPolicyContent,
} = require("../controllers/privacyPolicyContentController");

const router = express.Router();

router.get("/", getPrivacyPolicyContent);

module.exports = router;
