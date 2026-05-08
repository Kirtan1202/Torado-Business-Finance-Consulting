const ServicesContent = require("../models/ServicesContent");

const getServicesContent = async (req, res) => {
  try {
    const servicesContent = await ServicesContent.findOne().sort({ createdAt: 1 }).lean();

    if (!servicesContent) {
      return res.status(404).json({
        success: false,
        message: "Services content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: servicesContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch services content",
      error: error.message,
    });
  }
};

module.exports = {
  getServicesContent,
};
