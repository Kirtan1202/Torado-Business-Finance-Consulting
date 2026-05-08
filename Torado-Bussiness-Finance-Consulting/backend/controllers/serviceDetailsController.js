const ServiceDetails = require("../models/ServiceDetails");

const getServiceDetailsContent = async (req, res) => {
  try {
    const serviceDetailsContent = await ServiceDetails.findOne().sort({ createdAt: 1 }).lean();

    if (!serviceDetailsContent) {
      return res.status(404).json({
        success: false,
        message: "Service details content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: serviceDetailsContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch service details content",
      error: error.message,
    });
  }
};

module.exports = {
  getServiceDetailsContent,
};

