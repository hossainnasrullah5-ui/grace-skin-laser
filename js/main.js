/* ==========================================================================
   Clinic Main Interactive Engine (Bangladesh Edition)
   Shared Header/Footer, Smart Image Fallback, Before/After Sliders,
   Video Player (.mp4/YouTube), Infinite Reviews, 75% Star SVG & WhatsApp Booking
   ========================================================================== */

(function () {
  const C = window.CLINIC_CONFIG;
  const D = window.CLINIC_DATA;

  window.imgTag = function (filename, alt, extraClass = "") {
    const fallback = "images/placeholders/" + filename.replace(/\.(jpg|jpeg|png|webp)$/i, ".svg");
    return `<img src="images/${filename}" alt="${alt}" class="${extraClass}" onerror="this.onerror=null;this.src='${fallback}';">`;
  };

  const path = window.location.pathname.split("/").pop() || "index.html";
  const currentPage = path === "" ? "index.html" : path;

  function hydrateBrandTokens() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => (el.textContent = C.brandName));
    document.querySelectorAll("[data-brand-location]").forEach((el) => (el.textContent = C.locationShort));
    document.querySelectorAll("[data-brand-address]").forEach((el) => (el.textContent = C.address));
    document.querySelectorAll("[data-brand-phone]").forEach((el) => (el.textContent = C.phonePrimary));
    document.querySelectorAll("[data-brand-phone2]").forEach((el) => {
      if (C.phoneSecondary && C.phoneSecondary !== C.phonePrimary) {
        el.textContent = C.phoneSecondary;
      } else {
        el.style.display = "none";
      }
    });
    document.querySelectorAll("[data-brand-email]").forEach((el) => (el.textContent = C.email));
    document.querySelectorAll("[data-brand-hours]").forEach((el) => (el.textContent = C.hours));
    document.querySelectorAll("[data-brand-rating]").forEach((el) => (el.textContent = C.googleRating));
    document.querySelectorAll("[data-brand-reviews]").forEach((el) => (el.textContent = C.reviewCount));
    document.title = document.title.replace(/Sadie Aesthetics|Grace Skin and Laser/g, C.brandName);
  }

  const logoSvg = `
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="16.5" stroke="#C8A46B" stroke-width="1" opacity="0.35"/>
      <circle cx="18" cy="18" r="14.5" stroke="#C8A46B" stroke-width="1" stroke-dasharray="2 1.5" opacity="0.6"/>
      <path d="M18 6.5C18 6.5 18.5 9.5 21 12C23.5 14.5 25.5 14.5 25.5 16.5C25.5 20.5 22 23.5 18 23.5C14 23.5 10.5 20.5 10.5 16.5C10.5 14.5 12.5 14.5 15 12C17.5 9.5 18 6.5 18 6.5Z" stroke="#C8A46B" stroke-width="1.3" fill="rgba(197,117,128,0.18)"/>
      <path d="M18 9.5C18 9.5 16.5 13.5 13.5 15.5C12.5 16.2 12 17.2 12 18.5C12 21.2 14.7 22.5 18 22.5C21.3 22.5 24 21.2 24 18.5C24 17.2 23.5 16.2 22.5 15.5C19.5 13.5 18 9.5 18 9.5Z" stroke="#C8A46B" stroke-width="1.2"/>
      <path d="M18 11V23" stroke="#C8A46B" stroke-width="0.8" opacity="0.6"/>
      <path d="M11.5 16C14.5 17 18 15.5 18 15.5C18 15.5 21.5 17 24.5 16" stroke="#C8A46B" stroke-width="0.9" opacity="0.6"/>
      <path d="M18 4.5L19 5.5L18 6.5L17 5.5Z" fill="#C8A46B"/>
      <circle cx="18" cy="18.5" r="1.5" fill="#FCE8E3"/>
      <path d="M8 18L9 19L8 20L7 19Z" fill="#C8A46B" opacity="0.75"/>
      <path d="M28 18L29 19L28 20L27 19Z" fill="#C8A46B" opacity="0.75"/>
    </svg>
  `;

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;

    const faceItems = D.treatments.filter((t) => t.category === "face");
    const bodyItems = D.treatments.filter((t) => t.category === "body");
    const hairItems = D.treatments.filter((t) => t.category === "hair");
    const isActive = (p) =>
      currentPage === p || currentPage === p.replace(".html", "") ? "active" : "";

    mount.innerHTML = `
      <div class="top-strip">
        <div class="container top-strip-inner">
          <div class="top-strip-left">
            <span>📍 ${C.locationShort}</span>
            <span>🕒 ${C.hoursShort}</span>
          </div>
          <div class="top-strip-right">
            <a href="tel:${C.phonePrimary.replace(/\s+/g, '')}">📞 ${C.phonePrimary}</a>
            <a href="mailto:${C.email}">✉️ ${C.email}</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="mainHeader">
        <div class="container nav-wrap">
          <a href="index.html" class="brand-logo" aria-label="${C.brandName} Home">
            <div class="brand-mark">${logoSvg}</div>
            <div class="brand-text-wrap">
              <span class="brand-name">${C.brandName}</span>
              <span class="brand-sub">${C.brandTagline}</span>
            </div>
          </a>

          <nav class="nav-menu" aria-label="Primary Navigation">
            <div class="nav-item"><a href="index.html" class="nav-link ${isActive('index.html')}">Home</a></div>
            <div class="nav-item"><a href="about.html" class="nav-link ${isActive('about.html')}">About</a></div>
            <div class="nav-item">
              <a href="treatments.html" class="nav-link ${isActive('treatments.html')}">Treatments <span style="font-size:0.7rem;">▾</span></a>
              <div class="dropdown-menu">
                <div class="dropdown-item">
                  <a href="treatments.html#face-care" class="dropdown-link">Face Care <span>›</span></a>
                  <div class="sub-dropdown">
                    ${faceItems.map((t) => `<a href="treatments.html#face-care" data-open-treatment="${t.id}">${t.name}</a>`).join("")}
                  </div>
                </div>
                <div class="dropdown-item">
                  <a href="treatments.html#body-care" class="dropdown-link">Body &amp; Skin Care <span>›</span></a>
                  <div class="sub-dropdown">
                    ${bodyItems.map((t) => `<a href="treatments.html#body-care" data-open-treatment="${t.id}">${t.name}</a>`).join("")}
                  </div>
                </div>
                <div class="dropdown-item">
                  <a href="treatments.html#hair-care" class="dropdown-link">Hair Care <span>›</span></a>
                  <div class="sub-dropdown">
                    ${hairItems.map((t) => `<a href="treatments.html#hair-care" data-open-treatment="${t.id}">${t.name}</a>`).join("")}
                  </div>
                </div>
              </div>
            </div>
            <div class="nav-item"><a href="blog.html" class="nav-link ${isActive('blog.html')}">Blog</a></div>
            <div class="nav-item"><a href="contact.html" class="nav-link ${isActive('contact.html')}">Contact</a></div>
          </nav>

          <button class="nav-cta-btn" data-open-booking="General Consultation">Book an Appointment</button>

          <button class="mobile-toggle" id="mobileMenuOpen" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer">
        <div class="mobile-drawer-panel">
          <div class="mobile-drawer-head">
            <span class="brand-name" style="font-size:1.3rem;">${C.brandName}</span>
            <button class="mobile-close" id="mobileMenuClose" aria-label="Close menu">&times;</button>
          </div>
          <div class="mobile-nav-links">
            <a href="index.html" class="${isActive('index.html')}">Home</a>
            <a href="about.html" class="${isActive('about.html')}">About Us</a>
            <a href="treatments.html" class="${isActive('treatments.html')}">All Treatments</a>
            <a href="treatments.html#face-care" style="padding-left:26px;font-size:0.9rem;opacity:0.85;">• Face Care</a>
            <a href="treatments.html#body-care" style="padding-left:26px;font-size:0.9rem;opacity:0.85;">• Body &amp; Skin Care</a>
            <a href="treatments.html#hair-care" style="padding-left:26px;font-size:0.9rem;opacity:0.85;">• Hair Care</a>
            <a href="blog.html" class="${isActive('blog.html')}">Skincare Blog</a>
            <a href="contact.html" class="${isActive('contact.html')}">Contact &amp; Location</a>
          </div>
          <button class="btn btn-rose" style="width:100%;margin-top:8px;" data-open-booking="General Consultation">Book an Appointment</button>
          <div style="margin-top:auto;font-size:0.84rem;color:rgba(255,255,255,0.72);padding-top:18px;border-top:1px solid rgba(255,255,255,0.12);">
            <p style="margin-bottom:6px;">📞 ${C.phonePrimary}</p>
            <p>📍 ${C.locationShort}</p>
          </div>
        </div>
      </div>
    `;

    const drawer = document.getElementById("mobileDrawer");
    document.getElementById("mobileMenuOpen").addEventListener("click", () => drawer.classList.add("open"));
    document.getElementById("mobileMenuClose").addEventListener("click", () => drawer.classList.remove("open"));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.classList.remove("open");
    });

    window.addEventListener("scroll", () => {
      const hdr = document.getElementById("mainHeader");
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 24);
    });
  }

  function renderFooterAndModals() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;

    const showCta = mount.dataset.hideCta !== "true";
    const showMap = mount.dataset.hideMap !== "true";
    const hasSecondPhone = C.phoneSecondary && C.phoneSecondary !== C.phonePrimary;

    mount.innerHTML = `
      ${showCta ? `
      <section class="cta-strip">
        <div class="container cta-strip-inner">
          <div>
            <h2>Schedule Your Private Consultation Today</h2>
            <p>Meet our certified dermatologists in ${C.locationShort} for a personalized, safe treatment plan.</p>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button class="btn btn-white" data-open-booking="Dermatologist Consultation">Book an Appointment</button>
            <a class="btn btn-rose" href="https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent('Assalamu Alaikum ' + C.brandName + ', I would like to inquire about a consultation.')}" target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
      ` : ""}

      ${showMap ? `
      <section class="map-section" aria-label="Clinic Location Map">
        <iframe src="${C.mapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${C.brandName} Location"></iframe>
      </section>
      ` : ""}

      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-about">
              <a href="index.html" class="brand-logo">
                <div class="brand-mark">${logoSvg}</div>
                <div class="brand-text-wrap">
                  <span class="brand-name">${C.brandName}</span>
                  <span class="brand-sub">${C.brandTagline}</span>
                </div>
              </a>
              <p>${C.brandName} combines certified dermatology, FDA-approved laser technology, and warm personalized care in ${C.locationShort}—delivering natural, confident results.</p>
              <div class="footer-socials">
                <a href="${C.facebookUrl}" target="_blank" rel="noopener" aria-label="Facebook" style="display:inline-flex;align-items:center;justify-content:center;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                  </svg>
                </a>
                <a href="${C.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram" style="display:inline-flex;align-items:center;justify-content:center;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                  </svg>
                </a>
                <a href="${C.youtubeUrl}" target="_blank" rel="noopener" aria-label="YouTube" style="display:inline-flex;align-items:center;justify-content:center;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.516 0 9.387-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Contact Clinic</h4>
              <ul class="footer-contact-list">
                <li><span>📍</span><span>${C.address}</span></li>
                <li><span>📞</span><span>${C.phonePrimary}</span></li>
                ${hasSecondPhone ? `<li><span>📱</span><span>${C.phoneSecondary}</span></li>` : ""}
                <li><span>✉️</span><span>${C.email}</span></li>
                <li><span>🕒</span><span>${C.hoursShort}</span></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Quick Links</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Clinic</a></li>
                <li><a href="treatments.html">All Treatments</a></li>
                <li><a href="blog.html">Skincare Journal</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Treatments</h4>
              <ul class="footer-links">
                <li><a href="treatments.html#face-care">Face Care &amp; Lasers</a></li>
                <li><a href="treatments.html#body-care">Body &amp; Skin Care</a></li>
                <li><a href="treatments.html#hair-care">Hair PRP &amp; GFC</a></li>
                <li><a href="#" data-open-booking="Skin Assessment">Free Skin Guidance</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${C.brandName}. All Rights Reserved.</span>
            <span>Crafted with clinical care • Designed by <a href="contact.html">${C.developerCredit}</a></span>
          </div>
        </div>
      </footer>

      <div class="floating-stack">
        <button class="float-top-btn" id="scrollTopBtn" aria-label="Back to top">↑</button>
        <button class="float-wa-btn" id="quickChatToggle" aria-label="Quick Clinic Assistant" title="Quick Chat">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.03 2C6.5 2 2 6.49 2 12c0 1.98.58 3.83 1.58 5.39L2 22l4.75-1.53A9.96 9.96 0 0 0 12.03 22C17.56 22 22 17.51 22 12S17.56 2 12.03 2zm5.82 14.13c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.14.11-1.84-.12-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.88-4.26-5.03-4.46-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.11 1.33 2.41 1.48.3.15.47.13.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.13.07.72-.17 1.4z"/>
          </svg>
        </button>

        <div class="quick-chat-box" id="quickChatBox">
          <div class="qc-head">
            <div>
              <h4>${C.brandName}</h4>
              <small>● Online • Instant WhatsApp Desk</small>
            </div>
            <button class="qc-close" id="quickChatClose">&times;</button>
          </div>
          <div class="qc-body">
            <div class="qc-msg">Assalamu Alaikum! How can our dermatology desk help you today?</div>
            <button class="qc-opt" data-qc-msg="Assalamu Alaikum! I want to book a Dermatologist Consultation.">📅 Book an Appointment</button>
            <button class="qc-opt" data-qc-msg="Assalamu Alaikum! Could you please share treatment pricing and packages?">💎 Treatment Pricing &amp; Offers</button>
            <button class="qc-opt" data-qc-msg="Assalamu Alaikum! Please share your exact clinic location and visiting hours.">📍 Location &amp; Visiting Hours</button>
          </div>
        </div>
      </div>

      <div class="modal-backdrop" id="bookingModal" role="dialog" aria-modal="true" aria-labelledby="bookingModalTitle">
        <div class="modal-box">
          <button class="modal-close" data-close-modal>&times;</button>
          <span class="eyebrow">Instant Appointment</span>
          <h3 class="modal-title" id="bookingModalTitle">Book Your Consultation</h3>
          <p class="modal-subtitle">Fill out your details below—your slot request opens directly in WhatsApp for instant confirmation.</p>
          <form id="bookingForm">
            <div class="form-grid-2">
              <div class="form-group">
                <label for="bkName">Full Name *</label>
                <input type="text" id="bkName" class="form-control" placeholder="Your name" required>
              </div>
              <div class="form-group">
                <label for="bkPhone">Mobile Number *</label>
                <input type="tel" id="bkPhone" class="form-control" placeholder="017XX-XXXXXX" required>
              </div>
            </div>
            <div class="form-group">
              <label for="bkTreatment">Select Treatment *</label>
              <select id="bkTreatment" class="form-control" required>
                <option value="General Dermatologist Consultation">General Dermatologist Consultation</option>
                ${D.treatments.map((t) => `<option value="${t.name}">${t.name}</option>`).join("")}
              </select>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label for="bkDate">Preferred Date *</label>
                <input type="date" id="bkDate" class="form-control" required>
              </div>
              <div class="form-group">
                <label for="bkSlot">Preferred Time</label>
                <select id="bkSlot" class="form-control">
                  <option value="Morning (11:00 AM – 2:00 PM)">Morning (11:00 AM – 2:00 PM)</option>
                  <option value="Afternoon (2:00 PM – 5:30 PM)">Afternoon (2:00 PM – 5:30 PM)</option>
                  <option value="Evening (5:30 PM – 8:30 PM)">Evening (5:30 PM – 8:30 PM)</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label for="bkNotes">Skin/Hair Concern (Optional)</label>
              <input type="text" id="bkNotes" class="form-control" placeholder="e.g., Acne scars, bridal glow, hair fall...">
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Confirm Appointment via WhatsApp →</button>
          </form>
        </div>
      </div>

      <div class="modal-backdrop" id="treatmentModal" role="dialog" aria-modal="true">
        <div class="modal-box modal-lg" id="treatmentModalBody"></div>
      </div>

      <div class="modal-backdrop" id="articleModal" role="dialog" aria-modal="true">
        <div class="modal-box modal-lg" id="articleModalBody"></div>
      </div>

      <div class="modal-backdrop" id="videoModal" role="dialog" aria-modal="true">
        <div class="modal-box modal-lg" id="videoModalBody"></div>
      </div>

      <div class="toast" id="toastMsg"></div>
    `;

    const topBtn = document.getElementById("scrollTopBtn");
    window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 420));
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const qcBox = document.getElementById("quickChatBox");
    document.getElementById("quickChatToggle").addEventListener("click", () => qcBox.classList.toggle("open"));
    document.getElementById("quickChatClose").addEventListener("click", () => qcBox.classList.remove("open"));
    qcBox.querySelectorAll("[data-qc-msg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.open(`https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(btn.dataset.qcMsg)}`, "_blank", "noopener");
        qcBox.classList.remove("open");
      });
    });

    const dateInput = document.getElementById("bkDate");
    function setDefaultDate() {
      if (!dateInput) return;
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.value = tomorrow.toISOString().split("T")[0];
      dateInput.min = new Date().toISOString().split("T")[0];
    }
    setDefaultDate();

    document.getElementById("bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bkName").value.trim();
      const phone = document.getElementById("bkPhone").value.trim();
      const treatment = document.getElementById("bkTreatment").value;
      const date = document.getElementById("bkDate").value;
      const slot = document.getElementById("bkSlot").value;
      const notes = document.getElementById("bkNotes").value.trim();

      const msg =
        `Assalamu Alaikum ${C.brandName}!\n` +
        `I would like to book an appointment:\n\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Treatment: ${treatment}\n` +
        `• Preferred Date: ${date}\n` +
        `• Preferred Slot: ${slot}` +
        (notes ? `\n• Notes: ${notes}` : "");

      window.open(`https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      closeAllModals();
      showToast("Opening WhatsApp to confirm your appointment!");
      e.target.reset();
      setDefaultDate();
    });
  }

  window.showToast = function (text) {
    const t = document.getElementById("toastMsg");
    if (!t) return;
    t.textContent = text;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 3400);
  };

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    const vidBody = document.getElementById("videoModalBody");
    if (vidBody) vidBody.innerHTML = "";
    document.body.style.overflow = "";
  }

  window.openBookingModal = function (preselect) {
    closeAllModals();
    const modal = document.getElementById("bookingModal");
    const select = document.getElementById("bkTreatment");
    if (preselect && select) {
      const match = Array.from(select.options).find((o) => o.value.toLowerCase().includes(preselect.toLowerCase()));
      if (match) select.value = match.value;
    }
    if (modal) {
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  };

  window.openTreatmentModal = function (id) {
    const t = D.treatments.find((item) => item.id === id);
    if (!t) return;
    closeAllModals();
    const box = document.getElementById("treatmentModalBody");
    box.innerHTML = `
      <button class="modal-close" data-close-modal>&times;</button>
      <span class="eyebrow">${t.categoryLabel}</span>
      <h3 class="modal-title">${t.name}</h3>
      <p class="modal-subtitle">${t.shortDesc}</p>
      <div style="border-radius:18px;overflow:hidden;max-height:260px;margin-bottom:18px;">
        ${imgTag(t.image, t.name)}
      </div>
      <div class="detail-meta-grid">
        <div class="detail-meta-pill"><small>Duration</small><strong>${t.duration}</strong></div>
        <div class="detail-meta-pill"><small>Recommended</small><strong>${t.sessions}</strong></div>
        <div class="detail-meta-pill"><small>Recovery</small><strong>${t.downtime}</strong></div>
      </div>
      <h4 style="font-family:var(--font-serif);font-size:1.35rem;color:var(--emerald-deep);margin-top:8px;">Key Clinical Benefits</h4>
      <ul class="detail-benefits">
        ${t.benefits.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button class="btn btn-primary" data-open-booking="${t.name}">Book ${t.name}</button>
        <button class="btn btn-outline" data-close-modal>Close</button>
      </div>
    `;
    document.getElementById("treatmentModal").classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.openArticleModal = function (id) {
    const art = D.blogs.find((b) => b.id === id);
    if (!art) return;
    closeAllModals();
    const box = document.getElementById("articleModalBody");
    box.innerHTML = `
      <button class="modal-close" data-close-modal>&times;</button>
      <div class="blog-meta" style="margin-bottom:10px;">
        <span class="blog-cat">${art.category}</span>
        <span>${art.date}</span>
        <span>• ${art.readTime}</span>
      </div>
      <h3 class="modal-title" style="font-size:2.1rem;margin-bottom:18px;">${art.title}</h3>
      <div style="border-radius:18px;overflow:hidden;max-height:290px;margin-bottom:22px;">
        ${imgTag(art.image, art.title)}
      </div>
      <div class="article-body">
        ${art.content.map((p) => `<p>${p}</p>`).join("")}
      </div>
      <div style="margin-top:26px;padding-top:20px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <span style="font-size:0.88rem;color:var(--text-muted);">Have questions about this treatment?</span>
        <button class="btn btn-primary btn-sm" data-open-booking="Dermatologist Consultation">Consult Our Specialist</button>
      </div>
    `;
    document.getElementById("articleModal").classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.openVideoModal = function (title, subtitle, videoUrl, posterImg) {
    closeAllModals();
    const box = document.getElementById("videoModalBody");
    let mediaHtml = "";

    const isClinicTour = /\b(inside|clinic|tour)\b/i.test(title);
    const isLaserGuide = /\b(safety|guide|explained|safer)\b/i.test(title);

    const modalEyebrow = isClinicTour ? "Clinic Tour" : "Clinical Showcase";
    const footerNote = isClinicTour
      ? `Private suites in ${C.locationShort} • Dermatologist-led care`
      : `Performed by certified dermatologists in ${C.locationShort}`;
    const ctaLabel = isClinicTour
      ? "Book Your Visit"
      : isLaserGuide
        ? "Book a Consultation"
        : "Book This Treatment";
    const bookingTarget = /hydrafacial/i.test(title)
      ? "HydraFacial MD"
      : isClinicTour || isLaserGuide
        ? "General Dermatologist Consultation"
        : title;

    if (videoUrl && /\.(mp4|webm|ogg)$/i.test(videoUrl)) {
      mediaHtml = `
        <div style="border-radius:18px;overflow:hidden;background:#07241E;margin-bottom:20px;">
          <video controls autoplay playsinline style="width:100%;max-height:420px;display:block;object-fit:contain;background:#07241E;" ${posterImg ? `poster="images/${posterImg}"` : ""}>
            <source src="${videoUrl}" type="video/mp4">
            Your browser does not support video playback.
          </video>
        </div>
      `;
    } else if (videoUrl && /youtube\.com|youtu\.be|vimeo\.com/i.test(videoUrl)) {
      mediaHtml = `
        <div style="position:relative;padding-bottom:56.25%;height:0;border-radius:18px;overflow:hidden;background:#07241E;margin-bottom:20px;">
          <iframe src="${videoUrl}" title="${title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe>
        </div>
      `;
    } else {
      const previewImg = posterImg || "welcome-clinic.jpg";
      mediaHtml = `
        <div style="position:relative;border-radius:18px;overflow:hidden;background:#07241E;margin-bottom:20px;">
          <div style="max-height:310px;overflow:hidden;opacity:0.42;">
            ${imgTag(previewImg, title)}
          </div>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;color:#FFF;background:linear-gradient(180deg,rgba(7,36,30,0.45),rgba(7,36,30,0.88));">
            <span style="font-size:0.75rem;letter-spacing:0.14em;text-transform:uppercase;color:#C8A46B;margin-bottom:8px;">Dermatologist-Led Care • ${C.locationShort}</span>
            <h4 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:10px;">Inside Our Private Treatment Suite</h4>
            <p style="font-size:0.9rem;color:rgba(255,255,255,0.86);max-width:470px;margin:0 auto 20px;">Every procedure is performed in a sterile suite using FDA-approved technology and personalized aftercare guidance.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button class="btn btn-rose btn-sm" data-open-booking="${bookingTarget}">${ctaLabel}</button>
              <a class="btn btn-white btn-sm" href="https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent('Assalamu Alaikum ' + C.brandName + ', could you share more details about ' + title + '?')}" target="_blank" rel="noopener">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      `;
    }

    box.innerHTML = `
      <button class="modal-close" data-close-modal>&times;</button>
      <span class="eyebrow">${modalEyebrow}</span>
      <h3 class="modal-title">${title}</h3>
      <p class="modal-subtitle">${subtitle}</p>
      ${mediaHtml}
      ${videoUrl ? `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <span style="font-size:0.86rem;color:var(--text-muted);">${footerNote}</span>
        <button class="btn btn-primary btn-sm" data-open-booking="${bookingTarget}">${ctaLabel}</button>
      </div>` : ""}
    `;
    document.getElementById("videoModal").classList.add("open");
    document.body.style.overflow = "hidden";
  };

  function bindGlobalEvents() {
    document.addEventListener("click", (e) => {
      const bookBtn = e.target.closest("[data-open-booking]");
      if (bookBtn) {
        e.preventDefault();
        openBookingModal(bookBtn.dataset.openBooking);
        const drawer = document.getElementById("mobileDrawer");
        if (drawer) drawer.classList.remove("open");
        return;
      }

      const trBtn = e.target.closest("[data-open-treatment]");
      if (trBtn) {
        if (currentPage === "treatments.html" || currentPage === "treatments" || currentPage === "index.html") {
          e.preventDefault();
          openTreatmentModal(trBtn.dataset.openTreatment);
        }
        return;
      }

      const artBtn = e.target.closest("[data-open-article]");
      if (artBtn) {
        e.preventDefault();
        openArticleModal(artBtn.dataset.openArticle);
        return;
      }

      const vidBtn = e.target.closest("[data-open-video]");
      if (vidBtn) {
        e.preventDefault();
        openVideoModal(
          vidBtn.dataset.openVideo,
          vidBtn.dataset.videoSub || "Inside our dermatology suite",
          vidBtn.dataset.videoUrl || "",
          vidBtn.dataset.videoPoster || ""
        );
        return;
      }

      if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) {
        closeAllModals();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });
  }

  window.initBeforeAfterSliders = function () {
    document.querySelectorAll(".ba-slider").forEach((slider) => {
      const afterWrap = slider.querySelector(".ba-after-wrap");
      const afterImg = afterWrap.querySelector("img");
      const handle = slider.querySelector(".ba-handle");
      let dragging = false;

      function syncImgWidth() {
        if (slider.offsetWidth > 0) {
          afterImg.style.width = slider.offsetWidth + "px";
        }
      }
      syncImgWidth();
      afterImg.addEventListener("load", syncImgWidth);
      setTimeout(syncImgWidth, 150);
      window.addEventListener("resize", syncImgWidth);

      function updatePos(clientX) {
        const rect = slider.getBoundingClientRect();
        let pct = ((clientX - rect.left) / rect.width) * 100;
        pct = Math.max(6, Math.min(94, pct));
        afterWrap.style.width = pct + "%";
        handle.style.left = pct + "%";
      }

      slider.addEventListener("mousedown", (e) => { dragging = true; updatePos(e.clientX); });
      window.addEventListener("mousemove", (e) => { if (dragging) updatePos(e.clientX); });
      window.addEventListener("mouseup", () => { dragging = false; });

      slider.addEventListener("touchstart", (e) => { dragging = true; updatePos(e.touches[0].clientX); }, { passive: true });
      slider.addEventListener("touchmove", (e) => { if (dragging) updatePos(e.touches[0].clientX); }, { passive: true });
      window.addEventListener("touchend", () => { dragging = false; });
    });
  };

  window.renderReviewsInto = function (containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const reviewLabel = /^\d/.test(C.reviewCount)
      ? `from <strong>${C.reviewCount}</strong> reviews`
      : `on <strong>${C.reviewCount}</strong>`;

    function buildStarsSvg(rating, size, gradId) {
      const full = Math.floor(rating);
      const hasHalf = rating - full > 0;
      let html = "";
      for (let i = 1; i <= 5; i++) {
        let fill = "#DCE1DF";
        if (i <= full) {
          fill = "#F4B400";
        } else if (i === full + 1 && hasHalf) {
          fill = `url(#${gradId})`;
        }
        html += `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="display:inline-block;flex-shrink:0;">
          ${i === full + 1 && hasHalf ? `<defs><linearGradient id="${gradId}"><stop offset="75%" stop-color="#F4B400"/><stop offset="75%" stop-color="#DCE1DF"/></linearGradient></defs>` : ""}
          <path fill="${fill}" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>`;
      }
      return html;
    }

    const avgRating = parseFloat(C.googleRating) || 4.9;

    el.innerHTML = `
      <div class="reviews-layout">
        <div class="google-summary-card">
          <div class="label">EXCELLENT</div>
          <div class="stars-row" style="display:flex;justify-content:center;gap:3px;">${buildStarsSvg(avgRating, 21, `${containerId}-avg-half`)}</div>
          <div class="count">Rated <strong>${C.googleRating}/5</strong> ${reviewLabel}</div>
          <div class="google-wordmark">
            <span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span>
          </div>
        </div>
        <div class="reviews-track-wrap">
          <div class="reviews-grid" id="${containerId}-track">
            ${D.reviews.map((r, idx) => `
              <article class="review-card">
                <div>
                  <div class="review-top">
                    <div class="reviewer-meta">
                      <div class="reviewer-avatar" style="overflow:hidden;padding:0;${r.avatarBg ? `background:${r.avatarBg};` : ""}${r.avatarColor ? `color:${r.avatarColor};` : ""}font-size:1.15rem;font-weight:600;">
                        ${r.avatar ? `<img src="images/${r.avatar}" alt="${r.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.textContent='${r.initials}';">` : r.initials}
                      </div>
                      <div>
                        <div class="reviewer-name">${r.name}</div>
                        <div class="reviewer-date">${r.date}</div>
                      </div>
                    </div>
                    <span style="font-weight:800;font-size:1.05rem;color:#4285F4;">G</span>
                  </div>
                  <div class="review-stars">
                    <span style="display:inline-flex;align-items:center;gap:2px;">${buildStarsSvg(r.rating || 5, 16, `${containerId}-rev-${idx}`)}</span>
                    <span class="verified-check">✓</span>
                  </div>
                  <p class="review-text">${r.text}</p>
                </div>
              </article>
            `).join("")}
          </div>
          <div class="carousel-controls">
            <button class="carousel-btn" data-rev-prev="${containerId}-track" aria-label="Previous review">←</button>
            <button class="carousel-btn" data-rev-next="${containerId}-track" aria-label="Next review">→</button>
          </div>
        </div>
      </div>
    `;

    const track = document.getElementById(`${containerId}-track`);
    const prevBtn = el.querySelector(`[data-rev-prev]`);
    const nextBtn = el.querySelector(`[data-rev-next]`);

    function getStep() {
      const card = track.querySelector(".review-card");
      return card ? card.offsetWidth + 20 : 340;
    }

    prevBtn.addEventListener("click", () => {
      if (track.scrollLeft <= 10) {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        track.scrollBy({ left: -getStep(), behavior: "smooth" });
      }
    });

    nextBtn.addEventListener("click", () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 10) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: getStep(), behavior: "smooth" });
      }
    });
  };

  window.renderDoctorsInto = function (containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = D.doctors.map((doc) => `
      <article class="doctor-card reveal">
        <div class="doctor-img-wrap">
          ${imgTag(doc.image, doc.name)}
          <span class="doctor-tag">${doc.role}</span>
        </div>
        <div class="doctor-body">
          <h3>${doc.name}</h3>
          <div class="doctor-degree">${doc.degree}</div>
          <p class="doctor-bio">${doc.bio}</p>
          <div class="doctor-hours">
            <span>🕒 ${doc.hours}</span>
            <button style="color:var(--rose-deep);font-weight:700;font-size:0.84rem;" data-open-booking="Consultation with ${doc.name}">Book →</button>
          </div>
        </div>
      </article>
    `).join("");
  };

  function initScrollEffects() {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || "+";
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target.toLocaleString() + suffix;
            clearInterval(timer);
          } else {
            el.textContent = current.toLocaleString() + suffix;
          }
        }, 28);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });

    document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooterAndModals();
    hydrateBrandTokens();
    bindGlobalEvents();
    setTimeout(initScrollEffects, 60);
  });
})();

