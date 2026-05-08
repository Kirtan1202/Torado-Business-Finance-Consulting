const mongoose = require("mongoose");

const termsConditionsContentSchema = new mongoose.Schema(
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

module.exports = mongoose.model(
  "TermsConditionsContent",
  termsConditionsContentSchema
);
