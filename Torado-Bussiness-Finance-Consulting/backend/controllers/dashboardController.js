const Service = require("../models/Service");
const TeamMember = require("../models/TeamMember");
const BlogPost = require("../models/BlogPost");
const ContactMessage = require("../models/ContactMessage");
const Testimonial = require("../models/Testimonial");
const Project = require("../models/Project");
const FaqItem = require("../models/FaqItem");
const MediaAsset = require("../models/MediaAsset");
const BlogCategory = require("../models/BlogCategory");

const getDashboardStats = async (_req, res) => {
  try {
    const [
      servicesCount,
      teamMembersCount,
      blogPostsCount,
      contactMessagesCount,
      testimonialsCount,
      projectsCount,
      faqCount,
      mediaCount,
      blogCategoriesCount,
    ] =
      await Promise.all([
        Service.countDocuments(),
        TeamMember.countDocuments(),
        BlogPost.countDocuments(),
        ContactMessage.countDocuments(),
        Testimonial.countDocuments(),
        Project.countDocuments(),
        FaqItem.countDocuments(),
        MediaAsset.countDocuments(),
        BlogCategory.countDocuments(),
      ]);

    const [publishedBlogs, approvedTestimonials, unreadMessages, activeServices, activeProjects] = await Promise.all([
      BlogPost.countDocuments({ status: "published" }),
      Testimonial.countDocuments({ approved: true }),
      ContactMessage.countDocuments({ read: false }),
      Service.countDocuments({ status: "active" }),
      Project.countDocuments({ status: "active" }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totals: {
          servicesCount,
          teamMembersCount,
          blogPostsCount,
          contactMessagesCount,
          testimonialsCount,
          projectsCount,
          faqCount,
          mediaCount,
          blogCategoriesCount,
        },
        analytics: {
          contentMix: [
            { label: "Active Services", value: activeServices },
            { label: "Active Projects", value: activeProjects },
            { label: "Published Blogs", value: publishedBlogs },
            { label: "Approved Testimonials", value: approvedTestimonials },
            { label: "Unread Messages", value: unreadMessages },
          ],
          activitySummary: [
            { label: "Services", value: servicesCount },
            { label: "Team", value: teamMembersCount },
            { label: "Blogs", value: blogPostsCount },
            { label: "Projects", value: projectsCount },
            { label: "FAQs", value: faqCount },
            { label: "Media", value: mediaCount },
            { label: "Categories", value: blogCategoriesCount },
            { label: "Messages", value: contactMessagesCount },
          ],
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load dashboard statistics",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