/* Ambient Blur Backdrop for Treatment & Article Modal Images */
(function () {
  function applyAmbientBackdrop(modalBodyId) {
    const body = document.getElementById(modalBodyId);
    if (!body) return;
    const img = body.querySelector("img");
    if (!img || !img.parentElement) return;
    const wrap = img.parentElement;
    wrap.classList.add("modal-ambient-frame");
    img.classList.add("modal-ambient-fg");
    const bg = img.cloneNode(true);
    bg.className = "modal-ambient-bg";
    bg.alt = "";
    bg.setAttribute("aria-hidden", "true");
    wrap.insertBefore(bg, img);
  }

  ["openTreatmentModal", "openArticleModal"].forEach((fnName) => {
    const orig = window[fnName];
    if (typeof orig !== "function") return;
    window[fnName] = function () {
      orig.apply(this, arguments);
      applyAmbientBackdrop(fnName === "openTreatmentModal" ? "treatmentModalBody" : "articleModalBody");
    };
  });
})();

/* Auto-inject Clinic Lotus Favicon across all pages */
(function () {
  const link = document.querySelector("link[rel~='icon']") || document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#0B362E"/><circle cx="18" cy="18" r="14.5" fill="none" stroke="#C8A46B" stroke-width="1.1" stroke-dasharray="2 1.5" opacity="0.7"/><path d="M18 6.5C18 6.5 18.5 9.5 21 12C23.5 14.5 25.5 14.5 25.5 16.5C25.5 20.5 22 23.5 18 23.5C14 23.5 10.5 20.5 10.5 16.5C10.5 14.5 12.5 14.5 15 12C17.5 9.5 18 6.5 18 6.5Z" stroke="#C8A46B" stroke-width="1.4" fill="rgba(197,117,128,0.28)"/><circle cx="18" cy="18.5" r="1.8" fill="#FCE8E3"/></svg>`);
  document.head.appendChild(link);
})();
