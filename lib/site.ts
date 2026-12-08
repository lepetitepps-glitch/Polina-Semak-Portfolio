/** Facts that appear on several pages. Change them here, not in the components. */
export const site = {
  name: "Polina Semak",
  email: "semakpolina.usa@gmail.com",
  replyTime: "1 day",
  nextOpening: "January 2027",
  /** Paste a booking link (Cal.com, Calendly...) to switch "Book a call" on. */
  bookingUrl: "",
  timeZone: "America/Los_Angeles",
} as const;

export const nav = [
  { sheet: "A-01", label: "Home", href: "/" },
  { sheet: "A-02", label: "Work", href: "/work" },
  { sheet: "A-03", label: "Services", href: "/services" },
  { sheet: "A-04", label: "About", href: "/about" },
  { sheet: "A-05", label: "Contact", href: "/contact" },
] as const;

export const aboutText =
  "I’m Polina, a web designer in Vancouver, WA, and I started in nuclear physics, so I think about structure first. I design websites for architecture studios, and every project starts with one question: what does your client need to see before they write to you? I work under my own name with Semak Agency behind me, and I take one project at a time.";

export const packages = [
  {
    name: "Landing page",
    price: "from $2,500",
    included:
      "One page, built on a study of your studio and how you win clients. Every block leads visitors toward the one action that matters to you.",
    time: "From 3 weeks",
  },
  {
    name: "Landing page with animations",
    price: "from $3,500",
    included:
      "The landing page, brought to life with subtle, considered motion that guides the eye. More elaborate animation is quoted separately.",
    time: "From 4 weeks",
  },
  {
    name: "Multi-page website",
    price: "from $4,000",
    included:
      "Built on the same study: 3 to 7 pages, each presenting a different side of your practice in depth. A broader site also strengthens your SEO. Additional pages are quoted separately.",
    time: "From 5 weeks",
  },
  {
    name: "Multi-page website with animations",
    price: "from $5,500",
    included:
      "The multi-page website with smooth, purposeful animation. Each scroll makes the next step clear, and the experience is engaging enough that visitors stay and explore.",
    time: "From 7 weeks",
  },
] as const;

/** The four numbered decisions on the ClearPath first screen. */
export const clearpathDecisions = [
  "CTA above the fold: “see feasibility today”",
  "One promise in the headline: from idea to approved permit",
  "Navigation by the visitor's question: feasibility, services, projects",
  "A contact button after every key block, down the whole page",
];
