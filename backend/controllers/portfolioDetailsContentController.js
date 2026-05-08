const PortfolioDetailsContent = require("../models/PortfolioDetailsContent");

const getPortfolioDetailsContent = async (req, res) => {
  try {
    const portfolioDetailsContent = await PortfolioDetailsContent.findOne()
      .sort({ createdAt: 1 })
      .lean();

    if (!portfolioDetailsContent) {
      return res.status(404).json({
        success: false,
        message: "Portfolio details content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: portfolioDetailsContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch portfolio details content",
      error: error.message,
    });
  }
};

module.exports = {
  getPortfolioDetailsContent,
};
