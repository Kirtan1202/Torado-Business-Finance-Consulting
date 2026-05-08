const CompanyHistory = require("../models/CompanyHistory");

const getCompanyHistoryContent = async (req, res) => {
  try {
    const companyHistoryContent = await CompanyHistory.findOne().sort({ createdAt: 1 }).lean();

    if (!companyHistoryContent) {
      return res.status(404).json({
        success: false,
        message: "Company history content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: companyHistoryContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch company history content",
      error: error.message,
    });
  }
};

module.exports = {
  getCompanyHistoryContent,
};

