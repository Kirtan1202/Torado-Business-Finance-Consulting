const TestimonialContent = require("../models/TestimonialContent");

const getTestimonialContent = async (req, res) => {
  try {
    const testimonialContent = await TestimonialContent.findOne().sort({ createdAt: 1 }).lean();

    if (!testimonialContent) {
      return res.status(404).json({
        success: false,
        message: "Testimonial content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: testimonialContent.content,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch testimonial content",
      error: error.message,
    });
  }
};

module.exports = {
  getTestimonialContent,
};
