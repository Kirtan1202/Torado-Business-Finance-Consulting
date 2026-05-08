const express = require("express");
const { getTestimonialContent } = require("../controllers/testimonialContentController");

const router = express.Router();

router.get("/", getTestimonialContent);

module.exports = router;
