const pageContentRegistry = require("../utils/pageContentRegistry");
const pageContentDefaults = require("../utils/pageContentDefaults");

const getPageContentList = async (_req, res) => {
  try {
    const pages = await Promise.all(
      Object.entries(pageContentRegistry).map(async ([key, entry]) => {
        const document = await entry.model.findOne().sort({ createdAt: 1 }).lean();
        return {
          key,
          label: entry.label,
          exists: Boolean(document),
          updatedAt: document?.updatedAt || null,
        };
      })
    );

    return res.status(200).json({
      success: true,
      data: pages,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page content list",
      error: error.message,
    });
  }
};

const getPageContentByKey = async (req, res) => {
  try {
    const entry = pageContentRegistry[req.params.pageKey];

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Page content config not found",
      });
    }

    const document = await entry.model.findOne().sort({ createdAt: 1 }).lean();

    return res.status(200).json({
      success: true,
      data: {
        key: req.params.pageKey,
        label: entry.label,
        exists: Boolean(document),
        content: document?.content || null,
        defaultContent: pageContentDefaults[req.params.pageKey] || null,
        updatedAt: document?.updatedAt || null,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page content",
      error: error.message,
    });
  }
};

const createPageContentByKey = async (req, res) => {
  try {
    const entry = pageContentRegistry[req.params.pageKey];

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Page content config not found",
      });
    }

    const existingDocument = await entry.model.findOne().lean();

    if (existingDocument) {
      return res.status(409).json({
        success: false,
        message: "Page content already exists. Use update instead.",
      });
    }

    if (!req.body || typeof req.body.content !== "object" || Array.isArray(req.body.content)) {
      return res.status(400).json({
        success: false,
        message: "A valid content object is required",
      });
    }

    const document = await entry.model.create({
      content: req.body.content,
    });

    return res.status(201).json({
      success: true,
      message: `${entry.label} created successfully`,
      data: {
        key: req.params.pageKey,
        label: entry.label,
        exists: true,
        content: document.content,
        updatedAt: document.updatedAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create page content",
      error: error.message,
    });
  }
};

const updatePageContentByKey = async (req, res) => {
  try {
    const entry = pageContentRegistry[req.params.pageKey];

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Page content config not found",
      });
    }

    if (!req.body || typeof req.body.content !== "object" || Array.isArray(req.body.content)) {
      return res.status(400).json({
        success: false,
        message: "A valid content object is required",
      });
    }

    const document = await entry.model.findOneAndUpdate(
      {},
      { $set: { content: req.body.content } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return res.status(200).json({
      success: true,
      message: `${entry.label} updated successfully`,
      data: {
        key: req.params.pageKey,
        label: entry.label,
        exists: true,
        content: document.content,
        updatedAt: document.updatedAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update page content",
      error: error.message,
    });
  }
};

const deletePageContentByKey = async (req, res) => {
  try {
    const entry = pageContentRegistry[req.params.pageKey];

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Page content config not found",
      });
    }

    const deletedDocument = await entry.model.findOneAndDelete({});

    if (!deletedDocument) {
      return res.status(404).json({
        success: false,
        message: "Page content not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: `${entry.label} deleted successfully`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete page content",
      error: error.message,
    });
  }
};

const resetPageContentByKey = async (req, res) => {
  try {
    const entry = pageContentRegistry[req.params.pageKey];
    const defaultContent = pageContentDefaults[req.params.pageKey];

    if (!entry || !defaultContent) {
      return res.status(404).json({
        success: false,
        message: "Page content config not found",
      });
    }

    const document = await entry.model.findOneAndUpdate(
      {},
      { $set: { content: defaultContent } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return res.status(200).json({
      success: true,
      message: `${entry.label} reset to default successfully`,
      data: {
        key: req.params.pageKey,
        label: entry.label,
        exists: true,
        content: document.content,
        updatedAt: document.updatedAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to reset page content",
      error: error.message,
    });
  }
};

module.exports = {
  getPageContentList,
  getPageContentByKey,
  createPageContentByKey,
  updatePageContentByKey,
  deletePageContentByKey,
  resetPageContentByKey,
};
