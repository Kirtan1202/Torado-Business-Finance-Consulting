const ErrorPageContent = require("../models/ErrorPageContent");

const getErrorPageContent = async (req, res) => {
  try {
    const errorPageContent = await ErrorPageContent.findOne()
      .sort({ createdAt: 1 })
      .lean();

    if (!errorPageContent) {
      return res.status(404).json({
        success: false,
        message: "Error page content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: errorPageContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch error page content",
      error: error.message,
    });
  }
};

module.exports = {
  getErrorPageContent,
};
