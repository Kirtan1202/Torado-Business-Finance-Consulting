module.exports = {
  hero: {
    breadcrumb: ["Home", "Contact Us"],
  },
  contactInfoCards: [
    {
      title: "Phone",
      iconKey: "phone",
      items: [
        {
          kind: "link",
          value: "+018823456789",
          href: "tel:+018823456789",
        },
        {
          kind: "link",
          value: "+018823456789",
          href: "tel:+018823456789",
        },
      ],
    },
    {
      title: "Email",
      iconKey: "mail",
      items: [
        {
          kind: "link",
          value: "hello@mafi.com",
          href: "mailto:hello@mafi.com",
        },
      ],
    },
    {
      title: "Email",
      iconKey: "mail",
      items: [
        {
          kind: "link",
          value: "hello@mafi.com",
          href: "mailto:hello@mafi.com",
        },
        {
          kind: "link",
          value: "support@mafi.com",
          href: "mailto:support@mafi.com",
        },
      ],
    },
    {
      title: "Address",
      iconKey: "map",
      items: [
        {
          kind: "text",
          value: "One chase New York,52536,",
        },
        {
          kind: "text",
          value: "Canada 25 Broadway 12th Floor",
        },
      ],
    },
  ],
  form: {
    fields: {
      name: "Name",
      email: "Email Address",
      phone: "Phone Number",
      subject: "Subject",
      message: "Write Message",
    },
    consent: {
      prefix: "I agree to the",
      termsLabel: "Terms & Conditions",
      termsPath: "/Pages/termsconditions",
      conjunction: "and",
      privacyLabel: "Privacy Policy",
      privacyPath: "/Pages/privacypolicy",
    },
    submitButtonLabel: "Send Message",
    successMessage: "Your message has been sent successfully.",
    failureMessage: "Unable to send message right now. Please try again.",
  },
  map: {
    title: "Torado office location",
    embedUrl:
      "https://maps.google.com/maps?q=121%20King%20St,%20Melbourne%20VIC%203000&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
};
