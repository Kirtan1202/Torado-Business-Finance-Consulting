const mongoose = require("mongoose");

const privacyPolicyContentSchema = new mongoose.Schema(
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
  "PrivacyPolicyContent",
  privacyPolicyContentSchema
);
