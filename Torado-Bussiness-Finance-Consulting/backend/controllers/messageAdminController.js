const ContactMessage = require("../models/ContactMessage");

const getMessages = async (_req, res) => {
  try {
    const items = await ContactMessage.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch contact messages", error: error.message });
  }
};

const updateMessageStatus = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, message: "Contact message not found" });
    }

    message.read = req.body.read === true || req.body.read === "true";
    await message.save();

    return res.status(200).json({ success: true, data: message });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update message", error: error.message });
  }
};

const deleteMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, message: "Contact message not found" });
    }

    return res.status(200).json({ success: true, message: "Contact message deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete message", error: error.message });
  }
};

module.exports = {
  getMessages,
  updateMessageStatus,
  deleteMessage,
};
