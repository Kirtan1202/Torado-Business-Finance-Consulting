const mongoose = require("mongoose");

const websiteSettingSchema = new mongoose.Schema(
  {
    logo: {
      type: String,
      default: "",
    },
    header: {
      navigation: {
        type: [
          new mongoose.Schema(
            {
              label: { type: String, default: "", trim: true, maxlength: 120 },
              path: { type: String, default: "", trim: true, maxlength: 260 },
            },
            { _id: false }
          ),
        ],
        default: [],
      },
      ctaButtonLabel: {
        type: String,
        default: "",
        trim: true,
        maxlength: 120,
      },
      ctaButtonLink: {
        type: String,
        default: "",
        trim: true,
        maxlength: 260,
      },
    },
    phone: {
      type: String,
      default: "",
      trim: true,
      maxlength: 60,
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
      maxlength: 180,
    },
    address: {
      type: String,
      default: "",
      trim: true,
      maxlength: 300,
    },
    footerContent: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },
    footer: {
      copyrightText: {
        type: String,
        default: "",
        trim: true,
        maxlength: 240,
      },
      quickLinks: {
        type: [
          new mongoose.Schema(
            {
              label: { type: String, default: "", trim: true, maxlength: 120 },
              path: { type: String, default: "", trim: true, maxlength: 260 },
            },
            { _id: false }
          ),
        ],
        default: [],
      },
    },
    contactPage: {
      googleMapEmbedUrl: {
        type: String,
        default: "",
        trim: true,
        maxlength: 1000,
      },
      formTitle: {
        type: String,
        default: "",
        trim: true,
        maxlength: 180,
      },
      formSubtitle: {
        type: String,
        default: "",
        trim: true,
        maxlength: 320,
      },
    },
    ctaBanner: {
      title: { type: String, default: "", trim: true, maxlength: 180 },
      subtitle: { type: String, default: "", trim: true, maxlength: 320 },
      buttonLabel: { type: String, default: "", trim: true, maxlength: 120 },
      buttonLink: { type: String, default: "", trim: true, maxlength: 260 },
    },
    socialLinks: {
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    seo: {
      siteTitle: { type: String, default: "", trim: true, maxlength: 180 },
      metaTitle: { type: String, default: "", trim: true, maxlength: 180 },
      metaDescription: { type: String, default: "", trim: true, maxlength: 320 },
      keywords: { type: [String], default: [] },
      ogImage: { type: String, default: "" },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("WebsiteSetting", websiteSettingSchema);
