const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      maxlength: 220,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400,
    },
    content: {
      type: String,
      default: "",
      trim: true,
      maxlength: 12000,
    },
    clientName: {
      type: String,
      default: "",
      trim: true,
      maxlength: 180,
    },
    category: {
      type: String,
      default: "",
      trim: true,
      maxlength: 120,
    },
    coverImage: {
      type: String,
      default: "",
    },
    gallery: {
      type: [String],
      default: [],
    },
    results: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    seo: {
      metaTitle: { type: String, default: "", trim: true, maxlength: 180 },
      metaDescription: { type: String, default: "", trim: true, maxlength: 320 },
      keywords: { type: [String], default: [] },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Project", projectSchema);
