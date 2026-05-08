const BlogCategory = require("../models/BlogCategory");
const BlogPost = require("../models/BlogPost");
const slugify = require("../utils/slugify");

const ensureUniqueSlug = async (baseSlug, currentId) => {
  let candidate = baseSlug || `category-${Date.now()}`;
  let index = 1;

  while (
    await BlogCategory.exists({
      slug: candidate,
      ...(currentId ? { _id: { $ne: currentId } } : {}),
    })
  ) {
    candidate = `${baseSlug}-${index}`;
    index += 1;
  }

  return candidate;
};

const getBlogCategories = async (_req, res) => {
  try {
    const data = await BlogCategory.find().sort({ name: 1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch blog categories", error: error.message });
  }
};

const createBlogCategory = async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    if (!name) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const data = await BlogCategory.create({
      name,
      slug: await ensureUniqueSlug(slugify(name)),
      description: (req.body.description || "").trim(),
      status: req.body.status === "inactive" ? "inactive" : "active",
    });

    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create blog category", error: error.message });
  }
};

const updateBlogCategory = async (req, res) => {
  try {
    const item = await BlogCategory.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Blog category not found" });
    }

    const nextName = (req.body.name || item.name).trim();
    if (nextName !== item.name) {
      item.slug = await ensureUniqueSlug(slugify(nextName), item._id);
    }

    item.name = nextName;
    item.description = (req.body.description || item.description).trim();
    item.status = req.body.status === "inactive" ? "inactive" : "active";
    await item.save();

    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update blog category", error: error.message });
  }
};

const deleteBlogCategory = async (req, res) => {
  try {
    const item = await BlogCategory.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Blog category not found" });
    }

    await BlogPost.updateMany({ category: item.name }, { $set: { category: "" } });
    await item.deleteOne();
    return res.status(200).json({ success: true, message: "Blog category deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete blog category", error: error.message });
  }
};

module.exports = {
  getBlogCategories,
  createBlogCategory,
  updateBlogCategory,
  deleteBlogCategory,
};
