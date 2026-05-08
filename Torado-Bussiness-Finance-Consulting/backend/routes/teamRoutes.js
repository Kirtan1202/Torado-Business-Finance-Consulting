const express = require("express");
const { getTeamContent } = require("../controllers/teamController");

const router = express.Router();

router.get("/", getTeamContent);

module.exports = router;

