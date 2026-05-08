const Team = require("../models/Team");

const getTeamContent = async (req, res) => {
  try {
    const teamContent = await Team.findOne().sort({ createdAt: 1 }).lean();

    if (!teamContent) {
      return res.status(404).json({
        success: false,
        message: "Team content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: teamContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch team content",
      error: error.message,
    });
  }
};

module.exports = {
  getTeamContent,
};

