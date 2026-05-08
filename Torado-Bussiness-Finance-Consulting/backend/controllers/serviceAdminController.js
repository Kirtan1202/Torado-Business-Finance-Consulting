const Service = require("../models/Service");
const slugify = require("../utils/slugify");

const formatImagePath = (file) => (file ? `/uploads/${file.filename}` : undefined);
const parseList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
const parseFaqs = (value) => {
  if (!value) {
    return [];
  }

  return String(value)
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const [question, ...answerParts] = item.split("|");
      return {
        question: (question || "").trim(),
        answer: answerParts.join("|").trim(),
      };
    })
    .filter((item) => item.question && item.answer);
};

const ensureUniqueSlug = async (baseSlug, currentId) => {
  let candidate = baseSlug || `service-${Date.now()}`;
  let index = 1;

  while (
    await Service.exists({
      slug: candidate,
      ...(currentId ? { _id: { $ne: currentId } } : {}),
    })
  ) {
    candidate = `${baseSlug}-${index}`;
    index += 1;
  }

  return candidate;
};

const getServices = async (_req, res) => {
  try {
    const items = await Service.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch services", error: error.message });
  }
};

const createService = async (req, res) => {
  try {
    const title = (req.body.title || "").trim();
    const description = (req.body.description || "").trim();
    const status = req.body.status === "inactive" ? "inactive" : "active";

    if (!title || !description) {
      return res.status(400).json({ success: false, message: "Title and description are required" });
    }

    const service = await Service.create({
      title,
      description,
      shortDescription: (req.body.shortDescription || "").trim(),
      content: (req.body.content || "").trim(),
      icon: (req.body.icon || "").trim(),
      status,
      slug: await ensureUniqueSlug(slugify(title)),
      image: formatImagePath(req.file) || "",
      features: parseList(req.body.features),
      benefits: parseList(req.body.benefits),
      faqs: parseFaqs(req.body.faqs),
      seo: {
        metaTitle: (req.body.metaTitle || "").trim(),
        metaDescription: (req.body.metaDescription || "").trim(),
        keywords: parseList(req.body.seoKeywords),
      },
    });

    return res.status(201).json({ success: true, data: service });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create service", error: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    const nextTitle = (req.body.title || service.title).trim();
    if (nextTitle !== service.title) {
      service.slug = await ensureUniqueSlug(slugify(nextTitle), service._id);
    }

    service.title = nextTitle;
    service.description = (req.body.description || service.description).trim();
    service.shortDescription =
      req.body.shortDescription !== undefined ? (req.body.shortDescription || "").trim() : service.shortDescription;
    service.content = req.body.content !== undefined ? (req.body.content || "").trim() : service.content;
    service.icon = req.body.icon !== undefined ? (req.body.icon || "").trim() : service.icon;
    service.status = req.body.status === "inactive" ? "inactive" : "active";
    service.features = req.body.features !== undefined ? parseList(req.body.features) : service.features;
    service.benefits = req.body.benefits !== undefined ? parseList(req.body.benefits) : service.benefits;
    service.faqs = req.body.faqs !== undefined ? parseFaqs(req.body.faqs) : service.faqs;
    service.seo = {
      metaTitle: req.body.metaTitle !== undefined ? (req.body.metaTitle || "").trim() : service.seo?.metaTitle || "",
      metaDescription:
        req.body.metaDescription !== undefined
          ? (req.body.metaDescription || "").trim()
          : service.seo?.metaDescription || "",
      keywords: req.body.seoKeywords !== undefined ? parseList(req.body.seoKeywords) : service.seo?.keywords || [],
    };

    if (req.file) {
      service.image = formatImagePath(req.file);
    }

    await service.save();

    return res.status(200).json({ success: true, data: service });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update service", error: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    return res.status(200).json({ success: true, message: "Service deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete service", error: error.message });
  }
};

module.exports = {
  getServices,
  createService,
  updateService,
  deleteService,
};
