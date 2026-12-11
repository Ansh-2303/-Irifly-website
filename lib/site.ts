// Every fact the site prints about Irifly lives here, so a change is made once.
// Values set to null are left out of the page.

export const site = {
  url: "https://irifly.com",
  legalName: "IriFly Technologies",
  legalNameConfirmed: true,
  city: "Vadodara",
  state: "Gujarat",
  address: null as string | null, // full office address
  email: "iriflytechnologies@gmail.com",
  phoneDisplay: "+91 81412 02375",
  phoneHref: "tel:+918141202375",
  whatsapp: "918141202375",
  whatsappText: "Hi Irifly, I'd like to talk about a project.",
  hours: null as string | null, // office hours in IST
  founded: "2026",
  tagline: "Together we innovate",
  social: {
    instagram: "https://www.instagram.com/iriflytechnologies/",
    linkedin: "https://www.linkedin.com/in/iri-fly-938b37328",
    x: null as string | null,
    github: null as string | null,
  },
  crm: {
    home: "https://crm.irifly.com",
    pricing: "https://crm.irifly.com/#pricing",
    login: "https://crm.irifly.com/login",
    // Five clickable design concepts for the CRM, hosted separately at irifly.com/product/
    designs: "https://irifly.com/product/",
  },
};

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText)}`;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/tech-stack/", label: "Tech Stack" },
  { href: "/industries/", label: "Industries" },
  { href: "/about/", label: "About" },
  { href: "/#process", label: "Process" },
];
