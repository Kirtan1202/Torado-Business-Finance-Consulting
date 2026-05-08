const WebsiteSetting = require("../models/WebsiteSetting");

const formatImagePath = (file) => (file ? `/uploads/${file.filename}` : undefined);
const parseLinks = (value) =>
  String(value || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const [label, ...pathParts] = item.split("|");
      return {
        label: (label || "").trim(),
        path: pathParts.join("|").trim(),
      };
    })
    .filter((item) => item.label && item.path);
const parseList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const getWebsiteSettings = async (_req, res) => {
  try {
    let settings = await WebsiteSetting.findOne();

    if (!settings) {
      settings = await WebsiteSetting.create({});
    }

    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch website settings",
      error: error.message,
    });
  }
};

const updateWebsiteSettings = async (req, res) => {
  try {
    let settings = await WebsiteSetting.findOne();

    if (!settings) {
      settings = new WebsiteSetting();
    }

    settings.phone = (req.body.phone || settings.phone || "").trim();
    settings.email = (req.body.email || settings.email || "").trim().toLowerCase();
    settings.address = (req.body.address || settings.address || "").trim();
    settings.footerContent = (req.body.footerContent || settings.footerContent || "").trim();
    settings.header = {
      navigation:
        req.body.navigation !== undefined ? parseLinks(req.body.navigation) : settings.header?.navigation || [],
      ctaButtonLabel:
        req.body.headerCtaButtonLabel !== undefined
          ? (req.body.headerCtaButtonLabel || "").trim()
          : settings.header?.ctaButtonLabel || "",
      ctaButtonLink:
        req.body.headerCtaButtonLink !== undefined
          ? (req.body.headerCtaButtonLink || "").trim()
          : settings.header?.ctaButtonLink || "",
    };
    settings.footer = {
      copyrightText:
        req.body.copyrightText !== undefined
          ? (req.body.copyrightText || "").trim()
          : settings.footer?.copyrightText || "",
      quickLinks:
        req.body.footerQuickLinks !== undefined
          ? parseLinks(req.body.footerQuickLinks)
          : settings.footer?.quickLinks || [],
    };
    settings.contactPage = {
      googleMapEmbedUrl:
        req.body.googleMapEmbedUrl !== undefined
          ? (req.body.googleMapEmbedUrl || "").trim()
          : settings.contactPage?.googleMapEmbedUrl || "",
      formTitle:
        req.body.contactFormTitle !== undefined
          ? (req.body.contactFormTitle || "").trim()
          : settings.contactPage?.formTitle || "",
      formSubtitle:
        req.body.contactFormSubtitle !== undefined
          ? (req.body.contactFormSubtitle || "").trim()
          : settings.contactPage?.formSubtitle || "",
    };
    settings.ctaBanner = {
      title: req.body.ctaTitle !== undefined ? (req.body.ctaTitle || "").trim() : settings.ctaBanner?.title || "",
      subtitle:
        req.body.ctaSubtitle !== undefined ? (req.body.ctaSubtitle || "").trim() : settings.ctaBanner?.subtitle || "",
      buttonLabel:
        req.body.ctaButtonLabel !== undefined
          ? (req.body.ctaButtonLabel || "").trim()
          : settings.ctaBanner?.buttonLabel || "",
      buttonLink:
        req.body.ctaButtonLink !== undefined
          ? (req.body.ctaButtonLink || "").trim()
          : settings.ctaBanner?.buttonLink || "",
    };
    settings.socialLinks = {
      linkedin: req.body.linkedin || settings.socialLinks?.linkedin || "",
      twitter: req.body.twitter || settings.socialLinks?.twitter || "",
      facebook: req.body.facebook || settings.socialLinks?.facebook || "",
      instagram: req.body.instagram || settings.socialLinks?.instagram || "",
      youtube: req.body.youtube || settings.socialLinks?.youtube || "",
    };
    settings.seo = {
      siteTitle: req.body.siteTitle !== undefined ? (req.body.siteTitle || "").trim() : settings.seo?.siteTitle || "",
      metaTitle: req.body.metaTitle !== undefined ? (req.body.metaTitle || "").trim() : settings.seo?.metaTitle || "",
      metaDescription:
        req.body.metaDescription !== undefined
          ? (req.body.metaDescription || "").trim()
          : settings.seo?.metaDescription || "",
      keywords: req.body.seoKeywords !== undefined ? parseList(req.body.seoKeywords) : settings.seo?.keywords || [],
      ogImage: settings.seo?.ogImage || "",
    };

    if (req.file) {
      settings.logo = formatImagePath(req.file);
    }

    await settings.save();

    return res.status(200).json({
      success: true,
      data: settings,
      message: "Website settings updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update website settings",
      error: error.message,
    });
  }
};

module.exports = {
  getWebsiteSettings,
  updateWebsiteSettings,
};
