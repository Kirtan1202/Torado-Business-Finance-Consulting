const express = require("express");
const {
  getPublicServices,
  getPublicTeamMembers,
  getPublicTestimonials,
  getPublicBlogPosts,
  getPublicWebsiteSettings,
  getPublicProjects,
  getPublicFaqItems,
  getPublicBlogCategories,
  getPublicMediaAssets,
} = require("../controllers/publicCmsController");

const router = express.Router();

router.get("/services", getPublicServices);
router.get("/team", getPublicTeamMembers);
router.get("/testimonials", getPublicTestimonials);
router.get("/blogs", getPublicBlogPosts);
router.get("/settings", getPublicWebsiteSettings);
router.get("/projects", getPublicProjects);
router.get("/faqs", getPublicFaqItems);
router.get("/blog-categories", getPublicBlogCategories);
router.get("/media", getPublicMediaAssets);

module.exports = router;
