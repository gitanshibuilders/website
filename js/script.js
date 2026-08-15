/**
 * PAHWA GROUP CLONE — MAIN SCRIPT
 * Reads SITE_CONFIG (config.js) and dynamically renders every
 * section. Edit config.js — not this file — to change content.
 */

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderHeader();
  renderFooter();
  initScrollToTop();

  const page = document.body.dataset.page;
  if (page === "home")     renderHome();
  if (page === "about")    renderAbout();
  if (page === "director") renderDirectorPage();
  if (page === "projects") renderProjects();
  if (page === "services") renderServices();
  if (page === "gallery")  renderGallery();
  if (page === "contact")  renderContact();

  // Run AFTER page rendering so all .reveal elements are in DOM
  initScrollEffects();
});

/* ── Theme injection ────────────────────────────────────────────── */
function applyTheme() {
  const t  = SITE_CONFIG.theme;
  let el   = document.getElementById("site-theme-vars");
  if (!el) {
    el    = document.createElement("style");
    el.id = "site-theme-vars";
    document.head.appendChild(el);
  }
  el.textContent = `
    :root {
      --color-primary:  ${t.colorPrimary};
      --color-dark:     ${t.colorDark};
      --color-dark-alt: ${t.colorDarkAlt};
      --color-light:    ${t.colorLight};
      --color-muted:    ${t.colorMuted};
      --color-border:   ${t.colorBorder};
      --font-heading:   ${t.fontHeading};
      --font-body:      ${t.fontBody};
    }`;
}

/* ── Header ─────────────────────────────────────────────────────── */
function renderHeader() {
  const cfg    = SITE_CONFIG;
  const page   = document.body.dataset.page;
  const header = document.getElementById("site-header");
  if (!header) return;

  const logoHtml = cfg.brand.logoImage
    ? `<img src="${cfg.brand.logoImage}" alt="${cfg.brand.name} logo">`
    : `${cfg.brand.name}<sup class="logo-tm">TM</sup>`;

  const navHtml = cfg.nav.map(link => {
    const isActive = link.href.replace(".html", "") === page ||
      (page === "home" && link.href === "index.html") ||
      (link.dropdown && link.dropdown.some(d => d.href.replace(".html","") === page));
    const activeClass = isActive ? " active" : "";

    if (link.dropdown) {
      const dropItems = link.dropdown.map(d =>
        `<a href="${d.href}">${d.label}</a>`).join("");
      return `
        <li class="has-dropdown${activeClass}">
          <a href="${link.href}">${link.label}</a>
          <div class="dropdown">${dropItems}</div>
        </li>`;
    }
    return `<li${activeClass ? ` class="${activeClass.trim()}"` : ""}><a href="${link.href}">${link.label}</a></li>`;
  }).join("");

  header.innerHTML = `
    <a href="index.html" class="header-logo">${logoHtml}</a>
    <ul class="nav-links" id="nav-links">${navHtml}</ul>
    <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation">
      <span></span><span></span><span></span>
    </button>`;

  // Sticky shadow
  window.addEventListener("scroll", () =>
    header.classList.toggle("scrolled", window.scrollY > 40));

  // Mobile hamburger
  const toggle = document.getElementById("nav-toggle");
  const navEl  = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    navEl.classList.toggle("open");
  });
  // Mobile dropdown toggle
  navEl.querySelectorAll(".has-dropdown > a").forEach(a => {
    a.addEventListener("click", e => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        a.parentElement.classList.toggle("mobile-open");
      }
    });
  });
  // Close on link click
  navEl.querySelectorAll("a:not(.has-dropdown > a)").forEach(a =>
    a.addEventListener("click", () => {
      toggle.classList.remove("open");
      navEl.classList.remove("open");
    })
  );
}

/* ── Footer ─────────────────────────────────────────────────────── */
function renderFooter() {
  const cfg    = SITE_CONFIG;
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const socialEntries = Object.entries(cfg.social).filter(([, url]) => url);
  const socialHtml = socialEntries.map(([platform, url]) => `
    <a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${platform}">
      ${socialSvg(platform)}&nbsp;${platform.toUpperCase()}
    </a>`).join("");

  footer.innerHTML = `
    <div class="footer__inner">
      <div class="footer__social">${socialHtml}</div>
    </div>
    <div class="footer__bottom">
      <span class="footer__copy">${cfg.brand.copyright}</span>
      <span class="footer__credit">BRANDING BY:
        <a href="${cfg.brand.brandingUrl}" target="_blank" rel="noopener noreferrer">
          ${cfg.brand.branding}
        </a>
      </span>
    </div>`;
}

