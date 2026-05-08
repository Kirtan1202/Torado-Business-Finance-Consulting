const PrivacyPolicyContent = require("../models/PrivacyPolicyContent");

const getPrivacyPolicyContent = async (req, res) => {
  try {
    const privacyPolicyContent = await PrivacyPolicyContent.findOne()
      .sort({ createdAt: 1 })
      .lean();

    if (!privacyPolicyContent) {
      return res.status(404).json({
        success: false,
        message: "Privacy policy content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: privacyPolicyContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch privacy policy content",
      error: error.message,
    });
  }
};

module.exports = {
  getPrivacyPolicyContent,
};
