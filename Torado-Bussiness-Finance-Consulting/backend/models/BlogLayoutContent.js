const mongoose = require("mongoose");

const blogLayoutContentSchema = new mongoose.Schema(
  {
    content: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("BlogLayoutContent", blogLayoutContentSchema);
