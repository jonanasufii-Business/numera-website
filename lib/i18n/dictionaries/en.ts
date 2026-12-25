/** Shared UI strings (English). Mirror this shape for sq.ts and mk.ts. */
export const en = {
  nav: {
    platform: "Platform",
    features: "Features",
    howItWorks: "How it works",
    about: "About",
    contact: "Contact",
    login: "Log in",
    liveDemo: "Try the live demo",
    bookWalkthrough: "Book a walkthrough",
    menu: "Menu",
    close: "Close menu",
    primary: "Main",
  },
  cta: {
    liveDemo: "Try the live demo",
    bookWalkthrough: "Book a walkthrough",
    apply: "Apply for access",
  },
  footer: {
    tagline: "One connected place for inventory, sales, deliveries and money.",
    product: "Product",
    company: "Company",
    getStarted: "Get started",
    legal: "Legal",
    solutions: "Solutions",
    smartOrdering: "Smart Ordering",
    privacy: "Privacy policy",
    terms: "Terms of use",
    languageNote: "Website in English. Albanian and Macedonian versions are in preparation.",
  },
  demo: {
    illustrative: "Illustrative data",
  },
  forms: {
    required: "Required",
    optional: "Optional",
    sending: "Sending…",
    errors: {
      generic: "Something went wrong. Check your connection and try again.",
      unavailable:
        "We can't receive requests online right now. Email us instead and we'll reply personally.",
      fixFields: "Check the highlighted fields.",
    },
    mockNotice:
      "Development preview: the form works, but nothing was sent. Connect the submission API before launch.",
  },
} as const;

export type Dictionary = typeof en;
