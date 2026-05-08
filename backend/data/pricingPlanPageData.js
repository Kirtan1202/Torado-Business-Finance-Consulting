module.exports = {
  hero: {
    breadcrumb: ["Home", "Pricing Plan"],
  },
  plans: [
    {
      name: "Silver pack",
      price: "$67.00",
      subtitle: "Suitable For Starter",
      pricePeriod: "/ Per Month",
      purchaseButtonLabel: "Purchase Now",
      features: [
        { text: "5 PPC Campaigns", ok: true },
        { text: "Digital Marketing", ok: true },
        { text: "Marketing Agency", ok: true },
        { text: "Seo Friendly", ok: false },
        { text: "UI/UX designs", ok: false },
      ],
    },
    {
      name: "Gold pack",
      price: "$77.00",
      subtitle: "Suitable For Starter",
      pricePeriod: "/ Per Month",
      purchaseButtonLabel: "Purchase Now",
      features: [
        { text: "5 PPC Campaigns", ok: true },
        { text: "Digital Marketing", ok: true },
        { text: "Marketing Agency", ok: true },
        { text: "Seo Friendly", ok: true },
        { text: "UI/UX designs", ok: false },
      ],
    },
    {
      name: "Platinum pack",
      price: "$87.00",
      subtitle: "Suitable For Starter",
      pricePeriod: "/ Per Month",
      purchaseButtonLabel: "Purchase Now",
      features: [
        { text: "5 PPC Campaigns", ok: true },
        { text: "Digital Marketing", ok: true },
        { text: "Marketing Agency", ok: true },
        { text: "Seo Friendly", ok: true },
        { text: "UI/UX designs", ok: true },
      ],
    },
  ],
  solution: {
    topline: "Next Level Business Consulting",
    titleLines: ["We Creating Solutions For Your", "Organization & Business"],
    intro:
      "Many desktop publishing packages and web page editors now use Lorem as fhalufldeext, and a search for 'lorem ipsum' will uncover many publishing packages",
    features: [
      {
        title: "Protect Your Business",
        descriptionLines: ["Publishing packages and webe", "editors now use"],
      },
      {
        title: "Optimize Your Systems",
        descriptionLines: ["Publishing packages and webe", "editors now use"],
      },
    ],
    stats: [
      { value: "1290+", label: "Satisfied Clients" },
      { value: "90+", label: "Worldwide Brunches" },
      { value: "287+", label: "Team Members" },
    ],
    imageKey: "aboutImgBottom",
    imageAlt: "Business team working",
  },
  cta: {
    titleLines: ["The Best Solutions For Developing", "Your Consulting Business"],
    buttonLabel: "Get Free Quote",
    leftImageKey: "ctaImgLeft",
    leftImageAlt: "Business discussion",
    rightImageKey: "ctaImgRight",
    rightImageAlt: "Team planning",
  },
};
