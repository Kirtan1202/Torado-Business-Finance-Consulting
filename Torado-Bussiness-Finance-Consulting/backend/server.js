const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const path = require("path");
const cors = require("cors");
const homeContentRoutes = require("./routes/homeContentRoutes");
const servicesContentRoutes = require("./routes/servicesContentRoutes");
const serviceDetailsRoutes = require("./routes/serviceDetailsRoutes");
const aboutUsRoutes = require("./routes/aboutUsRoutes");
const companyHistoryRoutes = require("./routes/companyHistoryRoutes");
const teamRoutes = require("./routes/teamRoutes");
const faqContentRoutes = require("./routes/faqContentRoutes");
const privacyPolicyContentRoutes = require("./routes/privacyPolicyContentRoutes");
const termsConditionsContentRoutes = require("./routes/termsConditionsContentRoutes");
const errorPageContentRoutes = require("./routes/errorPageContentRoutes");
const allPortfolioContentRoutes = require("./routes/allPortfolioContentRoutes");
const portfolioDetailsContentRoutes = require("./routes/portfolioDetailsContentRoutes");
const blogLayoutContentRoutes = require("./routes/blogLayoutContentRoutes");
const singleBlogLayoutContentRoutes = require("./routes/singleBlogLayoutContentRoutes");
const contactContentRoutes = require("./routes/contactContentRoutes");
const seedPageContent = require("./utils/seedPageContent");
const seedAdminUser = require("./utils/seedAdminUser");
const adminAuthRoutes = require("./routes/adminAuthRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const adminServiceRoutes = require("./routes/adminServiceRoutes");
const adminTeamRoutes = require("./routes/adminTeamRoutes");
const adminTestimonialRoutes = require("./routes/adminTestimonialRoutes");
const adminBlogRoutes = require("./routes/adminBlogRoutes");
const adminBlogCategoryRoutes = require("./routes/adminBlogCategoryRoutes");
const adminMessageRoutes = require("./routes/adminMessageRoutes");
const adminSettingsRoutes = require("./routes/adminSettingsRoutes");
const adminPageContentRoutes = require("./routes/adminPageContentRoutes");
const adminProjectRoutes = require("./routes/adminProjectRoutes");
const adminFaqRoutes = require("./routes/adminFaqRoutes");
const adminMediaRoutes = require("./routes/adminMediaRoutes");
const publicCmsRoutes = require("./routes/publicCmsRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/home", homeContentRoutes);
app.use("/api/services", servicesContentRoutes);
app.use("/api/service-details", serviceDetailsRoutes);
app.use("/api/aboutus", aboutUsRoutes);
app.use("/api/companyhistory", companyHistoryRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/faq", faqContentRoutes);
app.use("/api/privacypolicy", privacyPolicyContentRoutes);
app.use("/api/termsconditions", termsConditionsContentRoutes);
app.use("/api/errorpage", errorPageContentRoutes);
app.use("/api/allportfolio", allPortfolioContentRoutes);
app.use("/api/portfoliodetails", portfolioDetailsContentRoutes);
app.use("/api/bloglayout", blogLayoutContentRoutes);
app.use("/api/singlebloglayout", singleBlogLayoutContentRoutes);
app.use("/api/contact", contactContentRoutes);
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/services", adminServiceRoutes);
app.use("/api/admin/team", adminTeamRoutes);
app.use("/api/admin/testimonials", adminTestimonialRoutes);
app.use("/api/admin/blogs", adminBlogRoutes);
app.use("/api/admin/blog-categories", adminBlogCategoryRoutes);
app.use("/api/admin/projects", adminProjectRoutes);
app.use("/api/admin/faqs", adminFaqRoutes);
app.use("/api/admin/media", adminMediaRoutes);
app.use("/api/admin/messages", adminMessageRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/admin/page-content", adminPageContentRoutes);
app.use("/api/cms", publicCmsRoutes);

const pricingPlanContentRoutes = require("./routes/pricingPlanContentRoutes");
const testimonialContentRoutes = require("./routes/testimonialContentRoutes");
app.use("/api/pricingplan", pricingPlanContentRoutes);
app.use("/api/testimonials", testimonialContentRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mydb";

const startServer = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
    await seedPageContent();
    console.log("Page content seeded");
    await seedAdminUser();
    console.log("Admin user seeded");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
