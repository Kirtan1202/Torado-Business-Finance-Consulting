const express = require("express");
const { getServicesContent } = require("../controllers/servicesContentController");

const router = express.Router();

router.get("/", getServicesContent);

module.exports = router;
