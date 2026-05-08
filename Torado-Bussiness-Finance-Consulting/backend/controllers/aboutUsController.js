const AboutUs = require("../models/AboutUs");

const getAboutUsContent = async (req, res) => {
  try {
    const aboutUsContent = await AboutUs.findOne().sort({ createdAt: 1 }).lean();

    if (!aboutUsContent) {
      return res.status(404).json({
        success: false,
        message: "About us content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: aboutUsContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch about us content",
      error: error.message,
    });
  }
};

module.exports = {
  getAboutUsContent,
};

