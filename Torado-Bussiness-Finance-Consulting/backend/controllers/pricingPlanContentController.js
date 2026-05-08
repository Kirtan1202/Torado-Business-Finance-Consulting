const PricingPlanContent = require("../models/PricingPlanContent");

const getPricingPlanContent = async (req, res) => {
  try {
    const pricingPlanContent = await PricingPlanContent.findOne().sort({ createdAt: 1 }).lean();

    if (!pricingPlanContent) {
      return res.status(404).json({
        success: false,
        message: "Pricing plan content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: pricingPlanContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch pricing plan content",
      error: error.message,
    });
  }
};

module.exports = {
  getPricingPlanContent,
};
