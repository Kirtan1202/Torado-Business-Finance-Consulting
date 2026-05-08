const SingleBlogLayoutContent = require("../models/SingleBlogLayoutContent");

const getSingleBlogLayoutContent = async (req, res) => {
  try {
    const singleBlogLayoutContent = await SingleBlogLayoutContent.findOne().sort({ createdAt: 1 }).lean();

    if (!singleBlogLayoutContent) {
      return res.status(404).json({
        success: false,
        message: "Single blog layout content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: singleBlogLayoutContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch single blog layout content",
      error: error.message,
    });
  }
};

module.exports = {
  getSingleBlogLayoutContent,
};
