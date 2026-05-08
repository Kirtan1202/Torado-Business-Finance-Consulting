const express = require("express");
const { getBlogLayoutContent } = require("../controllers/blogLayoutContentController");

const router = express.Router();

router.get("/", getBlogLayoutContent);

module.exports = router;
