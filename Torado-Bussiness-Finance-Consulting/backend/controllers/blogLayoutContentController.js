const BlogLayoutContent = require("../models/BlogLayoutContent");

const getBlogLayoutContent = async (req, res) => {
  try {
    const blogLayoutContent = await BlogLayoutContent.findOne().sort({ createdAt: 1 }).lean();

    if (!blogLayoutContent) {
      return res.status(404).json({
        success: false,
        message: "Blog layout content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: blogLayoutContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog layout content",
      error: error.message,
    });
  }
};

module.exports = {
  getBlogLayoutContent,
};
