const Project = require("../models/Project");
const slugify = require("../utils/slugify");

const formatImagePath = (file) => (file ? `/uploads/${file.filename}` : undefined);
const parseList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const ensureUniqueSlug = async (baseSlug, currentId) => {
  let candidate = baseSlug || `project-${Date.now()}`;
  let index = 1;

  while (
    await Project.exists({
      slug: candidate,
      ...(currentId ? { _id: { $ne: currentId } } : {}),
    })
  ) {
    candidate = `${baseSlug}-${index}`;
    index += 1;
  }

  return candidate;
};

const getProjects = async (_req, res) => {
  try {
    const data = await Project.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch projects", error: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const title = (req.body.title || "").trim();
    const summary = (req.body.summary || "").trim();

    if (!title || !summary) {
      return res.status(400).json({ success: false, message: "Title and summary are required" });
    }

    const data = await Project.create({
      title,
      slug: await ensureUniqueSlug(slugify(title)),
      summary,
      content: (req.body.content || "").trim(),
      clientName: (req.body.clientName || "").trim(),
      category: (req.body.category || "").trim(),
      coverImage: formatImagePath(req.file) || "",
      gallery: parseList(req.body.gallery),
      results: parseList(req.body.results),
      status: req.body.status === "inactive" ? "inactive" : "active",
      featured: req.body.featured === "true" || req.body.featured === true,
      seo: {
        metaTitle: (req.body.metaTitle || "").trim(),
        metaDescription: (req.body.metaDescription || "").trim(),
        keywords: parseList(req.body.seoKeywords),
      },
    });

    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create project", error: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const item = await Project.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    const nextTitle = (req.body.title || item.title).trim();
    if (nextTitle !== item.title) {
      item.slug = await ensureUniqueSlug(slugify(nextTitle), item._id);
    }

    item.title = nextTitle;
    item.summary = (req.body.summary || item.summary).trim();
    item.content = (req.body.content || item.content).trim();
    item.clientName = (req.body.clientName || item.clientName).trim();
    item.category = (req.body.category || item.category).trim();
    item.gallery = req.body.gallery !== undefined ? parseList(req.body.gallery) : item.gallery;
    item.results = req.body.results !== undefined ? parseList(req.body.results) : item.results;
    item.status = req.body.status === "inactive" ? "inactive" : "active";
    item.featured = req.body.featured === "true" || req.body.featured === true;
    item.seo = {
      metaTitle: req.body.metaTitle !== undefined ? (req.body.metaTitle || "").trim() : item.seo?.metaTitle || "",
      metaDescription:
        req.body.metaDescription !== undefined
          ? (req.body.metaDescription || "").trim()
          : item.seo?.metaDescription || "",
      keywords: req.body.seoKeywords !== undefined ? parseList(req.body.seoKeywords) : item.seo?.keywords || [],
    };

    if (req.file) {
      item.coverImage = formatImagePath(req.file);
    }

    await item.save();
    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update project", error: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const item = await Project.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    return res.status(200).json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete project", error: error.message });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};
