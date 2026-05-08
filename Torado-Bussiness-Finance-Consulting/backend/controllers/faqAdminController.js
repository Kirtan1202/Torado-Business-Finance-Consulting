const FaqItem = require("../models/FaqItem");

const getFaqItems = async (_req, res) => {
  try {
    const data = await FaqItem.find().sort({ order: 1, createdAt: -1 });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch FAQs", error: error.message });
  }
};

const createFaqItem = async (req, res) => {
  try {
    const question = (req.body.question || "").trim();
    const answer = (req.body.answer || "").trim();

    if (!question || !answer) {
      return res.status(400).json({ success: false, message: "Question and answer are required" });
    }

    const data = await FaqItem.create({
      question,
      answer,
      category: (req.body.category || "general").trim(),
      page: (req.body.page || "faq").trim(),
      order: Number(req.body.order || 0),
      status: req.body.status === "inactive" ? "inactive" : "active",
    });

    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create FAQ", error: error.message });
  }
};

const updateFaqItem = async (req, res) => {
  try {
    const item = await FaqItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "FAQ not found" });
    }

    item.question = (req.body.question || item.question).trim();
    item.answer = (req.body.answer || item.answer).trim();
    item.category = (req.body.category || item.category).trim();
    item.page = (req.body.page || item.page).trim();
    item.order = Number(req.body.order ?? item.order);
    item.status = req.body.status === "inactive" ? "inactive" : "active";
    await item.save();

    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update FAQ", error: error.message });
  }
};

const deleteFaqItem = async (req, res) => {
  try {
    const item = await FaqItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "FAQ not found" });
    }

    return res.status(200).json({ success: true, message: "FAQ deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete FAQ", error: error.message });
  }
};

module.exports = {
  getFaqItems,
  createFaqItem,
  updateFaqItem,
  deleteFaqItem,
};