/* ── Scroll-reveal ──────────────────────────────────────────────── */
function initScrollEffects() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}

/* ── Scroll-to-top button ───────────────────────────────────────── */
function initScrollToTop() {
  const btn = document.createElement("button");
  btn.className   = "scroll-top";
  btn.innerHTML   = "&#8679;";
  btn.setAttribute("aria-label", "Scroll to top");
  document.body.appendChild(btn);
  window.addEventListener("scroll", () =>
    btn.classList.toggle("visible", window.scrollY > 400));
  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ================================================================
   HOME PAGE
   ================================================================ */
function renderHome() {
  renderHeroSlider();
  renderHighlight();
  renderFeaturedProject();
  renderInteriorSlider();
  renderArchitecture();
  renderSpecifications();
  renderTeam();
}

/* ── Hero Slider ────────────────────────────────────────────────── */
function renderHeroSlider() {
  const h  = SITE_CONFIG.hero;
  const el = document.getElementById("hero");
  if (!el || !h.slides || !h.slides.length) return;

  const slides = h.slides;
  let current  = 0;
  let timer    = null;

  el.innerHTML = `
    <div class="hero__slides">
      ${slides.map((s, i) => {
        const bgStyle   = s.bgImage ? `style="background-image:url('${s.bgImage}')"` : "";
        const placeholder = !s.bgImage ? " hero__slide--placeholder" : "";
        return `
        <div class="hero__slide${placeholder}${i === 0 ? " active" : ""}" ${bgStyle}>
          <div class="hero__overlay"></div>
          <div class="hero__content">
            <p class="hero__badge">${s.subHeading}</p>
            <h1 class="hero__title">${s.heading}</h1>
          </div>
        </div>`;
      }).join("")}
    </div>
    <button class="hero__arrow hero__arrow--prev" aria-label="Previous slide">&#8249;</button>
    <button class="hero__arrow hero__arrow--next" aria-label="Next slide">&#8250;</button>
    <div class="hero__dots">
      ${slides.map((_, i) =>
        `<button class="hero__dot${i === 0 ? " active" : ""}" data-index="${i}" aria-label="Slide ${i+1}"></button>`
      ).join("")}
    </div>`;

  const slideEls = el.querySelectorAll(".hero__slide");
  const dotEls   = el.querySelectorAll(".hero__dot");

  function goTo(index) {
    slideEls[current].classList.remove("active");
    dotEls[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slideEls[current].classList.add("active");
    dotEls[current].classList.add("active");
    resetTimer();
  }

  function resetTimer() {
    if (timer) clearTimeout(timer);
    if (h.autoplay && slides.length > 1) {
      timer = setTimeout(() => goTo(current + 1), h.interval || 5000);
    }
  }

  el.querySelector(".hero__arrow--prev").addEventListener("click", () => goTo(current - 1));
  el.querySelector(".hero__arrow--next").addEventListener("click", () => goTo(current + 1));
  dotEls.forEach(d => d.addEventListener("click", () => goTo(+d.dataset.index)));

  resetTimer();
}

/* ── Highlight Section ──────────────────────────────────────────── */
function renderHighlight() {
  const hl = SITE_CONFIG.highlight;
  const el = document.getElementById("highlight");
  if (!el) return;

  const imgHtml = hl.image
    ? `<img src="${hl.image}" alt="${hl.title}">`
    : `🏡`;

  el.innerHTML = `
    <div class="highlight__inner">
      <div class="highlight__text reveal">
        <p class="section-badge">${hl.badge}</p>
        <h2 class="section-title">${hl.title}</h2>
        <div class="divider"></div>
        ${hl.paragraphs.map(p => `<p>${p}</p>`).join("")}
        <a href="${hl.ctaHref}" class="btn btn--solid mt-3">${hl.ctaLabel}</a>
      </div>
      <div class="highlight__image reveal">${imgHtml}</div>
    </div>`;
}

/* ── Featured Project ───────────────────────────────────────────── */
function renderFeaturedProject() {
  const p  = SITE_CONFIG.featuredProject;
  const el = document.getElementById("featured-project");
  if (!el) return;

  const imgHtml = p.image
    ? `<img src="${p.image}" alt="${p.name}">`
    : `🏢`;

  el.innerHTML = `
    <div class="featured-project__inner reveal">
      <div class="featured-project__image">${imgHtml}</div>
      <div class="featured-project__text">
        <p class="section-badge">${p.label}</p>
        <h2 class="section-title">${p.name}</h2>
        <div class="divider"></div>
        <p class="section-body">${p.tagline}</p>
        <a href="${p.ctaHref}" class="btn mt-3">${p.ctaLabel}</a>
      </div>
    </div>`;
}

/* ── Interior Carousel ──────────────────────────────────────────── */
function renderInteriorSlider() {
  const s = SITE_CONFIG.sectionCopy?.interior;
  if (s) {
    const hEl = document.getElementById("interior-header");
    if (hEl) hEl.innerHTML = `
      <p class="section-badge">${s.badge}</p>
      <h2 class="section-title">${s.title}</h2>
      <div class="divider"></div>
      <p class="section-body">${s.body}</p>`;
  }

  const wrap    = document.getElementById("interior-track-outer");
  const trackEl = document.getElementById("interior-track");
  const prevBtn = document.getElementById("interior-prev");
  const nextBtn = document.getElementById("interior-next");
  if (!trackEl) return;

  const cats = SITE_CONFIG.interiorCategories;

  trackEl.innerHTML = cats.map(cat => {
    const thumbHtml = cat.image
      ? `<img src="${cat.image}" alt="${cat.name}" loading="lazy">`
      : `<span>${cat.icon}</span>`;
    return `
      <div class="interior-card">
        <div class="interior-card__thumb">${thumbHtml}</div>
        <div class="interior-card__body">
          <h3 class="interior-card__name">${cat.name}</h3>
          <p class="interior-card__desc">${cat.desc}</p>
        </div>
      </div>`;
  }).join("");

  // Carousel logic — visible = 4 on desktop, decreasing on mobile
  let position = 0;

  function visibleCount() {
    const w = window.innerWidth;
    if (w <= 420) return 1;
    if (w <= 680) return 2;
    if (w <= 1050) return 3;
    return 4;
  }

  function cardWidth() {
    if (!trackEl.firstElementChild) return 0;
    const card = trackEl.firstElementChild;
    const gap  = 22; // matches 1.4rem ≈ 22px
    return card.offsetWidth + gap;
  }

  function update() {
    const maxPos = Math.max(0, cats.length - visibleCount());
    if (position > maxPos) position = maxPos;
    trackEl.style.transform = `translateX(-${position * cardWidth()}px)`;
    if (prevBtn) prevBtn.disabled = position <= 0;
    if (nextBtn) nextBtn.disabled = position >= maxPos;
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { position--; update(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { position++; update(); });

  window.addEventListener("resize", update);
  update();
}

/* ── Architecture / PAHWA edge ──────────────────────────────────── */
function renderArchitecture() {
  const a  = SITE_CONFIG.architecture;
  const el = document.getElementById("architecture");
  if (!el) return;

  const mosaicCells = (a.mosaicImages || ["","","",""]).map(src => {
    if (src) return `<div class="architecture__mosaic-cell"><img src="${src}" alt=""></div>`;
    return `<div class="architecture__mosaic-cell">🏛️</div>`;
  }).join("");

  el.innerHTML = `
    <div class="architecture__grid">
      <div class="architecture__left reveal">
        <div class="architecture__logo-area">
          <div>
            <span class="architecture__brand-label">${a.edgeLabel}</span>
            <div class="architecture__brand-edge">${a.edgeTitle}</div>
            <span class="architecture__brand-sub">${a.edgeSub}</span>
          </div>
        </div>
        <div class="architecture__usp">
          <h2 class="architecture__tagline">${a.tagline}</h2>
          <p class="architecture__body">${a.bodyText}</p>
          <a href="${a.arrowHref}" class="architecture__cta">
            <span class="architecture__cta-arrow">&#8594;</span>
          </a>
        </div>
      </div>
      <div class="architecture__right">${mosaicCells}</div>
    </div>`;
}

/* ── Specifications ─────────────────────────────────────────────── */
function renderSpecifications() {
  const s = SITE_CONFIG.sectionCopy?.specifications;
  if (s) {
    const hEl = document.getElementById("spec-header");
    if (hEl) hEl.innerHTML = `
      <p class="section-badge">${s.badge}</p>
      <h2 class="section-title">${s.title}</h2>
      <div class="divider"></div>
      <p class="section-body">${s.body}</p>`;
  }
  const el = document.getElementById("spec-grid");
  if (!el) return;
  el.innerHTML = SITE_CONFIG.specifications.map(spec => `
    <div class="spec-card reveal">
      <div class="spec-card__icon">${spec.icon}</div>
      <h3 class="spec-card__title">${spec.title}</h3>
      <p class="spec-card__desc">${spec.desc}</p>
    </div>`).join("");
}

/* ── Team (Home) ────────────────────────────────────────────────── */
function renderTeam() {
  const s = SITE_CONFIG.sectionCopy?.team;
  if (s) {
    const hEl = document.getElementById("team-header");
    if (hEl) hEl.innerHTML = `
      <p class="section-badge">${s.badge}</p>
      <h2 class="section-title">${s.title}</h2>
      <div class="divider" style="margin-inline:auto"></div>`;
  }
  const el = document.getElementById("team-grid");
  if (!el) return;

  el.innerHTML = SITE_CONFIG.team.map(m => {
    const photoHtml  = m.image ? `<img src="${m.image}" alt="${m.name}">` : `👤`;
    const socialHtml = buildSocialLinks(m.social);
    return `
      <div class="team-card reveal">
        <div class="team-card__image">${photoHtml}</div>
        <div class="team-card__body">
          <p class="team-card__role">${m.role}</p>
          <h3 class="team-card__name">${m.name}</h3>
          <p class="team-card__bio">${m.bio}</p>
          ${socialHtml ? `<p class="team-card__social-label">You can also follow him on:</p>` : ""}
          <div class="team-card__social">${socialHtml}</div>
          <a href="${m.ctaHref}" class="btn">${m.ctaLabel}</a>
        </div>
      </div>`;
  }).join("");
}

/* ================================================================
   ABOUT PAGE
   ================================================================ */
function renderAbout() {
  // Banner image
  const bg = document.getElementById("about-banner-bg");
  if (bg && SITE_CONFIG.about.bannerImage) {
    bg.style.backgroundImage = `url('${SITE_CONFIG.about.bannerImage}')`;
  }
  renderAboutIntro();
  renderMissionVision();
  renderAboutTeam();
}

function renderAboutIntro() {
  const a  = SITE_CONFIG.about;
  const el = document.getElementById("about-intro-text");
  if (!el) return;
  el.innerHTML = a.intro.map(p => `<p>${p}</p>`).join("");
}

function renderMissionVision() {
  const a    = SITE_CONFIG.about;
  const mEl  = document.getElementById("mission-block");
  const vEl  = document.getElementById("vision-block");
  const imgEl= document.getElementById("mv-image");

  if (mEl) mEl.innerHTML = `
    <p class="mv-badge">${a.mission.badge}</p>
    <h2 class="mv-title">${a.mission.title}</h2>
    <div class="divider"></div>
    <p class="mv-text">${a.mission.text}</p>`;

  if (vEl) vEl.innerHTML = `
    <p class="mv-badge">${a.vision.badge}</p>
    <h2 class="mv-title">${a.vision.title}</h2>
    <div class="divider"></div>
    <p class="mv-text" style="white-space:pre-line">${a.vision.text}</p>`;

  if (imgEl && a.missionImage)
    imgEl.innerHTML = `<img src="${a.missionImage}" alt="Team at work">`;
}

function renderAboutTeam() {
  const el   = document.getElementById("about-team-grid");
  if (!el) return;
  const bios = [SITE_CONFIG.about.founderBio, SITE_CONFIG.about.cooDirectorBio];

  el.innerHTML = SITE_CONFIG.team.map((m, i) => {
    const photoHtml  = m.image ? `<img src="${m.image}" alt="${m.name}">` : `👤`;
    const socialHtml = buildSocialLinks(m.social);
    return `
      <div class="about-team-card reveal">
        <div class="about-team-card__photo">${photoHtml}</div>
        <div class="about-team-card__body">
          <p class="about-team-card__role">${m.role}</p>
          <h3 class="about-team-card__name">${m.name}</h3>
          <p class="about-team-card__bio">${bios[i] || m.bio}</p>
          <div class="about-team-card__social">${socialHtml}</div>
        </div>
      </div>`;
  }).join("");
}

/* ================================================================
   DIRECTOR'S DESK PAGE
   ================================================================ */
function renderDirectorPage() {
  const bg = document.getElementById("director-banner-bg");
  if (bg && SITE_CONFIG.director.bannerImage)
    bg.style.backgroundImage = `url('${SITE_CONFIG.director.bannerImage}')`;
  renderDirectorMessage();
  renderTestimonials();
}

function renderDirectorMessage() {
  const d  = SITE_CONFIG.director;
  const el = document.getElementById("director-content");
  if (!el) return;

  const photoHtml = d.photo
    ? `<img src="${d.photo}" alt="${d.name}">`
    : `👤`;

  const firstPara  = d.messageParagraphs[0] || "";
  const restParas  = d.messageParagraphs.slice(1).map(p => `<p>${p}</p>`).join("");
  const firstLetter = firstPara.charAt(0);
  const restOfFirst = firstPara.slice(1);

  el.innerHTML = `
    <div class="director__inner reveal">
      <div class="director__photo">${photoHtml}</div>
      <div class="director__content">
        <p class="director__eyebrow">${d.title}</p>
        <h2 class="director__title">DIRECTOR'S DESK</h2>
        <p>
          <span class="director__message-initial">${firstLetter}</span>${restOfFirst}
        </p>
        ${restParas}
        <div class="director__signature">
          <p class="director__sig-name">${d.signature}</p>
          <p class="director__sig-title">${d.signatureTitle}</p>
        </div>
      </div>
    </div>`;
}

function renderTestimonials() {
  const items = SITE_CONFIG.testimonials;
  const el    = document.getElementById("testimonials-section");
  if (!el || !items || !items.length) return;

  let current = 0;
  const windowSize = Math.min(3, items.length);

  function getVisible(idx) {
    const out = [];
    for (let i = 0; i < windowSize; i++) {
      out.push(items[(idx + i) % items.length]);
    }
    return out;
  }

  function buildImgCell(t, isActive) {
    const imgHtml = t.image
      ? `<img src="${t.image}" alt="Testimonial" loading="lazy">`
      : `🏡`;
    return `<div class="testimonials__img-cell${isActive ? " active" : ""}">${imgHtml}</div>`;
  }

  function render() {
    const visible = getVisible(current);
    imgRow.innerHTML  = visible.map((t, i) => buildImgCell(t, i === 0)).join("");
    textEl.textContent = items[current].text;
    dotEls.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  el.innerHTML = `
    <div class="testimonials__header">
      <h2 class="section-title">TESTIMONIALS</h2>
      <div class="divider" style="margin-inline:auto"></div>
    </div>
    <div class="testimonials__row" id="testimonials-row"></div>
    <div class="testimonials__text-wrap">
      <p class="testimonials__text" id="testimonial-text"></p>
      <div class="testimonials__dots" id="testimonial-dots">
        ${items.map((_, i) =>
          `<button class="testimonial-dot${i === 0 ? " active" : ""}" data-index="${i}" aria-label="Testimonial ${i+1}"></button>`
        ).join("")}
      </div>
    </div>`;

  const imgRow = document.getElementById("testimonials-row");
  const textEl = document.getElementById("testimonial-text");
  const dotEls = el.querySelectorAll(".testimonial-dot");

  dotEls.forEach(d => d.addEventListener("click", () => {
    current = +d.dataset.index;
    render();
  }));

  render();
}

/* ================================================================
   PROJECTS PAGE
   ================================================================ */
function renderProjects() {
  const bg = document.getElementById("projects-banner-bg");
  if (bg && SITE_CONFIG.contact?.bannerImage)
    bg.style.backgroundImage = `url('${SITE_CONFIG.contact.bannerImage}')`;

  const el = document.getElementById("projects-grid");
  const detailsEl = document.getElementById("project-detail-content");
  if (!el) return;

  if (!SITE_CONFIG.projects.length) {
    el.innerHTML = `<p style="color:var(--color-muted);text-align:center;grid-column:1/-1;padding:3rem 0">
      No projects added yet — add them in <code>js/config.js → projects</code>.
    </p>`;
    return;
  }

  function renderProjectDetails(project) {
    if (!detailsEl) return;
    const imgHtml = project.image
      ? `<img src="${project.image}" alt="${project.name}">`
      : `🏢`;

    detailsEl.innerHTML = `
      <div class="project-detail-card__image">${imgHtml}</div>
      <div class="project-detail-card__body">
        <p class="project-card__status">${project.status}</p>
        <h3 class="project-detail-card__title">${project.name}</h3>
        <p class="project-card__location">📍 ${project.location}</p>
        <p class="project-detail-card__desc">${project.description}</p>
        <a href="contact.html" class="btn btn--solid">ENQUIRE NOW</a>
      </div>`;
  }

  el.innerHTML = SITE_CONFIG.projects.map((p, index) => {
    const imgHtml = p.image ? `<img src="${p.image}" alt="${p.name}">` : `🏢`;
    return `
      <div class="project-card reveal">
        <div class="project-card__image">${imgHtml}</div>
        <div class="project-card__body">
          <p class="project-card__status">${p.status}</p>
          <h3 class="project-card__name">${p.name}</h3>
          <p class="project-card__location">📍 ${p.location}</p>
          <p class="project-card__desc">${p.description}</p>
          <a href="#view-project" class="btn js-view-project" data-project-index="${index}">VIEW PROJECT</a>
        </div>
      </div>`;
  }).join("");

  renderProjectDetails(SITE_CONFIG.projects[0]);

  el.querySelectorAll(".js-view-project").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.projectIndex);
      const project = SITE_CONFIG.projects[idx] || SITE_CONFIG.projects[0];
      renderProjectDetails(project);
    });
  });
}

