const ContactContent = require("../models/ContactContent");
const ContactMessage = require("../models/ContactMessage");

const getContactContent = async (req, res) => {
  try {
    const contactContent = await ContactContent.findOne().sort({ createdAt: 1 }).lean();

    if (!contactContent) {
      return res.status(404).json({
        success: false,
        message: "Contact content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: contactContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact content",
      error: error.message,
    });
  }
};

const createContactMessage = async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const phone = (req.body.phone || "").trim();
    const subject = (req.body.subject || "").trim();
    const message = (req.body.message || "").trim();
    const consentAccepted = req.body.consentAccepted === true;

    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone, subject and message are required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    if (!consentAccepted) {
      return res.status(400).json({
        success: false,
        message: "Please accept the Terms & Conditions and Privacy Policy",
      });
    }

    await ContactMessage.create({
      name,
      email,
      phone,
      subject,
      message,
      consentAccepted,
    });

    return res.status(201).json({
      success: true,
      message: "Contact message submitted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit contact message",
      error: error.message,
    });
  }
};

module.exports = {
  getContactContent,
  createContactMessage,
};
