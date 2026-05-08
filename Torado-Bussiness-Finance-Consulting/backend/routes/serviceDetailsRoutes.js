const express = require("express");
const { getServiceDetailsContent } = require("../controllers/serviceDetailsController");

const router = express.Router();

router.get("/", getServiceDetailsContent);

module.exports = router;

