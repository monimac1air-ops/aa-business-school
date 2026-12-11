/* =========================================================
   A & A Business School — shared site script
   ---------------------------------------------------------
   EDIT YOUR CONTACT DETAILS HERE (one place for the whole site)
   ========================================================= */
const CONFIG = {
  phoneDisplay:  "+91 99006 63690",     // primary number (shown + Call button)
  phone:         "+919900663690",
  phone2Display: "+91 94820 18500",     // second number
  phone2:        "+919482018500",
  whatsapp:      "919900663690",        // country code + number, digits only
  email:         "busyschool26@gmail.com",
  addressEn:     "Green Valley Campus, Devegowdana Koppal (Kachenahalli), near Kunti Betta, Pandavapura Taluk, Mandya District, Karnataka 571434",
  addressKn:     "ಗ್ರೀನ್ ವ್ಯಾಲಿ ಕ್ಯಾಂಪಸ್, ದೇವೇಗೌಡನ ಕೊಪ್ಪಲು (ಕಾಚೇನಹಳ್ಳಿ), ಕುಂತಿ ಬೆಟ್ಟದ ಬಳಿ, ಪಾಂಡವಪುರ ತಾಲ್ಲೂಕು, ಮಂಡ್ಯ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ 571434",
  mapEmbedUrl:   "https://maps.google.com/maps?q=12.5020471,76.6920453&z=15&output=embed",
  mapLink:       "https://maps.app.goo.gl/KspTJHy6P2JXT63J9",
  waMessageEn:   "Hello, I would like to know more about A & A Business School admissions.",
};
/* ========================================================= */

const NAV = [
  { href: "index.html",       page: "home",       en: "Home",          kn: "ಮುಖಪುಟ" },
  { href: "about.html",       page: "about",      en: "About",         kn: "ನಮ್ಮ ಬಗ್ಗೆ" },
  { href: "courses.html",     page: "courses",    en: "Courses",       kn: "ಕೋರ್ಸ್‌ಗಳು" },
  { href: "why-ca-cs.html",   page: "why",        en: "Why CA & CS",   kn: "ಏಕೆ CA & CS" },
  { href: "leadership.html",  page: "leadership", en: "Leadership",    kn: "ನಾಯಕತ್ವ" },
  { href: "campus-life.html", page: "campus",     en: "Campus Life",   kn: "ಕ್ಯಾಂಪಸ್ ಜೀವನ" },
  { href: "admissions.html",  page: "admissions", en: "Admissions",    kn: "ಪ್ರವೇಶ" },
];

const ICONS = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
};

