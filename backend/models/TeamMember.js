const mongoose = require("mongoose");

const socialLinksSchema = new mongoose.Schema(
  {
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
  },
  { _id: false }
);

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    designation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    bio: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    shortBio: {
      type: String,
      default: "",
      trim: true,
      maxlength: 300,
    },
    expertise: {
      type: [String],
      default: [],
    },
    experienceYears: {
      type: Number,
      default: 0,
      min: 0,
      max: 80,
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
      maxlength: 180,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
      maxlength: 60,
    },
    image: {
      type: String,
      default: "",
    },
    socialLinks: {
      type: socialLinksSchema,
      default: () => ({}),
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

module.exports = mongoose.model("TeamMember", teamMemberSchema);
