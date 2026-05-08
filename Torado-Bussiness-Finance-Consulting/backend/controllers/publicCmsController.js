const Service = require("../models/Service");
const TeamMember = require("../models/TeamMember");
const Testimonial = require("../models/Testimonial");
const BlogPost = require("../models/BlogPost");
const WebsiteSetting = require("../models/WebsiteSetting");
const Project = require("../models/Project");
const FaqItem = require("../models/FaqItem");
const BlogCategory = require("../models/BlogCategory");
const MediaAsset = require("../models/MediaAsset");

const getPublicServices = async (_req, res) => {
  try {
    const data = await Service.find({ status: "active" }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch services", error: error.message });
  }
};

const getPublicTeamMembers = async (_req, res) => {
  try {
    const data = await TeamMember.find({ status: "active" }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch team members", error: error.message });
  }
};

const getPublicTestimonials = async (_req, res) => {
  try {
    const data = await Testimonial.find({ approved: true }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch testimonials", error: error.message });
  }
};

const getPublicBlogPosts = async (_req, res) => {
  try {
    const data = await BlogPost.find({ status: "published" }).sort({ publishedAt: -1, createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch blog posts", error: error.message });
  }
};

const getPublicWebsiteSettings = async (_req, res) => {
  try {
    const data = await WebsiteSetting.findOne();
    return res.status(200).json({ success: true, data: data || {} });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch website settings", error: error.message });
  }
};

const getPublicProjects = async (_req, res) => {
  try {
    const data = await Project.find({ status: "active" }).sort({ featured: -1, createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch projects", error: error.message });
  }
};

const getPublicFaqItems = async (_req, res) => {
  try {
    const data = await FaqItem.find({ status: "active" }).sort({ order: 1, createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch FAQs", error: error.message });
  }
};

const getPublicBlogCategories = async (_req, res) => {
  try {
    const data = await BlogCategory.find({ status: "active" }).sort({ name: 1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch blog categories", error: error.message });
  }
};

const getPublicMediaAssets = async (_req, res) => {
  try {
    const data = await MediaAsset.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch media assets", error: error.message });
  }
};

module.exports = {
  getPublicServices,
  getPublicTeamMembers,
  getPublicTestimonials,
  getPublicBlogPosts,
  getPublicWebsiteSettings,
  getPublicProjects,
  getPublicFaqItems,
  getPublicBlogCategories,
  getPublicMediaAssets,
};
