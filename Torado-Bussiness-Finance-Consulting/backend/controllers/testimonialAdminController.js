const Testimonial = require("../models/Testimonial");

const formatImagePath = (file) => (file ? `/uploads/${file.filename}` : undefined);

const getTestimonials = async (_req, res) => {
  try {
    const items = await Testimonial.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch testimonials", error: error.message });
  }
};

const createTestimonial = async (req, res) => {
  try {
    const clientName = (req.body.clientName || "").trim();
    const reviewText = (req.body.reviewText || "").trim();
    const rating = Number(req.body.rating || 0);

    if (!clientName || !reviewText || !rating) {
      return res.status(400).json({ success: false, message: "Client name, review text, and rating are required" });
    }

    const testimonial = await Testimonial.create({
      clientName,
      reviewText,
      company: (req.body.company || "").trim(),
      designation: (req.body.designation || "").trim(),
      rating,
      featured: req.body.featured === "true" || req.body.featured === true,
      approved: req.body.approved === "true" || req.body.approved === true,
      image: formatImagePath(req.file) || "",
    });

    return res.status(201).json({ success: true, data: testimonial });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create testimonial", error: error.message });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }

    testimonial.clientName = (req.body.clientName || testimonial.clientName).trim();
    testimonial.reviewText = (req.body.reviewText || testimonial.reviewText).trim();
    testimonial.company = req.body.company !== undefined ? (req.body.company || "").trim() : testimonial.company;
    testimonial.designation =
      req.body.designation !== undefined ? (req.body.designation || "").trim() : testimonial.designation;
    testimonial.rating = Number(req.body.rating || testimonial.rating);
    testimonial.featured = req.body.featured === "true" || req.body.featured === true;
    testimonial.approved = req.body.approved === "true" || req.body.approved === true;

    if (req.file) {
      testimonial.image = formatImagePath(req.file);
    }

    await testimonial.save();

    return res.status(200).json({ success: true, data: testimonial });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update testimonial", error: error.message });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }

    return res.status(200).json({ success: true, message: "Testimonial deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete testimonial", error: error.message });
  }
};

module.exports = {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
