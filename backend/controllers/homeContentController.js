const HomeContent = require("../models/HomeContent");

const getHomeContent = async (req, res) => {
  try {
    const homeContent = await HomeContent.findOne().sort({ createdAt: 1 }).lean();

    if (!homeContent) {
      return res.status(404).json({
        success: false,
        message: "Home content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: homeContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch home content",
      error: error.message,
    });
  }
};

module.exports = {
  getHomeContent,
};
