const BlogPost = require("../models/BlogPost");
const slugify = require("../utils/slugify");

const formatImagePath = (file) => (file ? `/uploads/${file.filename}` : undefined);
const parseList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const ensureUniqueSlug = async (baseSlug, currentId) => {
  let candidate = baseSlug || `blog-${Date.now()}`;
  let index = 1;

  while (
    await BlogPost.exists({
      slug: candidate,
      ...(currentId ? { _id: { $ne: currentId } } : {}),
    })
  ) {
    candidate = `${baseSlug}-${index}`;
    index += 1;
  }

  return candidate;
};

const getBlogPosts = async (_req, res) => {
  try {
    const items = await BlogPost.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch blog posts", error: error.message });
  }
};

const createBlogPost = async (req, res) => {
  try {
    const title = (req.body.title || "").trim();
    const excerpt = (req.body.excerpt || "").trim();
    const content = req.body.content || "";
    const status = req.body.status === "published" ? "published" : "draft";

    if (!title || !excerpt || !content) {
      return res.status(400).json({ success: false, message: "Title, excerpt, and content are required" });
    }

    const blogPost = await BlogPost.create({
      title,
      slug: await ensureUniqueSlug(slugify(title)),
      excerpt,
      content,
      status,
      publishedAt: status === "published" ? new Date() : null,
      author: (req.body.author || req.user.name || "Admin").trim(),
      category: (req.body.category || "").trim(),
      tags: parseList(req.body.tags),
      seo: {
        metaTitle: (req.body.metaTitle || "").trim(),
        metaDescription: (req.body.metaDescription || "").trim(),
        keywords: parseList(req.body.seoKeywords),
      },
      featuredImage: formatImagePath(req.file) || "",
    });

    return res.status(201).json({ success: true, data: blogPost });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create blog post", error: error.message });
  }
};

const updateBlogPost = async (req, res) => {
  try {
    const blogPost = await BlogPost.findById(req.params.id);
    if (!blogPost) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    const nextTitle = (req.body.title || blogPost.title).trim();
    if (nextTitle !== blogPost.title) {
      blogPost.slug = await ensureUniqueSlug(slugify(nextTitle), blogPost._id);
    }

    const nextStatus = req.body.status === "published" ? "published" : "draft";

    blogPost.title = nextTitle;
    blogPost.excerpt = (req.body.excerpt || blogPost.excerpt).trim();
    blogPost.content = req.body.content || blogPost.content;
    blogPost.status = nextStatus;
    blogPost.author = (req.body.author || blogPost.author).trim();
    blogPost.category = req.body.category !== undefined ? (req.body.category || "").trim() : blogPost.category;
    blogPost.tags = req.body.tags !== undefined ? parseList(req.body.tags) : blogPost.tags;
    blogPost.seo = {
      metaTitle: req.body.metaTitle !== undefined ? (req.body.metaTitle || "").trim() : blogPost.seo?.metaTitle || "",
      metaDescription:
        req.body.metaDescription !== undefined
          ? (req.body.metaDescription || "").trim()
          : blogPost.seo?.metaDescription || "",
      keywords: req.body.seoKeywords !== undefined ? parseList(req.body.seoKeywords) : blogPost.seo?.keywords || [],
    };
    blogPost.publishedAt = nextStatus === "published" ? blogPost.publishedAt || new Date() : null;

    if (req.file) {
      blogPost.featuredImage = formatImagePath(req.file);
    }

    await blogPost.save();

    return res.status(200).json({ success: true, data: blogPost });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update blog post", error: error.message });
  }
};

const deleteBlogPost = async (req, res) => {
  try {
    const blogPost = await BlogPost.findByIdAndDelete(req.params.id);
    if (!blogPost) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    return res.status(200).json({ success: true, message: "Blog post deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete blog post", error: error.message });
  }
};

module.exports = {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
};
