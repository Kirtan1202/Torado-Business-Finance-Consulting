const TermsConditionsContent = require("../models/TermsConditionsContent");

const getTermsConditionsContent = async (req, res) => {
  try {
    const termsConditionsContent = await TermsConditionsContent.findOne()
      .sort({ createdAt: 1 })
      .lean();

    if (!termsConditionsContent) {
      return res.status(404).json({
        success: false,
        message: "Terms and conditions content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: termsConditionsContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch terms and conditions content",
      error: error.message,
    });
  }
};

module.exports = {
  getTermsConditionsContent,
};
