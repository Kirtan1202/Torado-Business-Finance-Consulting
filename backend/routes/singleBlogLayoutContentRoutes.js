const express = require("express");
const { getSingleBlogLayoutContent } = require("../controllers/singleBlogLayoutContentController");

const router = express.Router();

router.get("/", getSingleBlogLayoutContent);

module.exports = router;
