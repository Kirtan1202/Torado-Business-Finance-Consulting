const pageContentRegistry = require("./pageContentRegistry");
const pageContentDefaults = require("./pageContentDefaults");

const seedPageContent = async () => {
  await Promise.all(
    Object.entries(pageContentDefaults).map(async ([key, content]) => {
      const entry = pageContentRegistry[key];

      if (!entry) {
        return null;
      }

      const existingDocument = await entry.model.findOne().lean();

      if (existingDocument) {
        return existingDocument;
      }

      return entry.model.create({ content });
    })
  );
};

module.exports = seedPageContent;
