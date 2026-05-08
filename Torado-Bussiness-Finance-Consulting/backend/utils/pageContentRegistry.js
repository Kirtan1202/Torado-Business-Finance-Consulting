const HomeContent = require("../models/HomeContent");
const ServicesContent = require("../models/ServicesContent");
const ServiceDetails = require("../models/ServiceDetails");
const AboutUs = require("../models/AboutUs");
const CompanyHistory = require("../models/CompanyHistory");
const Team = require("../models/Team");
const FaqContent = require("../models/FaqContent");
const PrivacyPolicyContent = require("../models/PrivacyPolicyContent");
const TermsConditionsContent = require("../models/TermsConditionsContent");
const ErrorPageContent = require("../models/ErrorPageContent");
const AllPortfolioContent = require("../models/AllPortfolioContent");
const PortfolioDetailsContent = require("../models/PortfolioDetailsContent");
const PricingPlanContent = require("../models/PricingPlanContent");
const TestimonialContent = require("../models/TestimonialContent");
const BlogLayoutContent = require("../models/BlogLayoutContent");
const SingleBlogLayoutContent = require("../models/SingleBlogLayoutContent");
const ContactContent = require("../models/ContactContent");

const pageContentRegistry = {
  home: { label: "Home", model: HomeContent },
  services: { label: "Services Page", model: ServicesContent },
  serviceDetails: { label: "Service Details", model: ServiceDetails },
  aboutUs: { label: "About Us", model: AboutUs },
  companyHistory: { label: "Company History", model: CompanyHistory },
  team: { label: "Team Page", model: Team },
  faq: { label: "FAQ", model: FaqContent },
  privacyPolicy: { label: "Privacy Policy", model: PrivacyPolicyContent },
  termsConditions: { label: "Terms & Conditions", model: TermsConditionsContent },
  errorPage: { label: "404 Error Page", model: ErrorPageContent },
  allPortfolio: { label: "Portfolio Listing", model: AllPortfolioContent },
  portfolioDetails: { label: "Portfolio Details", model: PortfolioDetailsContent },
  pricingPlan: { label: "Pricing Plan", model: PricingPlanContent },
  testimonialsPage: { label: "Testimonials Page", model: TestimonialContent },
  blogLayout: { label: "Blog Layout", model: BlogLayoutContent },
  singleBlogLayout: { label: "Single Blog Layout", model: SingleBlogLayoutContent },
  contact: { label: "Contact Page", model: ContactContent },
};

module.exports = pageContentRegistry;