const lang = () => (document.body.classList.contains("lang-kn") ? "kn" : "en");
const waUrl = () => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.waMessageEn)}`;
const bi = (en, kn) => `<span lang="en">${en}</span><span lang="kn">${kn}</span>`;

function logoHTML() {
  return `<a class="logo" href="index.html" aria-label="A & A Business School home">
    <img class="logo-img" src="images/logo-160.png" alt="A &amp; A Business School emblem" width="56" height="56">
    <span class="logo-text">A &amp; A Business School<small>${bi("PUC · BCom · CA · CS", "ಪಿಯುಸಿ · ಬಿಕಾಂ · CA · CS")}</small></span>
  </a>`;
}

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const current = document.body.dataset.page;
  el.className = "site-header";
  el.innerHTML = `
    <div class="container nav">
      ${logoHTML()}
      <ul class="nav-links" id="nav-links">
        ${NAV.map(n => `<li><a href="${n.href}" class="${n.page === current ? "active" : ""}">${bi(n.en, n.kn)}</a></li>`).join("")}
      </ul>
      <div class="nav-actions">
        <button class="lang-toggle" id="lang-toggle" type="button" aria-label="Switch language">
          <span lang="en">ಕನ್ನಡ</span><span lang="kn">English</span>
        </button>
        <a class="btn btn-primary nav-cta" href="admissions.html#enquire">${bi("Enquire Now", "ವಿಚಾರಿಸಿ")}</a>
        <button class="menu-btn" id="menu-btn" type="button" aria-label="Open menu">${ICONS.menu}</button>
      </div>
    </div>`;
  document.getElementById("menu-btn").addEventListener("click", () =>
    document.getElementById("nav-links").classList.toggle("open"));
  document.getElementById("lang-toggle").addEventListener("click", () =>
    setLang(lang() === "kn" ? "en" : "kn"));
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          ${logoHTML()}
          <p>${bi(
            "A residential school that starts students on their Chartered Accountancy and Company Secretary journey right after SSLC, alongside PU Board-recognised PUC Commerce.",
            "ಎಸ್ಎಸ್ಎಲ್‌ಸಿ ನಂತರ ತಕ್ಷಣವೇ, ಪಿಯು ಮಂಡಳಿ ಮಾನ್ಯತೆ ಪಡೆದ ಪಿಯುಸಿ ವಾಣಿಜ್ಯದೊಂದಿಗೆ ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆನ್ಸಿ ಮತ್ತು ಕಂಪನಿ ಸೆಕ್ರೆಟರಿ ಪಯಣವನ್ನು ಆರಂಭಿಸುವ ವಸತಿ ಸಹಿತ ಶಾಲೆ."
          )}</p>
        </div>
        <div>
          <h4>${bi("Explore", "ಅನ್ವೇಷಿಸಿ")}</h4>
          <ul>${NAV.map(n => `<li><a href="${n.href}">${bi(n.en, n.kn)}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>${bi("Contact", "ಸಂಪರ್ಕ")}</h4>
          <ul>
            <li><a data-link="call" href="#">${CONFIG.phoneDisplay}</a></li>
            <li><a data-link="call2" href="#">${CONFIG.phone2Display}</a></li>
            <li><a data-link="whatsapp" href="#">WhatsApp</a></li>
            <li><a data-link="email" href="#">${CONFIG.email}</a></li>
            <li>${bi(CONFIG.addressEn, CONFIG.addressKn)}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} A &amp; A Business School. ${bi("All rights reserved.", "ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.")}</span>
        <span>${bi("Shaping Tomorrow's Commerce Leaders Today", "ನಾಳೆಯ ವಾಣಿಜ್ಯ ನಾಯಕರನ್ನು ಇಂದೇ ರೂಪಿಸುತ್ತಿದ್ದೇವೆ")}</span>
      </div>
    </div>`;

  // Floating WhatsApp (desktop) + bottom action bar (mobile)
  const extras = document.createElement("div");
  extras.innerHTML = `
    <a class="float-wa" data-link="whatsapp" href="#" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">${ICONS.wa}</a>
    <nav class="mobile-bar" aria-label="Quick contact">
      <a class="mb-call" data-link="call" href="#">${ICONS.phone}${bi("Call", "ಕರೆ")}</a>
      <a class="mb-wa" data-link="whatsapp" href="#" target="_blank" rel="noopener">${ICONS.wa}WhatsApp</a>
      <a class="mb-visit" href="admissions.html#enquire">${ICONS.calendar}${bi("Visit", "ಭೇಟಿ")}</a>
    </nav>`;
  document.body.appendChild(extras);
}

function applyConfig() {
  document.querySelectorAll('[data-link="call"]').forEach(a => (a.href = `tel:${CONFIG.phone}`));
  document.querySelectorAll('[data-link="call2"]').forEach(a => (a.href = `tel:${CONFIG.phone2}`));
  document.querySelectorAll('[data-link="whatsapp"]').forEach(a => {
    a.href = waUrl(); a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll('[data-link="email"]').forEach(a => (a.href = `mailto:${CONFIG.email}`));
  document.querySelectorAll('[data-cfg="phone"]').forEach(e => (e.textContent = CONFIG.phoneDisplay));
  document.querySelectorAll('[data-cfg="phone2"]').forEach(e => (e.textContent = CONFIG.phone2Display));
  document.querySelectorAll('[data-cfg="email"]').forEach(e => (e.textContent = CONFIG.email));
  document.querySelectorAll('[data-cfg="address"]').forEach(e => (e.innerHTML = bi(CONFIG.addressEn, CONFIG.addressKn)));

  const map = document.getElementById("map");
  if (map && CONFIG.mapEmbedUrl) {
    map.outerHTML = `<iframe class="map-frame" src="${CONFIG.mapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Campus location"></iframe>`;
  }
  document.querySelectorAll('[data-link="map"]').forEach(a => {
    if (CONFIG.mapLink) { a.href = CONFIG.mapLink; a.target = "_blank"; a.rel = "noopener"; }
    else a.style.display = "none";
  });
}

function setLang(l) {
  document.body.classList.toggle("lang-kn", l === "kn");
  document.documentElement.lang = l === "kn" ? "kn" : "en";
  try { localStorage.setItem("aa-lang", l); } catch (_) {}
  // translate form placeholders
  document.querySelectorAll("[data-ph-en]").forEach(i => (i.placeholder = i.dataset[l === "kn" ? "phKn" : "phEn"]));
}

function initForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;
  const dateField = document.getElementById("visit-date-field");
  const sync = () => {
    const visit = form.querySelector('input[name="type"]:checked')?.value === "Campus visit";
    dateField.classList.toggle("hidden-field", !visit);
  };
  form.querySelectorAll('input[name="type"]').forEach(r => r.addEventListener("change", sync));
  sync();
  if (location.hash === "#visit") {
    const v = form.querySelector('input[value="Campus visit"]');
    if (v) { v.checked = true; sync(); }
  }
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

document.addEventListener("DOMContentLoaded", () => {
  let saved = "en";
  try { saved = localStorage.getItem("aa-lang") || "en"; } catch (_) {}
  const q = new URLSearchParams(location.search).get("lang"); // e.g. ?lang=kn
  if (q === "kn" || q === "en") saved = q;
  renderHeader();
  renderFooter();
  applyConfig();
  setLang(saved);
  initForm();
  initReveal();
});
