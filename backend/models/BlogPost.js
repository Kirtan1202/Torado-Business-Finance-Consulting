const mongoose = require("mongoose");

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 220,
    },
    excerpt: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400,
    },
    content: {
      type: String,
      required: true,
    },
    featuredImage: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "draft",
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    author: {
      type: String,
      default: "Admin",
      trim: true,
      maxlength: 120,
    },
    category: {
      type: String,
      default: "",
      trim: true,
      maxlength: 120,
    },
    tags: {
      type: [String],
      default: [],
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

module.exports = mongoose.model("BlogPost", blogPostSchema);
