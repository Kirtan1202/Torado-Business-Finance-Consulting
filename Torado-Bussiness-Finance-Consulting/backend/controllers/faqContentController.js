const FaqContent = require("../models/FaqContent");

const getFaqContent = async (req, res) => {
  try {
    const faqContent = await FaqContent.findOne().sort({ createdAt: 1 }).lean();

    if (!faqContent) {
      return res.status(404).json({
        success: false,
        message: "FAQ content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: faqContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch FAQ content",
      error: error.message,
    });
  }
};

module.exports = {
  getFaqContent,
};
