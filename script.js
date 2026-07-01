const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const EMAIL = "muhammedelhady2@gmail.com";
const WHATSAPP = "201095563650";
const DEFAULT_PAGE = "about";

const state = {
  activePage: DEFAULT_PAGE,
  revealObserver: null,
};

const safeRun = (label, fn) => {
  try {
    fn();
  } catch (error) {
    console.error(`[portfolio] ${label} failed`, error);
  }
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const escapeHtml = (text) => {
  const value = String(text ?? "");
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  return value.replace(/[&<>"']/g, (match) => map[match]);
};

const assetPath = (fileName) => encodeURI(fileName).replace(/#/g, "%23");

const campaignsProjects = [
  {
    id: "marketix-smart-marketing",
    title: "MaRketix Campaign - Smart Marketing, Real Growth",
    subtitle: "A creative agency campaign built to present services through bold, engaging social content.",
    cardDetails: ["Agency campaign", "4 visuals", "Social media"],
    image: "MaRketix Campaign/1.jpg",
    gallery: [
      "MaRketix Campaign/1.jpg",
      "MaRketix Campaign/2.png",
      "MaRketix Campaign/3.png",
      "MaRketix Campaign/4.png",
    ],
    alt: "MaRketix campaign cover artwork",
    tag: "Campaign",
    description:
      "A creative social media campaign designed to communicate the agency core services: content creation, advertising, and business growth. The visuals combine bold typography, energetic gradients, and playful elements to create engaging and scroll-stopping content.",
    features: [
      "Built to communicate content creation, advertising, and business growth clearly",
      "Bold typography and energetic gradients that stop the scroll quickly",
      "Playful visual elements that keep each post dynamic and engaging",
      "Clear messaging structure across every design in the campaign",
      "Strong brand consistency maintained throughout the full visual set",
    ],
  },
  {
    id: "educational-learning-campaign",
    title: "Educational Campaign - Engaging Learning Experience",
    subtitle: "A social campaign for a physics instructor that makes learning feel clearer and more engaging.",
    cardDetails: ["Education ads", "7 visuals", "Student focus"],
    image: "Social Media Campaign/1.jpg",
    gallery: [
      "Social Media Campaign/1.jpg",
      "Social Media Campaign/2.jpg",
      "Social Media Campaign/3.jpg",
      "Social Media Campaign/4.jpg",
      "Social Media Campaign/5.jpg",
      "Social Media Campaign/6.jpg",
      "Social Media Campaign/7.jpg",
    ],
    alt: "Educational campaign cover artwork for a physics instructor",
    tag: "Education",
    description:
      "A series of social media advertisements designed for a physics instructor to attract students and simplify complex concepts visually. The designs blend educational content with creative visuals and dynamic compositions to make learning more engaging and approachable.",
    features: [
      "Designed to attract students while simplifying physics concepts visually",
      "Blends educational content with creative compositions and clear messaging",
      "Dynamic layouts that make learning feel more engaging and approachable",
      "Visual hierarchy keeps information readable and easy to understand",
      "Built to raise student interest without sacrificing clarity",
    ],
  },
  {
    id: "the-hunchback-poster",
    title: "The Hunchback - A Story of Pain, Power & Destiny",
    subtitle: "A dramatic theatrical poster direction filled with symbolism, tension, and mystery.",
    cardDetails: ["Poster series", "4 visuals", "Theatrical mood"],
    image: "\u0627\u062d\u062f\u0628/1.jpg",
    gallery: [
      "\u0627\u062d\u062f\u0628/1.jpg",
      "\u0627\u062d\u062f\u0628/2.jpg",
      "\u0627\u062d\u062f\u0628/3.jpg",
      "\u0627\u062d\u062f\u0628/4.jpg",
    ],
    alt: "The Hunchback dramatic poster cover artwork",
    tag: "Poster",
    description:
      "A dramatic poster design inspired by theatrical storytelling, capturing the emotional depth of The Hunchback narrative. The composition blends dark, atmospheric elements with symbolic visuals such as the crown, fire, and ancient architecture to represent conflict, power, and inner struggle.",
    features: [
      "Theatrical storytelling translated into a dramatic poster composition",
      "Crown, fire, and ancient architecture used as symbolic conflict cues",
      "Dark atmosphere with lighting and contrast that deepen the mystery",
      "Expressive typography aligned with the poetic theatrical tone",
      "Designed to evoke curiosity and emotional immersion in the story",
    ],
  },
  {
    id: "saeed-mesh-saeed-awareness",
    title: "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f",
    subtitle: "A strong awareness poster about silent suffering and the struggles people hide beneath the surface.",
    cardDetails: ["Awareness poster", "9 visuals", "Emotional message"],
    image: "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/1.jpg",
    gallery: [
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/1.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/2.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/3.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/4.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/5.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/6.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/7.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/8.jpg",
      "\u0633\u0639\u064a\u062f \u0645\u0634 \u0633\u0639\u064a\u062f/9.jpg",
    ],
    alt: "Saeed Mesh Saeed awareness poster cover artwork",
    tag: "Awareness",
    description:
      "A powerful awareness poster highlighting the hidden struggles behind what we often ignore. The visual captures a drowning hand beneath the surface, symbolizing silent suffering and the unseen battles people face every day.",
    features: [
      "Drowning hand visual used to represent silent suffering beneath the surface",
      "Contrast between the calm sky and deep water creates strong emotional tension",
      "Bold and direct typography delivers the message instantly",
      "Built to spotlight unseen daily struggles that people often ignore",
      "Strong awareness direction designed to stay memorable and affecting",
    ],
  },
  {
    id: "fajr-al-islam-ramadan-campaign",
    title: "Fajr Al Islam - A Spiritual Ramadan Journey",
    subtitle: "A peaceful Ramadan campaign built around reflection, faith, and emotional storytelling.",
    cardDetails: ["Ramadan campaign", "5 visuals", "Spiritual mood"],
    image: "\u0631\u0645\u0636\u0627\u0646/1.jpg",
    gallery: [
      "\u0631\u0645\u0636\u0627\u0646/1.jpg",
      "\u0631\u0645\u0636\u0627\u0646/2.jpg",
      "\u0631\u0645\u0636\u0627\u0646/3.jpg",
      "\u0631\u0645\u0636\u0627\u0646/4.jpg",
      "\u0631\u0645\u0636\u0627\u0646/5.jpg",
    ],
    alt: "Fajr Al Islam Ramadan campaign cover artwork",
    tag: "Ramadan",
    description:
      "A Ramadan-themed social media campaign designed to inspire reflection, faith, and spiritual connection during the holy month. The visuals combine calm night atmospheres, moonlight, and symbolic Islamic elements to create a peaceful and immersive experience.",
    features: [
      "Designed to inspire reflection, faith, and spiritual connection during Ramadan",
      "Calm night atmosphere, moonlight, and Islamic elements create peaceful immersion",
      "Simple compositions carry meaningful messages with emotional clarity",
      "Storytelling approach turns each post into a reflective visual moment",
      "Encourages the audience to reconnect with inner peace and values",
    ],
  },
  {
    id: "recyclable-identity-rebuilt",
    title: "Recyclable - Identity Can Be Rebuilt",
    subtitle: "A conceptual poster series about transformation, fragmented identity, and reinvention.",
    cardDetails: ["Concept series", "6 visuals", "Dystopian tone"],
    image: "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/1.jpg",
    gallery: [
      "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/1.jpg",
      "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/2.jpg",
      "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/3.jpg",
      "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/4.jpg",
      "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/5.jpg",
      "\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062f\u0648\u064a\u0631/6.jpg",
    ],
    alt: "Recyclable identity concept cover artwork",
    tag: "Concept",
    description:
      "A conceptual poster series exploring identity, transformation, and the idea of being recycled into different versions of oneself. Each character represents a fragmented identity shaped by environment, society, and inner conflict.",
    features: [
      "Explores identity, transformation, and reinvention through conceptual poster storytelling",
      "Fragmented characters reflect selves shaped by society, environment, and conflict",
      "Repeated backgrounds and consistent lighting build a unified visual system",
      "Character variations express diversity within one connected narrative",
      "Cinematic composition and dystopian symbolism reinforce the core concept",
    ],
  },
];

const socialEditorialProjects = [
  {
    id: "marketix-brand-identity",
    title: "MaRketix - Building a Bold Marketing Identity",
    subtitle: "A modern and dynamic brand identity designed for a marketing and advertising agency.",
    cardDetails: ["Brand identity", "Logo system", "12 visuals"],
    image: "marketixx/1.jpeg",
    gallery: [
      "marketixx/1.jpeg",
      "marketixx/2.jpeg",
      "marketixx/3.jpeg",
      "marketixx/4.jpeg",
      "marketixx/5.jpg",
      "marketixx/6.jpg",
      "marketixx/7.jpg",
      "marketixx/8.jpg",
      "marketixx/9.jpeg",
      "marketixx/10.jpeg",
      "marketixx/11.jpg",
      "marketixx/12.jpeg",
    ],
    alt: "Marketix brand identity cover artwork",
    tag: "Branding",
    description:
      "A modern and dynamic brand identity designed for a marketing and advertising agency. The logo is built around a geometric X symbol representing growth, connection, and digital transformation.",
    features: [
      "Geometric X symbol built to express growth, connection, and digital transformation",
      "Deep blue and vibrant yellow palette balancing trust, energy, and innovation",
      "Stretch Pro and Ara Hamah 1982 typography pairing for bold contrast and clarity",
      "Flexible identity system that works across digital and print applications",
      "Built to give the agency a memorable and confident visual presence",
    ],
  },
  {
    id: "savee-cafe-menu",
    title: "savee Cafe & Bakery - Elegant Menu Design",
    subtitle: "A refined menu system for a cafe and bakery with premium tone and strong readability.",
    cardDetails: ["Menu design", "Premium styling", "6 pages"],
    image: "\u0645\u0646\u064a\u0648/1.png",
    gallery: [
      "\u0645\u0646\u064a\u0648/1.png",
      "\u0645\u0646\u064a\u0648/2.png",
      "\u0645\u0646\u064a\u0648/3.png",
      "\u0645\u0646\u064a\u0648/4.png",
      "\u0645\u0646\u064a\u0648/5.png",
      "\u0645\u0646\u064a\u0648/6.png",
    ],
    alt: "savee Cafe and Bakery menu cover design",
    tag: "Menu",
    description:
      "A refined and elegant menu design for a cafe and bakery, focusing on clarity, hierarchy, and premium aesthetics. The design uses a deep burgundy background paired with soft gold typography to create a warm and luxurious feel.",
    features: [
      "Clear section hierarchy that makes scanning the menu easy and fast",
      "Deep burgundy background with soft gold typography for a warm premium look",
      "Careful spacing and alignment that improve readability without losing elegance",
      "Balanced editorial layout that feels polished in both print and digital presentation",
      "Designed to reflect the cafe and bakery identity with a refined visual tone",
    ],
  },
  {
    id: "chick-in-brand-identity",
    title: "Chick-In - Bold Fast Food Brand Identity",
    subtitle: "A complete branding and menu direction for a Nashville chicken restaurant.",
    cardDetails: ["Restaurant branding", "Menu system", "3 visuals"],
    image: "\u0634\u064a\u0643 \u0627\u0646/1.jpg",
    gallery: [
      "\u0634\u064a\u0643 \u0627\u0646/1.jpg",
      "\u0634\u064a\u0643 \u0627\u0646/2.jpg",
      "\u0634\u064a\u0643 \u0627\u0646/3.jpg",
    ],
    alt: "Chick-In fast food brand identity cover artwork",
    tag: "Fast Food",
    description:
      "A complete branding and menu design for a Nashville chicken restaurant, built around a bold and energetic visual identity. The concept focuses on creating a memorable fast-food experience through vibrant orange tones, playful typography, and appetizing food visuals.",
    features: [
      "Distinctive chicken character logo that strengthens personality and recognition",
      "Vibrant orange palette and playful typography for a high-energy fast-food feel",
      "Structured menu layouts that highlight meals, combos, and pricing clearly",
      "Dynamic compositions built to feel fun, modern, and highly memorable",
      "Visual hierarchy tuned for a younger audience without sacrificing clarity",
    ],
  },
  {
    id: "sports-posters-series",
    title: "Sports Posters - Moments of Intensity in Motion",
    subtitle: "A series of dynamic sports posters built around celebration, movement, and impact.",
    cardDetails: ["Sports posters", "3 visuals", "Action storytelling"],
    image: "Sports Posters/1.jpg",
    gallery: [
      "Sports Posters/1.jpg",
      "Sports Posters/2.jpg",
      "Sports Posters/3.jpg",
    ],
    alt: "Sports posters series cover artwork",
    tag: "Sports",
    description:
      "A series of dynamic sports posters designed to capture the intensity, passion, and energy of the game. Each composition focuses on powerful moments of celebration, movement, and impact using bold typography, strong lighting, and dramatic angles to turn a single moment into a powerful visual story.",
    features: [
      "Dynamic compositions built to capture the intensity, passion, and energy of the game",
      "Powerful moments of celebration, movement, and impact turned into poster-led storytelling",
      "Strong lighting and dramatic angles used to push the action forward visually",
      "Bold typography integrated with the scene to heighten excitement and presence",
      "Designed to create an emotional connection with fans through memorable sports moments",
    ],
  },
  {
    id: "travel-light-product-advertisement",
    title: "Travel Light - Designed for Every Journey",
    subtitle: "A lifestyle product advertisement showcasing travel bags inside a realistic airport scene.",
    cardDetails: ["Product advertisement", "Airport lifestyle", "1 visual"],
    image: "WhatsApp Image 2026-04-14 at 4.47.39 PM.jpeg",
    gallery: ["WhatsApp Image 2026-04-14 at 4.47.39 PM.jpeg"],
    alt: "Travel bag product advertisement in an airport environment",
    tag: "Product Ad",
    description:
      "A product advertisement showcasing a collection of travel bags in a realistic airport environment. The concept focuses on functionality, durability, and style through a clean composition, while different color variations emphasize choice and versatility and the lighting enhances both realism and product appeal.",
    features: [
      "Realistic airport environment that places the bags in a clear travel lifestyle context",
      "Clean and balanced composition built to highlight functionality, durability, and style",
      "Multiple color variations used to communicate choice and versatility instantly",
      "Lighting tuned to enhance realism while keeping the products visually appealing",
      "Lifestyle direction that helps the audience imagine the product in their own journey",
    ],
  },
  {
    id: "beauty-product-editorial",
    title: "Beauty Product - Luxury Fragrance Editorial",
    subtitle: "A refined editorial composition created to present a high-end fragrance with elegance and clarity.",
    cardDetails: ["Product editorial", "Luxury fragrance", "1 visual"],
    image: "WhatsApp Image 2026-04-14 at 4.48.57 PM.jpeg",
    gallery: ["WhatsApp Image 2026-04-14 at 4.48.57 PM.jpeg"],
    alt: "Luxury fragrance beauty product editorial design",
    tag: "Beauty",
    description:
      "A high-end product editorial design created to showcase a luxury fragrance with a refined and sophisticated visual identity. The composition focuses on elegance and minimalism, using clean layouts, soft lighting, and premium color tones to highlight the product quality and exclusivity.",
    features: [
      "Elegant and minimal composition built to keep the fragrance as the main focal point",
      "Soft lighting and premium color tones used to reinforce quality and exclusivity",
      "Clean editorial layout that feels polished, modern, and easy to read",
      "Balanced typography and product placement that create strong visual hierarchy",
      "Luxury visual identity designed to communicate sophistication at first glance",
    ],
  },
  {
    id: "lost-at-sea-awareness-poster",
    title: "Lost at Sea - A Journey That Never Ends",
    subtitle: "A powerful awareness poster about illegal migration, desperation, and the cost behind false hope.",
    cardDetails: ["Awareness poster", "Illegal migration", "1 visual"],
    image: "WhatsApp Image 2026-04-14 at 4.49.39 PM.jpeg",
    gallery: ["WhatsApp Image 2026-04-14 at 4.49.39 PM.jpeg"],
    alt: "Awareness poster showing a sinking hand beneath the water",
    tag: "Awareness",
    description:
      "A powerful awareness poster addressing the dangers of illegal migration and the tragic reality behind it. The visual portrays a hand sinking beneath the water, symbolizing desperation, lost hope, and the unseen stories of those who risk everything for a better future.",
    features: [
      "Sinking hand visual used as a direct symbol of desperation and lost hope",
      "Addresses the dangers of illegal migration through a clear and emotionally charged concept",
      "Contrast between the calm surface and the depth below reveals the illusion of safety",
      "Strong visual storytelling built to create immediate emotional impact on the viewer",
      "Awareness-driven composition that gives weight to the unseen stories behind the crisis",
    ],
  },
  {
    id: "21-beyond-reality-concept",
    title: "21 - A Journey Beyond Reality",
    subtitle: "A surreal concept poster that imagines the number 21 as a gateway into another world.",
    cardDetails: ["Concept poster", "Surreal mood", "1 visual"],
    image: "WhatsApp Image 2026-04-14 at 4.50.19 PM.jpeg",
    gallery: ["WhatsApp Image 2026-04-14 at 4.50.19 PM.jpeg"],
    alt: "Surreal concept poster featuring the number 21 as a symbolic gateway",
    tag: "Concept",
    description:
      "A surreal concept poster exploring the idea of stepping into another world beyond reality. The composition blends dream-like elements such as the moon, clouds, and floating structures, while the number 21 acts as a symbolic gateway representing a transition, a milestone, or a moment of change.",
    features: [
      "Dream-like composition blending the moon, clouds, and stone structures into one surreal world",
      "The number 21 positioned as a symbolic gateway for transition, change, and new beginnings",
      "Atmospheric lighting and spatial depth used to build mystery and imagination",
      "Concept-driven storytelling designed to invite personal interpretation from the viewer",
      "Balanced surreal direction that feels both cinematic and thought-provoking",
    ],
  },
];

const portfolioCatalog = [
  {
    id: "ramadan-mix-offer",
    title: "Ramadan Mix Offer",
    subtitle: "A sales-first hero layout built to spotlight a premium Ramadan mix clearly and fast.",
    cardDetails: ["Offer campaign", "Premium product mix", "Feed + ad post"],
    image: "WhatsApp Image 2026-04-13 at 10.27.01 PM.jpeg",
    alt: "Ramadan mix offer poster with assorted dates and nuts",
    tag: "Campaign",
    description:
      "This piece is built around a premium product display with strong seasonal lighting, a clear headline, and a direct price cue so the offer becomes the first thing the viewer understands.",
    features: [
      "Bold hero headline with instant offer focus",
      "Warm Ramadan alley atmosphere with lantern lighting",
      "Product staging that showcases variety clearly",
      "Premium glow treatment to raise perceived value",
      "Suitable for boosted posts and seasonal promotions",
    ],
  },
  {
    id: "ramadan-one-place",
    title: "Ramadan In One Place",
    subtitle: "A brand-awareness visual focused on convenience, reach, and a strong Ramadan mood.",
    cardDetails: ["Awareness campaign", "All-in-one message", "Feed + story cut"],
    image: "WhatsApp Image 2026-04-13 at 10.27.28 PM (2).jpeg",
    alt: "Ramadan one place campaign with lantern and social profile screen",
    tag: "Campaign",
    description:
      "A campaign concept that mixes a strong Ramadan atmosphere with a social-profile mockup to communicate that the brand gathers all Ramadan needs in one destination.",
    features: [
      "Message-first layout with strong campaign typography",
      "Brand presence reinforced through social profile framing",
      "Cinematic background for emotional pull",
      "Clear marketing use for awareness and reach",
      "Designed to work well in feed posts and story cuts",
    ],
  },
  {
    id: "date-selection-story",
    title: "Date Selection Story",
    subtitle: "An editorial-style social visual that makes the dates feel premium, warm, and shareable.",
    cardDetails: ["Editorial post", "Premium dates focus", "Lifestyle content"],
    image: "WhatsApp Image 2026-04-13 at 10.27.21 PM.jpeg",
    alt: "Date selection editorial social design with Ramadan decorations",
    tag: "Editorial",
    description:
      "This composition uses tabletop styling, suspended decorations, and soft seasonal light to make the dates feel premium, welcoming, and highly shareable across social channels.",
    features: [
      "Editorial tabletop composition with clean focal hierarchy",
      "Decorative Ramadan accents that frame the products",
      "Soft highlight treatment for a premium handmade feel",
      "Balanced empty space for readable copy placement",
      "Ideal for feed publishing and product spotlight content",
    ],
  },
  {
    id: "ramadan-refresh",
    title: "Ramadan Refresh",
    subtitle: "A clean product spotlight with a central hero setup and a softer seasonal presentation.",
    cardDetails: ["Product spotlight", "Fresh seasonal feel", "Menu + offer visual"],
    image: "WhatsApp Image 2026-04-13 at 10.27.28 PM (3).jpeg",
    alt: "Ramadan refresh design featuring milk bottle and coconut",
    tag: "Social",
    description:
      "A clean product-led visual centered on refreshment, simplicity, and seasonal mood, using a strong central pedestal and soft typographic arc to keep the composition elegant.",
    features: [
      "Clear single-product focus with centered hero composition",
      "Soft Ramadan arch framing for editorial presentation",
      "Readable top typography with strong brand mood",
      "Fresh product cue that supports lifestyle messaging",
      "Useful for menu items, offers, or seasonal announcements",
    ],
  },
  {
    id: "signature-blend",
    title: "Signature Blend",
    subtitle: "A packaging-led piece that blends food styling, product context, and bold Arabic type.",
    cardDetails: ["Packaging campaign", "Arabic typography", "Static ad + menu"],
    image: "WhatsApp Image 2026-04-13 at 10.27.28 PM.jpeg",
    alt: "Stuffed vegetables spice blend poster with packaging bottle",
    tag: "Packaging",
    description:
      "This design leans on packaging presence and an appetizing food setup to sell the idea of a signature spice blend, with the typography acting as a direct part of the identity.",
    features: [
      "Product package treated as a core brand asset",
      "Food styling that explains product use immediately",
      "Arabic headline integrated into the composition",
      "Earthy palette aligned with spices and warmth",
      "Strong fit for static ads, catalog covers, and menus",
    ],
  },
  {
    id: "nostalgia-window",
    title: "Nostalgia Window",
    subtitle: "A nostalgic Ramadan poster that uses atmosphere and type to hold attention emotionally.",
    cardDetails: ["Mood poster", "Storytelling direction", "Seasonal cover visual"],
    image: "WhatsApp Image 2026-04-13 at 10.27.28 PM (1).jpeg",
    alt: "Ramadan nostalgia poster with window scene dates and mug",
    tag: "Identity",
    description:
      "A mood-driven Ramadan poster that turns a quiet window scene into a nostalgic brand moment, using large type and controlled negative space to keep the message emotional and elegant.",
    features: [
      "Strong storytelling through atmosphere and framing",
      "Typography used as the main emotional hook",
      "Quiet product placement that supports the concept",
      "Ideal for campaign storytelling and cover visuals",
      "Balances nostalgia, readability, and brand presence",
    ],
  },
];

const portfolioSections = [
  {
    id: "campaigns",
    title: "Campaigns Series",
    blurb:
      "Six campaign and poster case studies. Open any cover to flip through the full project gallery with the same preview, rating, and comments flow.",
    items: campaignsProjects,
  },
  {
    id: "social-editorial",
    title: "Social + Editorial",
    blurb:
      "Five focused case studies mixing sports visuals, product ads, editorial storytelling, and conceptual poster work. Open any cover to scroll through the full project gallery, then leave a rating and comment as usual.",
    items: socialEditorialProjects.slice(3),
  },
  {
    id: "identity-type",
    title: "Identity + Type",
    blurb:
      "Three focused identity and menu case studies with the same gallery, rating, and comments experience.",
    items: [
      socialEditorialProjects[0],
      socialEditorialProjects[1],
      socialEditorialProjects[2],
    ],
  },
];

const portfolioItems = new Map(
  portfolioSections.flatMap((section) =>
    section.items.map((item) => [
      item.id,
      {
        ...item,
        sectionId: section.id,
        sectionTitle: section.title,
      },
    ])
  )
);

const setYear = () => {
  const year = $("#year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
};

const hidePreloader = () => {
  const preloader = $("#preloader");
  if (preloader) {
    preloader.classList.add("is-hidden");
  }
};

const closeMenu = () => {
  const toggle = $("#menuToggle");
  const nav = $("#siteNav");

  nav?.classList.remove("is-open");
  toggle?.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

const getPagePanels = () => $$(".page-panel[data-page]");

const getPageLinks = () => $$("[data-page-link]");

const refreshReveals = (panel = null) => {
  const activePanel = panel || $(`.page-panel[data-page="${state.activePage}"]`);
  if (!activePanel) {
    return;
  }

  const revealItems = $$(".reveal", activePanel);
  revealItems.forEach((item) => item.classList.add("is-visible"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  revealItems.forEach((item) => {
    if (!item.classList.contains("is-visible")) {
      state.revealObserver?.observe(item);
    }
  });
};

const setActivePage = (pageId, { pushHash = true, scroll = true } = {}) => {
  const targetPanel = $(`.page-panel[data-page="${pageId}"]`);
  const nextPageId = targetPanel?.dataset.page || DEFAULT_PAGE;

  getPagePanels().forEach((panel) => {
    const isActive = panel.dataset.page === nextPageId;
    panel.classList.toggle("is-active", isActive);
    panel.setAttribute("aria-hidden", String(!isActive));
  });

  getPageLinks().forEach((link) => {
    const isActive = link.dataset.pageLink === nextPageId;
    link.classList.toggle("is-active", isActive);
    link.setAttribute("aria-current", isActive ? "page" : "false");
  });

  state.activePage = nextPageId;
  closeMenu();
  refreshReveals(targetPanel);

  if (pushHash && window.location.hash !== `#${nextPageId}`) {
    window.history.pushState(null, "", `#${nextPageId}`);
  }

  if (scroll) {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }
};

const initReveals = () => {
  const revealItems = $$(".reveal");
  if (!revealItems.length) {
    return;
  }

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  state.revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  refreshReveals();
};

const initNavigation = () => {
  const toggle = $("#menuToggle");
  const nav = $("#siteNav");

  toggle?.addEventListener("click", () => {
    const nextState = !nav?.classList.contains("is-open");
    nav?.classList.toggle("is-open", nextState);
    toggle.classList.toggle("is-open", nextState);
    toggle.setAttribute("aria-expanded", String(nextState));
    document.body.classList.toggle("menu-open", nextState);
  });

  getPageLinks().forEach((link) => {
    link.addEventListener("click", (event) => {
      const pageId = link.dataset.pageLink;
      if (!pageId) {
        return;
      }

      event.preventDefault();
      setActivePage(pageId);
    });
  });

  window.addEventListener("hashchange", () => {
    const pageId = window.location.hash.replace("#", "").trim() || DEFAULT_PAGE;
    setActivePage(pageId, { pushHash: false, scroll: false });
  });

  const initialPage = window.location.hash.replace("#", "").trim() || DEFAULT_PAGE;
  setActivePage(initialPage, { pushHash: false, scroll: false });
};

const renderPortfolioSections = () => {
  const container = $("#portfolioRows");
  if (!container) {
    return;
  }

  container.innerHTML = portfolioSections
    .map(
      (section) => `
        <section
          class="portfolio-row portfolio-row--${section.id} reveal"
          data-carousel-shell
          aria-labelledby="${section.id}Title"
        >
          <div class="carousel-row-header">
            <div class="carousel-row-title">
              <h3 id="${section.id}Title">${escapeHtml(section.title)}</h3>
              <span class="carousel-row-chip">${section.items.length} Works</span>
            </div>
            <div class="carousel-row-actions">
              <span class="carousel-row-hint">Scroll right or use the arrows to reveal all ${section.items.length} works.</span>
              <div class="carousel-nav" aria-label="${escapeHtml(section.title)} navigation">
                <button class="carousel-btn" type="button" data-carousel-prev aria-label="Scroll ${escapeHtml(section.title)} left">&#8592;</button>
                <button class="carousel-btn" type="button" data-carousel-next aria-label="Scroll ${escapeHtml(section.title)} right">&#8594;</button>
              </div>
            </div>
          </div>
          <p class="portfolio-row-copy">${escapeHtml(section.blurb)}</p>
          <div class="gallery-carousel-wrapper">
            <div class="carousel-nav" aria-label="${escapeHtml(section.title)} navigation">
              <button class="carousel-btn" type="button" data-carousel-prev aria-label="Scroll ${escapeHtml(section.title)} left">←</button>
              <button class="carousel-btn" type="button" data-carousel-next aria-label="Scroll ${escapeHtml(section.title)} right">→</button>
            </div>
            <div class="gallery-carousel" data-carousel-track>
              ${section.items
                .map(
                  (item) => `
                    <article
                      class="gallery-card carousel-card tilt-card portfolio-card"
                      data-portfolio-id="${item.id}"
                      tabindex="0"
                      role="button"
                      aria-label="Open ${escapeHtml(item.title)} details, rating, and comments"
                    >
                      <div class="portfolio-card-media">
                        <img src="${assetPath(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" draggable="false">
                        <span class="portfolio-card-tag">${escapeHtml(item.tag)}</span>
                      </div>
                      <div class="portfolio-card-body">
                        <h4>${escapeHtml(item.title)}</h4>
                        <p class="portfolio-card-subtitle">${escapeHtml(item.subtitle)}</p>
                        <ul class="portfolio-card-details" aria-label="${escapeHtml(item.title)} quick details">
                          ${(item.cardDetails || [])
                            .map((detail) => `<li>${escapeHtml(detail)}</li>`)
                            .join("")}
                        </ul>
                        <span class="portfolio-card-action">Open rating &amp; comment</span>
                      </div>
                    </article>
                  `
                )
                .join("")}
            </div>
            <div class="carousel-indicator-track">
              <span class="carousel-indicator" data-carousel-indicator></span>
            </div>
          </div>
        </section>
      `
    )
    .join("");
};

const initTiltCards = () => {
  if (prefersReducedMotion || !hasFinePointer) {
    return;
  }

  $$(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(1100px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
};

const initCursor = () => {
  const dot = $("#cursorDot");
  const ring = $("#cursorRing");

  if (!dot || !ring) {
    return;
  }

  if (prefersReducedMotion || !hasFinePointer) {
    dot.remove();
    ring.remove();
    return;
  }

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let ringX = x;
  let ringY = y;

  const showCursor = () => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  };

  const hideCursor = () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
    ring.classList.remove("is-hovering");
  };

  document.addEventListener("mousemove", (event) => {
    x = event.clientX;
    y = event.clientY;
    dot.style.left = `${x - 4}px`;
    dot.style.top = `${y - 4}px`;
    showCursor();
  });

  document.addEventListener("mouseover", (event) => {
    const interactiveTarget = event.target.closest(
      "a, button, input, textarea, .portfolio-card, .button"
    );
    ring.classList.toggle("is-hovering", Boolean(interactiveTarget));
  });

  document.addEventListener("mouseleave", hideCursor);
  window.addEventListener("blur", hideCursor);

  const animate = () => {
    ringX += (x - ringX) * 0.18;
    ringY += (y - ringY) * 0.18;
    ring.style.left = `${ringX - 17}px`;
    ring.style.top = `${ringY - 17}px`;
    window.requestAnimationFrame(animate);
  };

  window.requestAnimationFrame(animate);
};

const initFloatLayers = () => {
  const layers = $$(".float-layer");
  if (!layers.length || prefersReducedMotion || !hasFinePointer) {
    return;
  }

  const pointer = { x: 0, y: 0 };

  document.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX / window.innerWidth - 0.5;
    pointer.y = event.clientY / window.innerHeight - 0.5;
  });

  const animate = () => {
    layers.forEach((layer) => {
      const depth = Number.parseFloat(layer.dataset.depth || "10");
      layer.style.transform = `translate3d(${pointer.x * depth}px, ${pointer.y * depth}px, 0)`;
    });

    window.requestAnimationFrame(animate);
  };

  window.requestAnimationFrame(animate);
};

const buildContactMessage = () => {
  const name = $("#contactName")?.value.trim() || "";
  const email = $("#contactEmail")?.value.trim() || "";
  const project = $("#contactProject")?.value.trim() || "";
  const message = $("#contactMessage")?.value.trim() || "";

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Project Type: ${project}`,
    "",
    message,
  ].join("\n");

  return {
    name,
    email,
    project,
    message,
    lines,
  };
};

const setFormStatus = (message, type = "") => {
  const status = $("#formStatus");
  if (!status) {
    return;
  }

  status.textContent = message;
  status.className = "form-status";

  if (type) {
    status.classList.add(type);
  }
};

const initContactForm = () => {
  const form = $("#contactForm");
  const whatsappButton = $('[data-send="whatsapp"]');

  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      setFormStatus("Please complete all fields before sending.", "error");
      return;
    }

    const payload = buildContactMessage();
    const subject = encodeURIComponent(
      `${payload.project || "Portfolio Inquiry"} | Muhammed Elhady Salah`
    );
    const body = encodeURIComponent(payload.lines);

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setFormStatus("Your email draft is ready.", "success");
  });

  whatsappButton?.addEventListener("click", () => {
    if (!form.reportValidity()) {
      setFormStatus("Please complete all fields before opening WhatsApp.", "error");
      return;
    }

    const payload = buildContactMessage();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(payload.lines)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setFormStatus("WhatsApp opened with your message.", "success");
  });
};

const initSkillBars = () => {
  $$(".skill-card[data-percentage]").forEach((card) => {
    const rawPercentage = Number.parseInt(card.dataset.percentage || "0", 10);
    const percentage = clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100);
    const fill = $(".meter-fill", card);
    const indicator = $(".meter-track i", card);
    const label = $(".meter-percent", card);

    if (fill) {
      fill.style.width = `${percentage}%`;
    }

    if (indicator) {
      indicator.style.left = `${percentage}%`;
    }

    if (label) {
      label.textContent = `${percentage}%`;
      label.style.left = `${percentage}%`;
    }
  });
};

const initGalleryCarousels = () => {
  $$("[data-carousel-track]").forEach((track) => {
    const section = track.closest("[data-carousel-shell]") || track.closest(".portfolio-row");
    const wrapper = track.closest(".gallery-carousel-wrapper");
    const prevButton = $("[data-carousel-prev]", section);
    const nextButton = $("[data-carousel-next]", section);
    const indicator = $("[data-carousel-indicator]", wrapper);

    track.tabIndex = 0;

    const dragState = {
      pointerId: null,
      pointerType: "",
      isPointerDown: false,
      isDragging: false,
      startX: 0,
      startY: 0,
      startScrollLeft: 0,
    };

    const getMaxScroll = () => Math.max(track.scrollWidth - track.clientWidth, 0);

    const updateUI = () => {
      const scrollLimit = getMaxScroll();
      const hasOverflow = scrollLimit > 6;

      if (!hasOverflow && Math.abs(track.scrollLeft) > 1) {
        track.scrollLeft = 0;
      }

      const left = clamp(track.scrollLeft, 0, scrollLimit);

      section?.classList.toggle("is-static-row", !hasOverflow);
      wrapper?.classList.toggle("is-static", !hasOverflow);
      wrapper?.classList.toggle("has-overflow", hasOverflow);
      wrapper?.classList.toggle("is-at-start", left <= 6);
      wrapper?.classList.toggle("is-at-end", left >= scrollLimit - 6);
      prevButton?.toggleAttribute("disabled", !hasOverflow || left <= 6);
      nextButton?.toggleAttribute("disabled", !hasOverflow || left >= scrollLimit - 6);
      track.tabIndex = hasOverflow ? 0 : -1;

      if (!indicator) {
        return;
      }

      const visibleRatio = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
      const widthPercent = clamp(visibleRatio * 100, 12, 100);
      const leftPercent = scrollLimit ? (left / scrollLimit) * (100 - widthPercent) : 0;

      indicator.style.width = `${widthPercent}%`;
      indicator.style.left = `${leftPercent}%`;
    };

    const step = () => {
      const firstCard = $(".carousel-card", track);
      const styles = window.getComputedStyle(track);
      const gap = Number.parseFloat(styles.gap || "24") || 24;
      const cardWidth = firstCard?.offsetWidth || firstCard?.getBoundingClientRect().width || 320;
      const visualStep = Math.round(track.clientWidth * 0.62);

      return Math.max(cardWidth + gap, visualStep, 280);
    };

    const moveTrack = (direction) => {
      if (getMaxScroll() <= 0) {
        return;
      }

      const nextLeft = clamp(track.scrollLeft + step() * direction, 0, getMaxScroll());

      track.scrollTo({
        left: nextLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      window.requestAnimationFrame(updateUI);
    };

    const stopDrag = () => {
      if (!dragState.isPointerDown && !dragState.isDragging) {
        return;
      }

      if (
        dragState.pointerId !== null &&
        typeof track.hasPointerCapture === "function" &&
        track.hasPointerCapture(dragState.pointerId)
      ) {
        track.releasePointerCapture(dragState.pointerId);
      }

      const didDrag = dragState.isDragging;

      dragState.pointerId = null;
      dragState.pointerType = "";
      dragState.isPointerDown = false;
      dragState.isDragging = false;

      track.classList.remove("is-pointer-down", "is-dragging");
      track.style.scrollSnapType = "";
      document.body.style.userSelect = "";

      if (didDrag) {
        track.dataset.preventClick = "true";
        window.setTimeout(() => {
          delete track.dataset.preventClick;
        }, 140);
      }

      updateUI();
    };

    const startDrag = (event) => {
      dragState.pointerId = event.pointerId;
      dragState.pointerType = event.pointerType || "mouse";
      dragState.isPointerDown = true;
      dragState.isDragging = false;
      dragState.startX = event.clientX;
      dragState.startY = event.clientY;
      dragState.startScrollLeft = track.scrollLeft;

      track.classList.add("is-pointer-down");
    };

    prevButton?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      moveTrack(-1);
    });

    nextButton?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      moveTrack(1);
    });

    track.addEventListener("scroll", updateUI, { passive: true });
    window.addEventListener("resize", updateUI);
    track.addEventListener("dragstart", (event) => event.preventDefault());

    track.addEventListener(
      "click",
      (event) => {
        if (track.dataset.preventClick === "true") {
          event.preventDefault();
          event.stopPropagation();
        }
      },
      true
    );

    track.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      if (getMaxScroll() <= 0) {
        return;
      }

      startDrag(event);
    });

    track.addEventListener("pointermove", (event) => {
      if (!dragState.isPointerDown || event.pointerId !== dragState.pointerId) {
        return;
      }

      const deltaX = event.clientX - dragState.startX;
      const deltaY = event.clientY - dragState.startY;
      const threshold = dragState.pointerType === "touch" ? 12 : 7;

      if (!dragState.isDragging) {
        if (Math.abs(deltaX) < threshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
          return;
        }

        dragState.isDragging = true;
        track.classList.add("is-dragging");
        track.style.scrollSnapType = "none";
        document.body.style.userSelect = "none";

        if (typeof track.setPointerCapture === "function") {
          track.setPointerCapture(event.pointerId);
        }
      }

      event.preventDefault();
      track.scrollLeft = dragState.startScrollLeft - deltaX;
      updateUI();
    });

    track.addEventListener("pointerup", stopDrag);
    track.addEventListener("pointercancel", stopDrag);
    track.addEventListener("lostpointercapture", stopDrag);
    window.addEventListener("blur", stopDrag);

    track.addEventListener(
      "wheel",
      (event) => {
        if (getMaxScroll() <= 0 || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
          return;
        }

        event.preventDefault();
        track.scrollLeft += event.deltaY;
        updateUI();
      },
      { passive: false }
    );

    track.addEventListener("keydown", (event) => {
      if (getMaxScroll() <= 0) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveTrack(-1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveTrack(1);
      }
    });

    if (typeof ResizeObserver === "function") {
      const resizeObserver = new ResizeObserver(() => updateUI());
      resizeObserver.observe(track);
      $$(".carousel-card", track).forEach((card) => resizeObserver.observe(card));
    }

    updateUI();
  });
};

const getCommentsKey = (itemId) => `portfolio_${itemId}_comments`;

const getGalleryItems = (item) => {
  const gallery = Array.isArray(item?.gallery) && item.gallery.length ? item.gallery : [item?.image];

  return gallery
    .filter(Boolean)
    .map((imagePath, index) => ({
      src: imagePath,
      alt:
        index === 0
          ? item.alt
          : `${item.title} image ${String(index + 1).padStart(2, "0")}`,
    }));
};

const getComments = (itemId) => {
  try {
    const stored = window.localStorage.getItem(getCommentsKey(itemId));
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveComments = (itemId, comments) => {
  try {
    window.localStorage.setItem(getCommentsKey(itemId), JSON.stringify(comments));
  } catch {
    // Ignore local storage issues and keep the UI responsive.
  }
};

const loadComments = (itemId) => {
  const commentsList = $("#campaignCommentsList");
  if (!commentsList) {
    return;
  }

  const comments = getComments(itemId);

  if (!comments.length) {
    commentsList.innerHTML =
      '<div class="comments-list empty">No comments yet. Be the first to leave one.</div>';
    return;
  }

  commentsList.innerHTML = comments
    .map((comment) => {
      const rating = clamp(Number.parseInt(comment.rating || "0", 10) || 0, 0, 5);

      return `
        <div class="comment-item">
          <div class="comment-header">
            <span class="comment-name-text">${escapeHtml(comment.name)}</span>
            <div class="comment-rating">${"★".repeat(rating)}</div>
          </div>
          <div class="comment-text-content">${escapeHtml(comment.text)}</div>
        </div>
      `;
    })
    .join("");
};

const addComment = (itemId, comment) => {
  const comments = getComments(itemId);

  comments.unshift({
    name: String(comment.name || "").trim(),
    text: String(comment.text || "").trim(),
    rating: clamp(Number.parseInt(comment.rating || "0", 10) || 0, 1, 5),
    createdAt: new Date().toISOString(),
  });

  saveComments(itemId, comments);
  loadComments(itemId);
};

const updateStarButtons = (rating) => {
  const normalizedRating = clamp(Number.parseInt(rating || "0", 10) || 0, 0, 5);

  $$(".rating-stars .star").forEach((star) => {
    const starRating = Number.parseInt(star.dataset.rating || "0", 10);
    const isActive = starRating <= normalizedRating;
    star.classList.toggle("active", isActive);
    star.setAttribute("aria-pressed", String(isActive));
  });
};

const updateModalGalleryUI = () => {
  const modal = $("#campaignModal");
  const meta = $("#campaignModalImageMeta");
  const prev = $("#campaignModalPrev");
  const next = $("#campaignModalNext");
  const dots = $$(".campaign-modal-gallery-dot");

  if (!modal || !meta || !prev || !next) {
    return;
  }

  const total = clamp(Number.parseInt(modal.dataset.gallerySize || "0", 10) || 0, 0, 999);
  const maxIndex = Math.max(total - 1, 0);
  const currentIndex = clamp(
    Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0,
    0,
    maxIndex
  );

  meta.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(
    Math.max(total, 1)
  ).padStart(2, "0")}`;
  prev.disabled = currentIndex <= 0 || total <= 1;
  next.disabled = currentIndex >= maxIndex || total <= 1;

  dots.forEach((dot) => {
    const dotIndex = Number.parseInt(dot.dataset.galleryIndex || "0", 10) || 0;
    const isActive = dotIndex === currentIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-current", isActive ? "true" : "false");
  });
};

const applyModalGalleryTransform = ({ smooth = true } = {}) => {
  const modal = $("#campaignModal");
  const track = $(".campaign-modal-gallery-track");

  if (!modal || !track) {
    return;
  }

  const currentIndex = clamp(
    Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0,
    0,
    Math.max((Number.parseInt(modal.dataset.gallerySize || "1", 10) || 1) - 1, 0)
  );

  track.style.transitionDuration = smooth && !prefersReducedMotion ? "360ms" : "0ms";
  track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
};

const setModalGalleryIndex = (nextIndex, { smooth = true } = {}) => {
  const modal = $("#campaignModal");
  const gallery = $("#campaignModalGallery");

  if (!modal || !gallery) {
    return;
  }

  const frames = $$(".campaign-modal-gallery-frame", gallery);
  if (!frames.length) {
    modal.dataset.galleryIndex = "0";
    updateModalGalleryUI();
    return;
  }

  const targetIndex = clamp(nextIndex, 0, frames.length - 1);
  modal.dataset.galleryIndex = String(targetIndex);
  updateModalGalleryUI();
  applyModalGalleryTransform({ smooth });
};

const renderModalGallery = (item) => {
  const modal = $("#campaignModal");
  const gallery = $("#campaignModalGallery");
  const dots = $("#campaignModalGalleryDots");

  if (!modal || !gallery || !dots) {
    return;
  }

  const images = getGalleryItems(item);

  gallery.innerHTML = `
    <div class="campaign-modal-gallery-track">
      ${images
        .map(
          (image, index) => `
            <figure class="campaign-modal-gallery-frame" data-gallery-frame="${index}">
              <img
                src="${assetPath(image.src)}"
                alt="${escapeHtml(image.alt)}"
                loading="${index === 0 ? "eager" : "lazy"}"
                draggable="false"
              >
            </figure>
          `
        )
        .join("")}
    </div>
  `;

  dots.innerHTML = images
    .map(
      (_, index) => `
        <button
          class="campaign-modal-gallery-dot"
          type="button"
          data-gallery-index="${index}"
          aria-label="Jump to image ${index + 1}"
        ></button>
      `
    )
    .join("");

  dots.hidden = images.length <= 1;
  modal.dataset.gallerySize = String(images.length);
  modal.dataset.galleryIndex = "0";

  window.requestAnimationFrame(() => {
    setModalGalleryIndex(0, { smooth: false });
  });
};

const initModalGallerySwipe = () => {
  const modal = $("#campaignModal");
  const gallery = $("#campaignModalGallery");

  if (!modal || !gallery) {
    return;
  }

  const swipeState = {
    pointerId: null,
    pointerType: "",
    isPointerDown: false,
    isDragging: false,
    startX: 0,
    startY: 0,
    deltaX: 0,
    width: 1,
  };

  const getTotal = () =>
    clamp(Number.parseInt(modal.dataset.gallerySize || "0", 10) || 0, 0, 999);

  const getCurrentIndex = () =>
    clamp(
      Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0,
      0,
      Math.max(getTotal() - 1, 0)
    );

  const resetSwipeState = () => {
    swipeState.pointerId = null;
    swipeState.pointerType = "";
    swipeState.isPointerDown = false;
    swipeState.isDragging = false;
    swipeState.startX = 0;
    swipeState.startY = 0;
    swipeState.deltaX = 0;
    swipeState.width = 1;
    gallery.classList.remove("is-pointer-down", "is-dragging");
  };

  const stopSwipe = ({ commit = true } = {}) => {
    const hadInteraction = swipeState.isPointerDown || swipeState.isDragging;
    if (!hadInteraction) {
      return;
    }

    if (
      swipeState.pointerId !== null &&
      typeof gallery.hasPointerCapture === "function" &&
      gallery.hasPointerCapture(swipeState.pointerId)
    ) {
      gallery.releasePointerCapture(swipeState.pointerId);
    }

    const currentIndex = getCurrentIndex();
    const dragDistance = swipeState.deltaX;
    const dragThreshold = Math.max(56, swipeState.width * 0.16);
    let targetIndex = currentIndex;

    if (commit && swipeState.isDragging && Math.abs(dragDistance) > dragThreshold) {
      targetIndex = currentIndex + (dragDistance < 0 ? 1 : -1);
    }

    resetSwipeState();
    setModalGalleryIndex(targetIndex);
  };

  gallery.addEventListener("pointerdown", (event) => {
    if (!modal.classList.contains("is-active")) {
      return;
    }

    if (getTotal() <= 1) {
      return;
    }

    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    swipeState.pointerId = event.pointerId;
    swipeState.pointerType = event.pointerType || "mouse";
    swipeState.isPointerDown = true;
    swipeState.isDragging = false;
    swipeState.startX = event.clientX;
    swipeState.startY = event.clientY;
    swipeState.deltaX = 0;
    swipeState.width = gallery.clientWidth || gallery.getBoundingClientRect().width || 1;

    gallery.classList.add("is-pointer-down");
  });

  gallery.addEventListener("pointermove", (event) => {
    if (!swipeState.isPointerDown || event.pointerId !== swipeState.pointerId) {
      return;
    }

    const track = $(".campaign-modal-gallery-track", gallery);
    if (!track) {
      stopSwipe({ commit: false });
      return;
    }

    const deltaX = event.clientX - swipeState.startX;
    const deltaY = event.clientY - swipeState.startY;
    const threshold = swipeState.pointerType === "touch" ? 12 : 7;

    if (!swipeState.isDragging) {
      if (Math.abs(deltaX) < threshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
        return;
      }

      swipeState.isDragging = true;
      gallery.classList.add("is-dragging");

      if (typeof gallery.setPointerCapture === "function") {
        gallery.setPointerCapture(event.pointerId);
      }
    }

    swipeState.deltaX = deltaX;
    event.preventDefault();

    const total = getTotal();
    const currentIndex = getCurrentIndex();
    const lastIndex = Math.max(total - 1, 0);
    const baseOffset = -(currentIndex * swipeState.width);
    const resistedDelta =
      (currentIndex <= 0 && deltaX > 0) || (currentIndex >= lastIndex && deltaX < 0)
        ? deltaX * 0.32
        : deltaX;

    track.style.transitionDuration = "0ms";
    track.style.transform = `translate3d(${baseOffset + resistedDelta}px, 0, 0)`;
  });

  gallery.addEventListener("pointerup", () => stopSwipe({ commit: true }));
  gallery.addEventListener("pointercancel", () => stopSwipe({ commit: false }));
  gallery.addEventListener("lostpointercapture", () => stopSwipe({ commit: true }));
  window.addEventListener("blur", () => stopSwipe({ commit: false }));
};

const openPortfolioModal = (itemId) => {
  const item = portfolioItems.get(itemId);
  const modal = $("#campaignModal");
  const title = $("#campaignModalTitle");
  const description = $("#campaignModalDescription");
  const features = $("#campaignModalFeatures");

  if (!item || !modal || !title || !description || !features) {
    return;
  }

  title.textContent = item.title;
  description.textContent = item.description;
  features.innerHTML = item.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("");
  renderModalGallery(item);

  modal.dataset.portfolioId = itemId;
  modal.dataset.currentRating = "0";
  modal.classList.add("is-active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  $("#campaignCommentForm")?.reset();
  loadComments(itemId);
  updateStarButtons(0);
};

const closePortfolioModal = () => {
  const modal = $("#campaignModal");
  if (!modal) {
    return;
  }

  modal.classList.remove("is-active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

const mountPortfolioModal = () => {
  const modal = $("#campaignModal");
  if (!modal || modal.parentElement === document.body) {
    return;
  }

  document.body.appendChild(modal);
};

const initPortfolioInteractions = () => {
  const modal = $("#campaignModal");
  const commentForm = $("#campaignCommentForm");
  const galleryDots = $("#campaignModalGalleryDots");

  if (!modal) {
    return;
  }

  initModalGallerySwipe();

  $$("[data-portfolio-id]").forEach((card) => {
    const open = () => {
      const itemId = card.dataset.portfolioId;
      if (itemId) {
        openPortfolioModal(itemId);
      }
    };

    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  $("#campaignModalClose")?.addEventListener("click", closePortfolioModal);
  $("#campaignModalOverlay")?.addEventListener("click", closePortfolioModal);
  $("#campaignModalPrev")?.addEventListener("click", () => {
    const currentIndex = Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0;
    setModalGalleryIndex(currentIndex - 1);
  });
  $("#campaignModalNext")?.addEventListener("click", () => {
    const currentIndex = Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0;
    setModalGalleryIndex(currentIndex + 1);
  });

  galleryDots?.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest("[data-gallery-index]");
    if (!(button instanceof HTMLElement)) {
      return;
    }

    const nextIndex = Number.parseInt(button.dataset.galleryIndex || "0", 10) || 0;
    setModalGalleryIndex(nextIndex);
  });

  window.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-active")) {
      return;
    }

    if (event.key === "Escape") {
      closePortfolioModal();
      return;
    }

    const activeElement = document.activeElement;
    const isTypingField =
      activeElement instanceof HTMLElement &&
      (activeElement.matches("input, textarea") || activeElement.isContentEditable);

    if (isTypingField) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      const currentIndex = Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0;
      setModalGalleryIndex(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      const currentIndex = Number.parseInt(modal.dataset.galleryIndex || "0", 10) || 0;
      setModalGalleryIndex(currentIndex + 1);
    }
  });

  commentForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const itemId = modal.dataset.portfolioId || "";
    const nameInput = $(".comment-name", commentForm);
    const textInput = $(".comment-text", commentForm);

    if (!itemId || !nameInput || !textInput || !commentForm.reportValidity()) {
      return;
    }

    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    const rating = clamp(Number.parseInt(modal.dataset.currentRating || "5", 10) || 5, 1, 5);

    if (!name || !text) {
      return;
    }

    addComment(itemId, { name, text, rating });
    commentForm.reset();
    modal.dataset.currentRating = "0";
    updateStarButtons(0);
  });
};

const initStarRating = () => {
  const modal = $("#campaignModal");
  const stars = $$(".rating-stars .star");
  const starsContainer = $(".rating-stars");

  if (!modal || !stars.length) {
    return;
  }

  stars.forEach((star) => {
    star.type = "button";

    star.addEventListener("click", () => {
      const rating = clamp(Number.parseInt(star.dataset.rating || "0", 10) || 0, 0, 5);
      modal.dataset.currentRating = String(rating);
      updateStarButtons(rating);
    });

    star.addEventListener("mouseenter", () => {
      if (!hasFinePointer) {
        return;
      }

      const rating = clamp(Number.parseInt(star.dataset.rating || "0", 10) || 0, 0, 5);
      updateStarButtons(rating);
    });

    star.addEventListener("focus", () => {
      const rating = clamp(Number.parseInt(star.dataset.rating || "0", 10) || 0, 0, 5);
      updateStarButtons(rating);
    });
  });

  starsContainer?.addEventListener("mouseleave", () => {
    const currentRating = clamp(
      Number.parseInt(modal.dataset.currentRating || "0", 10) || 0,
      0,
      5
    );
    updateStarButtons(currentRating);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  hidePreloader();

  safeRun("setYear", setYear);
  safeRun("renderPortfolioSections", renderPortfolioSections);
  safeRun("mountPortfolioModal", mountPortfolioModal);
  safeRun("initNavigation", initNavigation);
  safeRun("initReveals", initReveals);
  safeRun("initTiltCards", initTiltCards);
  safeRun("initCursor", initCursor);
  safeRun("initFloatLayers", initFloatLayers);
  safeRun("initContactForm", initContactForm);
  safeRun("initSkillBars", initSkillBars);
  safeRun("initGalleryCarousels", initGalleryCarousels);
  safeRun("initPortfolioInteractions", initPortfolioInteractions);
  safeRun("initStarRating", initStarRating);

  window.setTimeout(hidePreloader, 500);
});

window.addEventListener("load", hidePreloader, { once: true });
