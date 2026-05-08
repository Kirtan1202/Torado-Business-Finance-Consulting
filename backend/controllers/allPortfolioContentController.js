const AllPortfolioContent = require("../models/AllPortfolioContent");

const getAllPortfolioContent = async (req, res) => {
  try {
    const allPortfolioContent = await AllPortfolioContent.findOne().sort({ createdAt: 1 }).lean();

    if (!allPortfolioContent) {
      return res.status(404).json({
        success: false,
        message: "All portfolio content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: allPortfolioContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch all portfolio content",
      error: error.message,
    });
  }
};

module.exports = {
  getAllPortfolioContent,
};