/* ================================================================
   SERVICES PAGE
   ================================================================ */
function renderServices() {
  const s = SITE_CONFIG.sectionCopy?.services;
  if (s) {
    const hEl = document.getElementById("services-header");
    if (hEl) hEl.innerHTML = `
      <p class="section-badge">${s.badge}</p>
      <h2 class="section-title">${s.title}</h2>
      <div class="divider"></div>
      <p class="section-body">${s.body}</p>`;
  }
  const el = document.getElementById("services-grid");
  if (!el) return;

  el.innerHTML = SITE_CONFIG.services.map(sv => `
    <div class="service-card reveal">
      <div class="service-card__icon">${sv.icon}</div>
      <h3 class="service-card__title">${sv.title}</h3>
      <p class="service-card__desc">${sv.desc}</p>
    </div>`).join("");
}

/* ================================================================
   GALLERY PAGE
   ================================================================ */
function renderGallery() {
  const g        = SITE_CONFIG.gallery;
  const filterEl = document.getElementById("gallery-filters");
  const gridEl   = document.getElementById("gallery-grid");
  if (!filterEl || !gridEl) return;

  filterEl.innerHTML = g.categories.map((cat, i) =>
    `<button class="gallery-filter-btn${i === 0 ? " active" : ""}" data-filter="${cat}">${cat}</button>`
  ).join("");

  function renderItems(filter) {
    const items = filter === "All" ? g.images : g.images.filter(img => img.category === filter);
    if (!items.length) {
      gridEl.innerHTML = `<p style="color:var(--color-muted);grid-column:1/-1;text-align:center;padding:3rem 0">
        No images yet — add them in <code>js/config.js → gallery.images</code>.
      </p>`;
      return;
    }
    gridEl.innerHTML = items.map(img => `
      <div class="gallery-item">
        <img src="${img.src}" alt="${img.caption || img.category}" loading="lazy">
        ${img.caption ? `<div class="gallery-item__caption">${img.caption}</div>` : ""}
      </div>`).join("");
  }

  renderItems("All");

  filterEl.addEventListener("click", e => {
    const btn = e.target.closest(".gallery-filter-btn");
    if (!btn) return;
    filterEl.querySelectorAll(".gallery-filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderItems(btn.dataset.filter);
  });
}

/* ================================================================
   CONTACT PAGE
   ================================================================ */
function renderContact() {
  const bg = document.getElementById("contact-banner-bg");
  if (bg && SITE_CONFIG.contact.bannerImage)
    bg.style.backgroundImage = `url('${SITE_CONFIG.contact.bannerImage}')`;
  renderContactInfo();
  renderContactForm();
  renderMap();
}

function renderContactInfo() {
  const c  = SITE_CONFIG.contact;
  const s  = SITE_CONFIG.social;
  const el = document.getElementById("contact-info");
  if (!el) return;

  const socialHtml = Object.entries(s)
    .filter(([, url]) => url)
    .map(([platform, url]) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${platform}">
        ${socialSvg(platform)}
      </a>`).join("");

  const hoursHtml = c.workingHours.map(h =>
    `<tr class="${h.hours === "Closed" ? "closed" : ""}">
      <td>${h.day}</td><td>${h.hours}</td>
    </tr>`).join("");

  const mapLink = "https://maps.app.goo.gl/5rBrTsTBvCojpf2K8"; // Replace with actual Google Maps link if available

  el.innerHTML = `
    <div class="contact-info__block">
      <p class="contact-info__label">Address</p>
      <a class="contact-info__address" href="${mapLink}" target="_blank" rel="noopener noreferrer" aria-label="Open address in Google Maps">
        <span aria-hidden="true">📍</span>
        <span>${c.address}</span>
      </a>
    </div>
    <div class="contact-info__block">
      <p class="contact-info__label">Contacts</p>
      <p class="contact-info__value">
        📞 <a href="tel:${c.phone.replace(/\s/g,"")}">${c.phone}</a><br>
        ✉️ <a href="mailto:${c.email}">${c.email}</a>
      </p>
    </div>
    <div class="contact-info__block">
      <p class="contact-info__label">Social Connect</p>
      <div class="contact-info__social">${socialHtml}</div>
    </div>
    <div class="contact-info__block">
      <p class="contact-info__label">Working Hours</p>
      <table class="hours-table"><tbody>${hoursHtml}</tbody></table>
    </div>`;
}

function renderContactForm() {
  const el = document.getElementById("contact-form");
  if (!el) return;

  el.innerHTML = `
    <div class="form-group">
      <label for="cf-name">Your Name *</label>
      <input type="text" id="cf-name" name="name" required placeholder="Your full name">
    </div>
    <div class="form-group">
      <label for="cf-email">Email Address *</label>
      <input type="email" id="cf-email" name="email" required placeholder="you@example.com">
    </div>
    <div class="form-group">
      <label for="cf-phone">Contact Number</label>
      <input type="tel" id="cf-phone" name="phone" placeholder="+91 XXXXX XXXXX">
    </div>
    <div class="form-group">
      <label for="cf-message">Write Message *</label>
      <textarea id="cf-message" name="message" required placeholder="Your message..."></textarea>
    </div>
    <button type="submit" class="btn btn--solid">SEND</button>`;

  el.addEventListener("submit", e => {
    e.preventDefault();

    const name = (document.getElementById("cf-name") || {}).value?.trim() || "";
    const email = (document.getElementById("cf-email") || {}).value?.trim() || "";
    const phone = (document.getElementById("cf-phone") || {}).value?.trim() || "";
    const message = (document.getElementById("cf-message") || {}).value?.trim() || "";

    if (!name || !email || !message) {
      showToast("Please fill in your name, email, and message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast("Please enter a valid email address.");
      return;
    }

    if (phone && phone.replace(/\D/g, "").length < 10) {
      showToast("Please enter a valid phone number.");
      return;
    }

    const subject = encodeURIComponent(`Enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
    showToast("Opening your email app to send the enquiry.");
    el.reset();
  });
}

