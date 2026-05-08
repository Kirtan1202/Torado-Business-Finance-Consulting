const express = require("express");
const { getPricingPlanContent } = require("../controllers/pricingPlanContentController");

const router = express.Router();

router.get("/", getPricingPlanContent);

module.exports = router;
