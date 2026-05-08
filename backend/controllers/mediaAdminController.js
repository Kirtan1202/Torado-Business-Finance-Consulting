const fs = require("fs");
const path = require("path");
const MediaAsset = require("../models/MediaAsset");

const getMediaAssets = async (_req, res) => {
  try {
    const data = await MediaAsset.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch media assets", error: error.message });
  }
};

const createMediaAsset = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "An image upload is required" });
    }

    const data = await MediaAsset.create({
      title: (req.body.title || req.file.originalname).trim(),
      altText: (req.body.altText || "").trim(),
      fileName: req.file.filename,
      filePath: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype || "",
      size: req.file.size || 0,
    });

    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to upload media asset", error: error.message });
  }
};

const updateMediaAsset = async (req, res) => {
  try {
    const item = await MediaAsset.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Media asset not found" });
    }

    item.title = (req.body.title || item.title).trim();
    item.altText = (req.body.altText || item.altText).trim();
    await item.save();

    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update media asset", error: error.message });
  }
};

const deleteMediaAsset = async (req, res) => {
  try {
    const item = await MediaAsset.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Media asset not found" });
    }

    const localPath = path.join(__dirname, "..", item.filePath.replace(/^\//, ""));
    if (fs.existsSync(localPath)) {
      fs.unlinkSync(localPath);
    }

    return res.status(200).json({ success: true, message: "Media asset deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete media asset", error: error.message });
  }
};

module.exports = {
  getMediaAssets,
  createMediaAsset,
  updateMediaAsset,
  deleteMediaAsset,
};
