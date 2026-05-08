const mongoose = require("mongoose");

const pricingPlanContentSchema = new mongoose.Schema(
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

module.exports = mongoose.model("PricingPlanContent", pricingPlanContentSchema);
