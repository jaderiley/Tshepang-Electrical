/* ============================================================
   CONFIG — edit ONLY this file per client
   REBUILT FROM THE CLIENT'S OWN SITE: https://www.tshepang.co.za
   scraped 2026-08-25 by rebuild_from_existing.py
   placeholder (Pexels stock) image slots: NONE — all images are theirs
   ============================================================ */

const CONFIG = {

  // ─── BUSINESS INFO ───────────────────────────────────────
  business: {
    name:      "Tshepang Electrical",
    phone:     "+27117686017",
    whatsapp:  "+27117686017",
    address:   "Johannesburg",
    hours:     "Call us for hours",
    region:    "Gauteng",
    priceRange:"$$",
    suburbs: [
      "Roodepoort"
    ]
  },

  // ─── PAGE META / SEO ─────────────────────────────────────
  meta: {
    title:       "Tshepang Electrical — Electrician in Johannesburg",
    description: "The company that actively build environments that place value and reward honesty, which is the cornerstone of any relationship. We always strive for…",
    url:         ""  // Live domain — they already own www.tshepang.co.za
  },

  // ─── BRANDING ────────────────────────────────────────────
  branding: {
    palette:  "volt",   // ember | security | forest | volt | tide
    ogImage:  "images/og.jpg"
  },

  // ─── CONTENT ─────────────────────────────────────────────
  content: {
    eyebrow:    "Electrician · Johannesburg & surrounds",
    heroTitle:  "Electrical faults, installations — <em>fixed properly.</em>",
    heroLead:   "The company that actively build environments that place value and reward honesty, which is the cornerstone of any relationship. We always strive for consistent and transparent communication with staff and clients to create a long term partnerships. Throughout…",

    googleRating: "4.4",
    reviewsCount: "47",
    featuredQuote: "Goals and Objectives",
    featuredQuoteAuthor: "— Tshepang Electrical",

    trustSignals: ["Premier Provider of…", "(We Bring Power To The…", "ECA: Electrical…", "ECB: Electrical…"],

    // ─── SERVICES (scraped from their own site) ────────────
    servicesTitle: "Electrical work done safely and correctly.",
    servicesLead:  "From a tripping breaker to a full rewire — we diagnose, repair and certify.",
    services: [
      {
        icon:  "bolt",
        title: "Premier Provider of Electrical Infrastructure Se",
        desc:  "Ask us about premier provider of electrical infrastructure se — call or WhatsApp for a quote."
      },
      {
        icon:  "wrench",
        title: "(We Bring Power To The People)",
        desc:  "Ask us about (we bring power to the people) — call or WhatsApp for a quote."
      },
      {
        icon:  "circuit",
        title: "ECA: Electrical Contracting Association",
        desc:  "Ask us about eca: electrical contracting association — call or WhatsApp for a quote."
      },
      {
        icon:  "gauge",
        title: "ECB: Electrical Contracting Board",
        desc:  "Ask us about ecb: electrical contracting board — call or WhatsApp for a quote."
      },
      {
        icon:  "shield",
        title: "Installation of street and high-mast lighting",
        desc:  "Ask us about installation of street and high-mast lighting — call or WhatsApp for a quote."
      },
      {
        icon:  "hardhat",
        title: "Turnkey electrical projects",
        desc:  "Ask us about turnkey electrical projects — call or WhatsApp for a quote."
      },
    ],

    // ─── WORK GALLERY ──────────────────────────────────────
    galleryTitle: "The work, up close.",
    galleryLead:  "A look at the kind of work we handle every week.",
    gallery: [
      {
        image:   "images/work-1.jpg",
        art:     "lockCylinderPick",
        fig:     "01 — Their work",
        title:   "From their own site",
        caption: "Recent work by Tshepang Electrical."
      },
      {
        image:   "images/work-2.jpg",
        art:     "lockCylinderPick",
        fig:     "02 — Their work",
        title:   "From their own site",
        caption: "Recent work by Tshepang Electrical."
      },
      {
        image:   "images/work-3.jpg",
        art:     "lockCylinderPick",
        fig:     "03 — Their work",
        title:   "From their own site",
        caption: "Recent work by Tshepang Electrical."
      },
      {
        image:   "images/work-4.jpg",
        art:     "lockCylinderPick",
        fig:     "04 — Their work",
        title:   "From their own site",
        caption: "Recent work by Tshepang Electrical."
      },
      {
        image:   "images/work-5.jpg",
        art:     "lockCylinderPick",
        fig:     "05 — Their work",
        title:   "From their own site",
        caption: "Recent work by Tshepang Electrical."
      },
    ],

    // ─── PHOTO BAND ────────────────────────────────────────
    band: {
      image: "images/band.jpg",
      alt:   "Tshepang Electrical at work in Johannesburg",
      text:  "Goals and Objectives"
    },

    // ─── AREAS BLURB ───────────────────────────────────────
    areasTitle: "Based in Johannesburg. Serving the wider area.",
    areasLead:  "We cover Roodepoort and surrounds.",  // areas as named on their own site
    areasNote:  "Not sure if your area is covered? Send us a message and we'll confirm.",

    // ─── WHY US (built from real, public facts) ────────────
    whyTitle: "Why people call us for electrical work.",
    why: [
      {
        title: "Local to Johannesburg",
        desc:  "Working across Roodepoort and the surrounding areas."
      },
      {
        title: "4.4★ on Google",
        desc:  "Rated 4.4 stars across 47 Google reviews — real customers, public record."
      },
      {
        title: "One team, full scope",
        desc:  "From premier provider of electrical infrastructure se to eca: electrical contracting association — one call covers it."
      },
    ],

    // ─── REVIEWS (only what their own site carries) ────────
    reviewsTitle: "Rated 4.4★ from 47 Google reviews.",
    reviews: [
    ],

    // ─── FAQ (derived from their scraped services) ─────────
    faqTitle: "Common questions.",
    faqLead:  "What most people ask before booking.",
    faq: [
      {
        q: "Do you handle premier provider of electrical infrastructure se?",
        a: "Yes — premier provider of electrical infrastructure se is one of our core services. Get in touch and we'll advise on your job."
      },
      {
        q: "Do you handle (we bring power to the people)?",
        a: "Yes — (we bring power to the people) is one of our core services. Get in touch and we'll advise on your job."
      },
      {
        q: "Do you handle eca: electrical contracting association?",
        a: "Yes — eca: electrical contracting association is one of our core services. Get in touch and we'll advise on your job."
      },
      {
        q: "Which areas do you cover?",
        a: "We work across Roodepoort and the surrounding areas."
      },
      {
        q: "How do I get a quote?",
        a: "Call us on +27117686017 or send a WhatsApp message with the details and we'll come back to you with a quote."
      },
    ],

    // ─── CONTACT ───────────────────────────────────────────
    contactTitle: "Tell us what needs to be done.",
    contactLead:  "Describe what is happening and we will advise on the work and cost.",
    contactPlaceholder: "e.g. breaker tripping, need extra sockets, geyser not heating"
  }
};
