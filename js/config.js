/**
 * PAHWA GROUP CLONE — CONFIGURATION FILE
 * ─────────────────────────────────────────────────────────────
 * Edit ONLY this file to customise every piece of text, link,
 * colour, or data on the website — no need to touch HTML, CSS,
 * or script.js.
 *
 * HOW TO USE:
 *  1. Replace placeholder values with your real content.
 *  2. Add image paths where indicated (relative to the HTML files).
 *  3. Adjust colours in the `theme` section at the bottom.
 * ─────────────────────────────────────────────────────────────
 */

const SITE_CONFIG = {

  /* ── Brand ──────────────────────────────────────────── */
  brand: {
    name:       "Gitanshi Real Estate LLP",
    tagline:    "Partnering in Progress, Building on Trust",
    logoText:   "Gitanshi Real Estate LLP",   // shown when no logoImage is set
    logoImage:  "assets/logo/logo.jpeg",
    copyright:  "© 2026. Gitanshi Real Estate LLP. All rights reserved.",
    branding:   "Gitanshi Real Estate LLP",
    brandingUrl:"#",
  },

  /* ── Navigation ─────────────────────────────────────── */
  // Add a `dropdown` array to any nav item to create a dropdown menu.
  nav: [
    { label: "Home",     href: "index.html" },
    {
      label: "About Us", href: "about.html",
      dropdown: [
        { label: "About Us",          href: "about.html"    },
        { label: "Director's Desk",   href: "director.html" },
      ],
    },
    { label: "Projects", href: "projects.html" },
    { label: "Services", href: "services.html" },
    { label: "Contact",  href: "contact.html"  },
  ],

  /* ── Hero Slider ─────────────────────────────────────
   * Each slide: subHeading, heading, bgImage (path to image).
   * Leave bgImage: "" to show a gradient placeholder.
   * autoplay: true/false — interval in milliseconds.
   */
  hero: {
    slides: [
      {
        subHeading: "Partnering in Progress, Building on Trust",
        heading:    "BUILDING TOGETHER, CREATING VALUE FOREVER",
        bgImage:    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
      },
      {
        subHeading: "Urban Development With Structural Precision",
        heading:    "MODERN RESIDENTIAL & COMMERCIAL SPACES",
        bgImage:    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      },
    ],
    autoplay:  true,
    interval:  5000,  // ms between slides
  },

  /* ── Highlight Section (below hero) ─────────────────── */
  highlight: {
    badge:      "Brand Identity & Mission",
    title:      "Gitanshi Real Estate LLP",
    paragraphs: [
      "Gitanshi Real Estate LLP is a forward-thinking real estate development firm dedicated to delivering modern, structurally robust, and meticulously crafted residential and commercial spaces.",
      "Built on structural integrity, financial transparency, and collaborative execution, we combine urban architectural functionality with reliable civil engineering practices.",
      "We optimize spatial design, foster strategic partnerships, and ensure long-term asset value for landowners, joint venture partners, and investors.",
    ],
    ctaLabel:   "KNOW MORE",
    ctaHref:    "about.html",
    image:      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
  },

  /* ── Featured Project ───────────────────────────────── */
  featuredProject: {
    label:    "Joint Ventures & Development",
    name:     "HIGH-VALUE URBAN PROJECT DELIVERY",
    tagline:  "From joint development agreements and revenue-sharing models to turnkey delivery, we execute projects with disciplined planning, quality assurance, and on-time milestones.",
    ctaLabel: "KNOW MORE",
    ctaHref:  "projects.html",
    image:    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  },

  /* ── Interior Categories ─────────────────────────────
   * Each card: name, icon (emoji or leave ""), desc, image (optional path)
   */
  interiorCategories: [
    { name: "Joint Ventures",          icon: "🤝", desc: "Flexible JDA and revenue-sharing models to maximize land value for owners and investors.", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80" },
    { name: "Residential Development", icon: "🏢", desc: "Multi-story apartments, builder floors, and private residences crafted with top architects and engineers.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80" },
    { name: "Commercial Projects",     icon: "🏬", desc: "Modern office layouts and retail-ready spaces designed for operational efficiency.", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" },
    { name: "Turnkey Contracting",     icon: "📐", desc: "End-to-end structural planning, contractor coordination, and quality-focused execution.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80" },
    { name: "Redevelopment",           icon: "♻️", desc: "Upgrading older structures into modern, compliant residential and mixed-use hubs.", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80" },
    { name: "Civil Precision",         icon: "🏗️", desc: "High standards in reinforced concrete work, finishing, and site safety protocols.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80" },
    { name: "Transparent Operations",  icon: "📋", desc: "Clear contractor structures, straightforward legal compliance, and reliable reporting.", image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80" },
    { name: "On-Time Delivery",        icon: "⏱️", desc: "Disciplined project management to meet milestones without compromising safety or quality.", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80" },
  ],

  /* ── Architecture / PAHWA edge Section ──────────────── */
  architecture: {
    edgeLabel:   "GITANSHI",
    edgeTitle:   "ADVANTAGE",
    edgeSub:     "REAL ESTATE DEVELOPMENT",
    tagline:     "Structural Integrity. Transparent Execution. Lasting Value.",
    bodyText:    "We transform urban land parcels into sustainable, high-value developments through strategic collaboration, quality civil execution, and strict compliance.",
    arrowHref:   "projects.html",
    // Optional grid images for the mosaic (right side of the section)
    mosaicImages: [
      "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80",
    ],
  },

  /* ── Specifications ──────────────────────────────────
   * Each spec: icon (emoji), title, desc
   */
  specifications: [
    { icon: "📐", title: "Urban Development Precision", desc: "Efficient utilization of land parcels with structured designs optimized for multi-story and mixed-use projects." },
    { icon: "🤝", title: "Strategic Collaboration",    desc: "Strong collaborative frameworks with landowners, investors, consultants, and specialized contractors." },
    { icon: "🏗️", title: "Structural Excellence",      desc: "High-quality civil execution from foundation layout to premium interior and exterior finishing." },
    { icon: "📋", title: "Operational Transparency",    desc: "Clear payment structures, straightforward compliance, and reliable development agreements." },
    { icon: "✅", title: "Regulatory Compliance",       desc: "Strict adherence to local building codes, safety standards, and compliant project documentation." },
    { icon: "⏱️", title: "Disciplined Delivery",        desc: "Coordinated teamwork and milestone-driven project management to ensure on-schedule completion." },
    { icon: "🧱", title: "Civil Precision",             desc: "High standards in reinforced concrete execution, contractor management, and site safety protocols." },
    { icon: "📈", title: "Long-Term Asset Value",       desc: "Project planning focused on enduring value creation for property owners, investors, and communities." },
  ],

  /* ── Team ───────────────────────────────────────────── */
  team: [
    {
      role:     "MISSION",
      name:     "Real Estate Excellence",
      bio:      "To drive real estate excellence by transforming urban land parcels into sustainable, high-value developments through flexible joint-venture models, transparent operations, and superior construction quality.",
      ctaLabel: "READ MORE",
      ctaHref:  "about.html",
      image:    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
      social: {
        linkedin:  "https://www.linkedin.com/",
        facebook:  "https://www.facebook.com/",
        instagram: "https://www.instagram.com/",
        twitter:   "https://twitter.com/",
      },
    },
    {
      role:     "VISION",
      name:     "Trusted Collaboration",
      bio:      "To redefine joint-venture development by becoming the most trusted collaborator for landowners and investors while delivering enduring asset value, architectural excellence, and community-centered growth.",
      ctaLabel: "READ MORE",
      ctaHref:  "about.html",
      image:    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      social: {
        linkedin:  "https://www.linkedin.com/",
        facebook:  "https://www.facebook.com/",
        instagram: "https://www.instagram.com/",
        twitter:   "https://twitter.com/",
      },
    },
  ],

  /* ── About Page ─────────────────────────────────────── */
  about: {
    bannerImage:  "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
    intro: [
      "Gitanshi Real Estate LLP is a forward-thinking real estate development firm dedicated to delivering modern, structurally robust, and meticulously crafted residential and commercial spaces.",
      "Built on structural integrity, financial transparency, and collaborative execution, the firm combines urban architectural functionality with reliable civil engineering practices.",
      "Our key strengths include strategic collaboration and joint ventures, structural and architectural excellence, transparent operations, urban development precision, and disciplined on-time execution.",
      "We focus on long-term asset value while strictly adhering to regulatory and safety standards for landowners, investors, and end users.",
      "Key capabilities include 100,000+ sq. ft. delivered/under development, proven JDA and land monetization models, and end-to-end civil execution with quality assurance.",
    ],
    mission: {
      badge: "Mission Statement",
      title: "MISSION",
      text:  "To drive real estate excellence by transforming urban land parcels into sustainable, high-value developments. We build lasting relationships with landowners, investors, and communities through flexible joint-venture models, transparent operations, and superior construction quality.",
    },
    vision: {
      badge: "Vision Statement",
      title: "VISION",
      text:  "To redefine joint-venture development by becoming the most trusted collaborator for landowners and investors - delivering enduring asset value, architectural excellence, and community-centered growth.",
    },
    missionImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    founderBio:
      "Gitanshi Real Estate LLP works closely with landowners and investors through transparent development frameworks that prioritize legal clarity, value maximization, and long-term partnerships.",
    cooDirectorBio:
      "From planning to delivery, the team emphasizes structural precision, contractor coordination, compliance, and schedule control to deliver modern residential, commercial, and mixed-use spaces with dependable quality.",
  },

  /* ── Director's Desk Page ───────────────────────────── */
  director: {
    bannerImage: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
    photo:       "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    name:        "Gitanshi Leadership Team",
    title:       "Strategic Development Partners",
    messageParagraphs: [
      "At Gitanshi Real Estate LLP, we believe development succeeds when trust, transparency, and execution discipline come together.",
      "Our team collaborates with landowners, investors, architects, and specialist contractors to transform land parcels into modern, compliant, and high-value assets.",
      "We follow milestone-driven planning, strict safety and regulatory standards, and clear communication at every stage of the project lifecycle.",
      "With over 100,000+ sq. ft. delivered or under development, our commitment remains unchanged: build enduring value through quality civil execution and responsible urban growth.",
    ],
    signature:      "— Gitanshi Real Estate LLP",
    signatureTitle: "Partnering in Progress, Building on Trust",
  },

  /* ── Testimonials ────────────────────────────────────
   * Each testimonial: image (path), text
   */
  testimonials: [
    {
      image: "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?auto=format&fit=crop&w=600&q=80",
      text:  "The team handled our joint venture with complete transparency and delivered strong planning, timely updates, and dependable project execution.",
    },
    {
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
      text:  "Gitanshi's approach to compliance and structural quality gave us confidence throughout the entire development process.",
    },
    {
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80",
      text:  "Their collaboration model with landowners is practical and value-focused, with clear commitments and professional execution.",
    },
    {
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=80",
      text:  "From planning to finishing, the project stayed aligned with timelines and quality standards without compromise.",
    },
    {
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
      text:  "Their professionalism, contractor coordination, and site discipline made execution smooth and predictable for all stakeholders.",
    },
  ],

  /* ── Projects ────────────────────────────────────────
   * Add one object per project. status: "Completed" | "Ongoing" | "Upcoming"
   */
  projects: [
    {
      name:        "Urban Joint Venture Development",
      status:      "Under Development",
      location:    "Delhi NCR, India",
      description: "A collaboration-driven development model focused on land value optimization, structural quality, and timely delivery.",
      image:       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      ctaHref:     "#",
    },
    // Add more projects here...
  ],

  /* ── Services ────────────────────────────────────────
   * Each service: icon, title, desc
   */
  services: [
    { icon: "🤝", title: "Joint Ventures & Collaborative Development", desc: "Partnership models for landowners and stakeholders including JDA and revenue-sharing for optimized asset outcomes." },
    { icon: "🏢", title: "Residential Construction & Development",     desc: "Design and execution of multi-story apartments, builder floors, and private residences with expert engineering support." },
    { icon: "🏬", title: "Commercial & Mixed-Use Projects",             desc: "Development of office layouts, retail units, and integrated mixed-use spaces tailored for business efficiency." },
    { icon: "📐", title: "Turnkey Civil Contracting & Project Management", desc: "End-to-end planning, material coordination, contractor supervision, and quality-controlled execution." },
    { icon: "♻️", title: "Property Redevelopment",                      desc: "Transformation of aging urban structures into modern, regulation-compliant residential and commercial hubs." },
    { icon: "🧱", title: "Structural & Architectural Excellence",        desc: "High standards in core structural work and refined interior and exterior finishing." },
    { icon: "✅", title: "Regulatory Compliance & Documentation",        desc: "Strict adherence to local codes, legal title clarity, and transparent development governance." },
    { icon: "⏱️", title: "On-Time Execution",                           desc: "Disciplined milestone management for predictable delivery schedules without compromising safety." },
  ],

  /* ── Gallery ─────────────────────────────────────────
   * categories: filter labels — first must be "All"
   * images: { src, category (must match a label), caption }
   */
  gallery: {
    categories: ["All", "Bedroom", "Living Room", "Bathroom", "Kitchen", "Exterior"],
    images: [
      { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80",  category: "Bedroom",     caption: "Master Bedroom"     },
      { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",  category: "Bedroom",     caption: "Guest Bedroom"      },
      { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",   category: "Living Room", caption: "Modern Living Room" },
      { src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",   category: "Living Room", caption: "Open Living Space"  },
      { src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80", category: "Bathroom",    caption: "Luxury Bathroom"    },
      { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",  category: "Kitchen",     caption: "Modern Kitchen"     },
      { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80", category: "Exterior",    caption: "Building Exterior"  },
      { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80", category: "Exterior",    caption: "Facade View"        },
      { src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80", category: "Exterior",    caption: "Night View"         },
    ],
  },

  /* ── Contact Page ───────────────────────────────────── */
  contact: {
    bannerImage:  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    address:      "56, Second floor, M.M. Road, Rani Jhansi Road, Jhandewalan, Delhi - 110055",
    phone:        "9355777303",
    email:        "contact@gitanshibuilder.com",
    mapEmbedUrl:  "https://www.google.com/maps?q=56,+Second+floor,+M.M.+Road,+Rani+Jhansi+Road,+Jhandewalan,+Delhi+110055&output=embed",
    workingHours: [
      { day: "Monday",    hours: "Closed" },
      { day: "Tuesday",   hours: "10:00 AM – 7:00 PM" },
      { day: "Wednesday", hours: "10:00 AM – 7:00 PM" },
      { day: "Thursday",  hours: "10:00 AM – 7:00 PM" },
      { day: "Friday",    hours: "10:00 AM – 7:00 PM" },
      { day: "Saturday",  hours: "10:00 AM – 5:00 PM" },
      { day: "Sunday",    hours: "10:00 AM – 5:00 PM" },
    ],
  },

  /* ── Social Links — leave empty ("") to hide ──────── */
  social: {
    facebook:  "",  // e.g. "https://facebook.com/yourpage"
    instagram: "",  // e.g. "https://instagram.com/yourhandle"
    youtube:   "",  // e.g. "https://youtube.com/c/yourchannel"
    linkedin:  "",
    twitter:   "",
  },

  /* ── Section Headings ───────────────────────────────── */
  sectionCopy: {
    interior: {
      badge: "Core Strengths",
      title: "What Sets Us Apart",
      body:  "Strategic collaboration, transparent operations, structural precision, and disciplined project delivery define every Gitanshi development.",
    },
    specifications: {
      badge: "Capabilities & Milestones",
      title: "Execution You Can Trust",
      body:  "100,000+ sq. ft. delivered/under development with strong compliance, safety, and quality-focused civil execution.",
    },
    team: {
      badge: "Guiding Principles",
      title: "Mission & Vision",
    },
    services: {
      badge: "Key Services",
      title: "OUR SERVICES",
      body:  "End-to-end real estate development solutions for landowners, investors, urban homebuyers, and commercial stakeholders.",
    },
  },

  /* ── Theme ───────────────────────────────────────────
   * colorDark    = main section background (light = white)
   * colorDarkAlt = alternate section background (light gray)
   * colorLight   = main text colour (dark, since bg is light)
   * The header, hero, architecture section, and footer always
   * use their own explicit dark styles regardless of these values.
   */
  theme: {
    colorPrimary:  "#e85d04",
    colorDark:     "#ffffff",
    colorDarkAlt:  "#f5f5f5",
    colorLight:    "#1a1a1a",
    colorMuted:    "#777777",
    colorBorder:   "#e5e5e5",
    fontHeading:   "'Playfair Display', Georgia, serif",
    fontBody:      "'Lato', Arial, sans-serif",
    light: {},
  },
};