function renderMap() {
  const mapEl = document.getElementById("contact-map");
  if (!mapEl) return;

  const fallbackUrl = `https://www.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.contact.address)}&output=embed`;
  const url = SITE_CONFIG.contact.mapEmbedUrl || fallbackUrl;

  if (url) {
    mapEl.innerHTML = `<iframe src="${url}" title="Location Map" allowfullscreen loading="lazy"
      style="width:100%;height:100%;border:none;"></iframe>`;
  } else {
    mapEl.innerHTML = `<p style="font-size:0.88rem">
      📍 No map URL available.
    </p>`;
  }
}

/* ================================================================
   HELPERS
   ================================================================ */
function buildSocialLinks(social) {
  if (!social) return "";
  return Object.entries(social)
    .filter(([, url]) => url)
    .map(([platform, url]) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${platform}">
        ${socialIcon(platform)}
      </a>`).join("");
}

function socialIcon(platform) {
  const icons = { facebook:"FB", instagram:"IG", twitter:"TW", linkedin:"LI", youtube:"YT" };
  return icons[platform] || platform.slice(0,2).toUpperCase();
}

function socialSvg(platform) {
  // Simple text icons — swap with <img> or SVG sprites if preferred
  const map = {
    facebook:  "FB",
    instagram: "IG",
    youtube:   "YT",
    linkedin:  "LI",
    twitter:   "TW",
  };
  return `<span style="font-size:0.7rem;font-weight:700">${map[platform] || "🔗"}</span>`;
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}
