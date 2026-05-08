const TeamMember = require("../models/TeamMember");

const formatImagePath = (file) => (file ? `/uploads/${file.filename}` : undefined);
const parseList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const getTeamMembers = async (_req, res) => {
  try {
    const items = await TeamMember.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch team members", error: error.message });
  }
};

const createTeamMember = async (req, res) => {
  try {
    const { name = "", designation = "", bio = "", status = "active" } = req.body;
    if (!name.trim() || !designation.trim() || !bio.trim()) {
      return res.status(400).json({ success: false, message: "Name, designation, and bio are required" });
    }

    const teamMember = await TeamMember.create({
      name: name.trim(),
      designation: designation.trim(),
      bio: bio.trim(),
      shortBio: (req.body.shortBio || "").trim(),
      expertise: parseList(req.body.expertise),
      experienceYears: Number(req.body.experienceYears || 0),
      email: (req.body.email || "").trim(),
      phone: (req.body.phone || "").trim(),
      status: status === "inactive" ? "inactive" : "active",
      image: formatImagePath(req.file) || "",
      socialLinks: {
        linkedin: req.body.linkedin || "",
        twitter: req.body.twitter || "",
        facebook: req.body.facebook || "",
        instagram: req.body.instagram || "",
      },
    });

    return res.status(201).json({ success: true, data: teamMember });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create team member", error: error.message });
  }
};

const updateTeamMember = async (req, res) => {
  try {
    const teamMember = await TeamMember.findById(req.params.id);
    if (!teamMember) {
      return res.status(404).json({ success: false, message: "Team member not found" });
    }

    teamMember.name = (req.body.name || teamMember.name).trim();
    teamMember.designation = (req.body.designation || teamMember.designation).trim();
    teamMember.bio = (req.body.bio || teamMember.bio).trim();
    teamMember.shortBio = req.body.shortBio !== undefined ? (req.body.shortBio || "").trim() : teamMember.shortBio;
    teamMember.expertise = req.body.expertise !== undefined ? parseList(req.body.expertise) : teamMember.expertise;
    teamMember.experienceYears =
      req.body.experienceYears !== undefined ? Number(req.body.experienceYears || 0) : teamMember.experienceYears;
    teamMember.email = req.body.email !== undefined ? (req.body.email || "").trim() : teamMember.email;
    teamMember.phone = req.body.phone !== undefined ? (req.body.phone || "").trim() : teamMember.phone;
    teamMember.status = req.body.status === "inactive" ? "inactive" : "active";
    teamMember.socialLinks = {
      linkedin: req.body.linkedin || teamMember.socialLinks.linkedin || "",
      twitter: req.body.twitter || teamMember.socialLinks.twitter || "",
      facebook: req.body.facebook || teamMember.socialLinks.facebook || "",
      instagram: req.body.instagram || teamMember.socialLinks.instagram || "",
    };

    if (req.file) {
      teamMember.image = formatImagePath(req.file);
    }

    await teamMember.save();

    return res.status(200).json({ success: true, data: teamMember });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update team member", error: error.message });
  }
};

const deleteTeamMember = async (req, res) => {
  try {
    const teamMember = await TeamMember.findByIdAndDelete(req.params.id);
    if (!teamMember) {
      return res.status(404).json({ success: false, message: "Team member not found" });
    }

    return res.status(200).json({ success: true, message: "Team member deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete team member", error: error.message });
  }
};

module.exports = {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
};
