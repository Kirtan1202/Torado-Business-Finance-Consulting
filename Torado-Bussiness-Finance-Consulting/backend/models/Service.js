const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 4000,
    },
    shortDescription: {
      type: String,
      default: "",
      trim: true,
      maxlength: 280,
    },
    content: {
      type: String,
      default: "",
      trim: true,
      maxlength: 12000,
    },
    icon: {
      type: String,
      default: "",
      trim: true,
      maxlength: 120,
    },
    image: {
      type: String,
      default: "",
    },
    features: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    faqs: {
      type: [
        new mongoose.Schema(
          {
            question: { type: String, default: "", trim: true, maxlength: 240 },
            answer: { type: String, default: "", trim: true, maxlength: 3000 },
          },
          { _id: false }
        ),
      ],
      default: [],
    },
    seo: {
      metaTitle: { type: String, default: "", trim: true, maxlength: 180 },
      metaDescription: { type: String, default: "", trim: true, maxlength: 320 },
      keywords: { type: [String], default: [] },
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Service", serviceSchema);
