(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // State & Default Demo Placeholders
  // ---------------------------------------------------------------------------
  const DEFAULT_BRAND = {
    shopName: "YourShopName",
    ownerName: "YourName",
    city: "Example City",
    phone: "(555) 012-3456",
    email: "hello@example.com",
    address: "123 Example Street, Example City",
  };

  let brandState = { ...DEFAULT_BRAND };
  let appliedCoupon = null;
  let heroUrgency = "Standard";
  let selectedArea = "Downtown Example";
  let selectedEstId = "drain";

  const SERVICE_DETAILS = {
    emergency: {
      eyebrow: "24/7 Emergency Dispatch",
      title: "24/7 Emergency Plumbing",
      desc: "Immediate response for burst pipes, major leaks, overflowing toilets, and sudden water shutoffs across Example neighborhoods.",
      price: "$150 – $450 (Demo Range)",
      time: "45 – 60 min arrival",
      bookName: "24/7 Emergency Leak / Burst Pipe",
      urgency: "Emergency",
      checklist: [
        "Rapid main water shutoff & pressure stabilization",
        "Burst copper, PEX, or PVC pipe clamp & repair",
        "Overflow containment & urgent backup clearing",
        "Upfront emergency flat-rate approval before work",
      ],
    },
    drains: {
      eyebrow: "Drains & Hydro Jetting",
      title: "Drain Cleaning & Hydro Jetting",
      desc: "High-powered drain snaking and hydro jetting to clear grease, soap buildup, hair, and tree roots safely.",
      price: "$95 – $350 (Demo Range)",
      time: "45 – 90 mins",
      bookName: "Drain Cleaning & Clogs",
      urgency: "Same-Day",
      checklist: [
        "Kitchen sink, tub, shower & floor drain clearing",
        "High-pressure hydro jetting for heavy grease buildup",
        "Flow test and trap inspection after clearing",
        "Clean work area & protective drop cloths",
      ],
    },
    heaters: {
      eyebrow: "Hot Water Systems",
      title: "Water Heater Repair & Install",
      desc: "Complete diagnostics, repairs, and replacements for gas, electric, and tankless water heaters.",
      price: "$180 – $1,650 (Demo Range)",
      time: "1 – 4 hours",
      bookName: "Water Heater Repair or Install",
      urgency: "Same-Day",
      checklist: [
        "Pilot light, thermocouple & heating element testing",
        "Sediment tank flush & anode rod check",
        "Same-day tank or tankless unit installation",
        "Old unit haul-away & safety pressure valve check",
      ],
    },
    leaks: {
      eyebrow: "Non-Invasive Diagnostics",
      title: "Electronic Leak Detection",
      desc: "Pinpoint hidden slab, wall, and yard water leaks accurately before opening drywall or concrete.",
      price: "$125 – $325 (Demo Range)",
      time: "60 – 90 mins",
      bookName: "Electronic Leak Detection",
      urgency: "Same-Day",
      checklist: [
        "Acoustic & thermal moisture scanning",
        "Water meter & static pressure isolation test",
        "Exact mark-out to minimize repair footprint",
        "Written diagnostic report & repair options",
      ],
    },
    sewer: {
      eyebrow: "HD Sewer Video",
      title: "Sewer Camera & Main Line Repair",
      desc: "Real-time fiber-optic sewer line inspection to locate root intrusion, offsets, or bellies in your main drain.",
      price: "$150 – $890 (Demo Range)",
      time: "1 – 2 hours",
      bookName: "Sewer Camera Inspection",
      urgency: "Standard",
      checklist: [
        "HD color camera feed from house to city main",
        "Electronic sonde depth & surface marking",
        "Root cutting or trenchless repair options",
        "Clear explanation of pipe health & next steps",
      ],
    },
    repiping: {
      eyebrow: "Upgrades & Installations",
      title: "Repiping, Fixtures & Gas Lines",
      desc: "Upgrade aging galvanized pipes to copper or PEX, replace faucets and toilets, or add shutoff & gas valves.",
      price: "$135 – $650+ (Demo Range)",
      time: "1 – 2 hours+",
      bookName: "Fixture, Faucet & Toilet Repair",
      urgency: "Standard",
      checklist: [
        "Copper Type-L & PEX-A repiping upgrades",
        "Faucet, toilet, sink & garbage disposal install",
        "Main pressure regulator (PRV) replacement",
        "Code-compliant leak & pressure verification",
      ],
    },
  };

  const ESTIMATOR_CATALOG = {
    drain: {
      label: "Clogged Drain / Sink",
      bookName: "Drain Cleaning & Clogs",
      min: 95,
      max: 195,
      time: "45 – 75 mins",
      summary: "Includes standard drain snake setup, flow test, and cleanup.",
    },
    leak: {
      label: "Hidden Water / Slab Leak",
      bookName: "Electronic Leak Detection",
      min: 125,
      max: 325,
      time: "60 – 90 mins",
      summary: "Includes acoustic & thermal leak pinpointing and pressure check.",
    },
    heater: {
      label: "Water Heater Repair",
      bookName: "Water Heater Repair or Install",
      min: 180,
      max: 420,
      time: "60 – 120 mins",
      summary: "Includes diagnostic inspection, part/valve test, and safety check.",
    },
    sewer: {
      label: "Sewer Camera Inspection",
      bookName: "Sewer Camera Inspection",
      min: 150,
      max: 275,
      time: "60 – 90 mins",
      summary: "Includes HD video line scan and surface locating.",
    },
    fixture: {
      label: "Toilet / Faucet / Valve",
      bookName: "Fixture, Faucet & Toilet Repair",
      min: 135,
      max: 280,
      time: "45 – 90 mins",
      summary: "Includes hardware seal, supply line check, and leak test.",
    },
    burst: {
      label: "Burst Pipe Shutoff & Fix",
      bookName: "24/7 Emergency Leak / Burst Pipe",
      min: 195,
      max: 460,
      time: "60 – 120 mins",
      summary: "Includes urgent shutoff, section replacement, and pressure verification.",
    },
  };

  // ---------------------------------------------------------------------------
  // Helpers: Toast, Clipboard, Modals, Brand Binding
  // ---------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function renderMetaLines(container, rows) {
    if (!container) return;
    container.textContent = "";
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = `${label}:`;
      row.appendChild(strong);
      row.appendChild(document.createTextNode(` ${value}`));
      container.appendChild(row);
    });
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(`Copied ${label}: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  function applyBrandBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (key && brandState[key]) {
        el.textContent = brandState[key];
      }
    });

    const telLink = document.getElementById("call-tel-link");
    if (telLink) {
      const digits = brandState.phone.replace(/[^\d+]/g, "") || "5550123456";
      telLink.setAttribute("href", `tel:${digits}`);
    }

    document.title = `${brandState.shopName} — 24/7 Plumbing & Rooter Services (Demo Website)`;
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = modal.querySelector("input, select, button.btn");
    if (firstInput) firstInput.focus();
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.hidden = true;
    });
    const drawer = document.getElementById("mobile-drawer");
    if (drawer) drawer.hidden = true;
    const menuBtn = document.getElementById("mobile-menu-open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeAllModals();
    });
  });

  document.querySelectorAll(".js-close-modal").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllModals();
  });

  // ---------------------------------------------------------------------------
  // Demo Banner & Brand Customizer
  // ---------------------------------------------------------------------------
  const demoBar = document.getElementById("demo-bar");
  const dismissDemoBtn = document.getElementById("dismiss-demo-btn");
  if (dismissDemoBtn && demoBar) {
    dismissDemoBtn.addEventListener("click", () => {
      demoBar.hidden = true;
    });
  }

  const openCustomizeBtn = document.getElementById("open-customize-btn");
  const customizeForm = document.getElementById("customize-form");
  const custResetBtn = document.getElementById("cust-reset-btn");

  if (openCustomizeBtn) {
    openCustomizeBtn.addEventListener("click", () => {
      document.getElementById("cust-shop").value = brandState.shopName;
      document.getElementById("cust-owner").value = brandState.ownerName;
      document.getElementById("cust-city").value = brandState.city;
      document.getElementById("cust-phone").value = brandState.phone;
      document.getElementById("cust-email").value = brandState.email;
      document.getElementById("cust-address").value = brandState.address;
      openModal("customize-modal");
    });
  }

  if (customizeForm) {
    customizeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      brandState = {
        shopName: document.getElementById("cust-shop").value.trim() || DEFAULT_BRAND.shopName,
        ownerName: document.getElementById("cust-owner").value.trim() || DEFAULT_BRAND.ownerName,
        city: document.getElementById("cust-city").value.trim() || DEFAULT_BRAND.city,
        phone: document.getElementById("cust-phone").value.trim() || DEFAULT_BRAND.phone,
        email: document.getElementById("cust-email").value.trim() || DEFAULT_BRAND.email,
        address: document.getElementById("cust-address").value.trim() || DEFAULT_BRAND.address,
      };
      applyBrandBindings();
      closeAllModals();
      showToast(`Live preview updated for ${brandState.shopName}`);
    });
  }

  if (custResetBtn) {
    custResetBtn.addEventListener("click", () => {
      brandState = { ...DEFAULT_BRAND };
      applyBrandBindings();
      document.getElementById("cust-shop").value = brandState.shopName;
      document.getElementById("cust-owner").value = brandState.ownerName;
      document.getElementById("cust-city").value = brandState.city;
      document.getElementById("cust-phone").value = brandState.phone;
      document.getElementById("cust-email").value = brandState.email;
      document.getElementById("cust-address").value = brandState.address;
      showToast("Reset to default demo placeholders (YourShopName / YourName / Example).");
    });
  }

  // ---------------------------------------------------------------------------
  // Header Scroll Shadow & Mobile Drawer
  // ---------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");
  window.addEventListener("scroll", () => {
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  });

  const mobileMenuOpen = document.getElementById("mobile-menu-open");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileMenuOpen && mobileDrawer) {
    mobileMenuOpen.addEventListener("click", () => {
      mobileDrawer.hidden = false;
      mobileMenuOpen.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", closeAllModals);
  }

  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (event) => {
      if (event.target === mobileDrawer) closeAllModals();
    });
  }

  document.querySelectorAll(".js-drawer-link").forEach((link) => {
    link.addEventListener("click", closeAllModals);
  });

  // ---------------------------------------------------------------------------
  // Booking & Call Modals Wiring
  // ---------------------------------------------------------------------------
  const bookDateInput = document.getElementById("book-date");
  if (bookDateInput) {
    const today = new Date().toISOString().split("T")[0];
    bookDateInput.min = today;
    bookDateInput.value = today;
  }

  function openBookingModal(options = {}) {
    const form = document.getElementById("booking-form");
    const receipt = document.getElementById("booking-receipt");
    if (form && receipt) {
      form.hidden = false;
      receipt.hidden = true;
    }

    const serviceSelect = document.getElementById("book-service");
    const urgencySelect = document.getElementById("book-urgency");
    const addressInput = document.getElementById("book-address");
    const couponInput = document.getElementById("book-coupon");

    if (options.service && serviceSelect) {
      const target = options.service.replace(/&amp;/g, "&");
      const match = Array.from(serviceSelect.options).find((o) => o.value === target || o.text === target);
      if (match) serviceSelect.value = match.value;
    }

    if (options.urgency && urgencySelect) {
      urgencySelect.value = options.urgency;
    }

    if (options.area && addressInput && !addressInput.value.trim()) {
      addressInput.value = `${options.area}`;
    }

    if (appliedCoupon && couponInput) {
      couponInput.value = appliedCoupon.code;
    }

    closeAllModals();
    openModal("booking-modal");
  }

  document.querySelectorAll(".js-open-booking").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal());
  });

  document.querySelectorAll(".js-open-emergency").forEach((btn) => {
    btn.addEventListener("click", () =>
      openBookingModal({
        service: "24/7 Emergency Leak / Burst Pipe",
        urgency: "Emergency",
      })
    );
  });

  document.querySelectorAll(".js-open-call").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeAllModals();
      openModal("call-modal");
    });
  });

  const callToBookBtn = document.getElementById("call-to-book-btn");
  if (callToBookBtn) {
    callToBookBtn.addEventListener("click", () => openBookingModal());
  }

  const credentialsBtn = document.getElementById("open-credentials-btn");
  if (credentialsBtn) {
    credentialsBtn.addEventListener("click", () => openModal("credentials-modal"));
  }

  document.querySelectorAll(".js-copy-field").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-copy-key");
      const labelMap = { phone: "phone number", email: "email", address: "address" };
      if (key && brandState[key]) {
        copyText(brandState[key], labelMap[key] || key);
      }
    });
  });

  // Booking Form Submit
  const bookingForm = document.getElementById("booking-form");
  const bookingReceipt = document.getElementById("booking-receipt");
  const bookingReceiptMeta = document.getElementById("booking-receipt-meta");
  const bookingNewBtn = document.getElementById("booking-new-btn");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("book-name").value.trim();
      const phone = document.getElementById("book-phone").value.trim();
      const address = document.getElementById("book-address").value.trim();
      if (!name || !phone || !address) {
        showToast("Please fill in your name, phone number, and street/area.");
        return;
      }

      const service = document.getElementById("book-service").value;
      const urgency = document.getElementById("book-urgency").value;
      const date = document.getElementById("book-date").value;
      const slot = document.getElementById("book-slot").value;
      const coupon = document.getElementById("book-coupon").value.trim().toUpperCase();
      const ticket = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;

      renderMetaLines(bookingReceiptMeta, [
        ["Reference ID", ticket],
        ["Customer", `${name} (${phone})`],
        ["Service", `${service} (${urgency})`],
        ["Schedule", `${date} • ${slot}`],
        ["Location", address],
        ["Promo Code", coupon || "None"],
      ]);

      bookingForm.hidden = true;
      bookingReceipt.hidden = false;
      showToast(`Demo booking ${ticket} confirmed!`);
    });
  }

  if (bookingNewBtn && bookingForm && bookingReceipt) {
    bookingNewBtn.addEventListener("click", () => {
      bookingForm.reset();
      if (bookDateInput) bookDateInput.value = new Date().toISOString().split("T")[0];
      bookingForm.hidden = false;
      bookingReceipt.hidden = true;
    });
  }

  // ---------------------------------------------------------------------------
  // Hero Quick Request Form
  // ---------------------------------------------------------------------------
  document.querySelectorAll(".urgency-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      heroUrgency = pill.getAttribute("data-urgency") || "Standard";
      document.querySelectorAll(".urgency-pill").forEach((p) => {
        p.classList.toggle("is-active", p === pill);
      });
    });
  });

  const heroForm = document.getElementById("hero-request-form");
  const heroReceipt = document.getElementById("hero-receipt");
  const heroReceiptMeta = document.getElementById("hero-receipt-meta");
  const heroResetBtn = document.getElementById("hero-reset-btn");

  if (heroForm) {
    heroForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("hero-name").value.trim();
      const phone = document.getElementById("hero-phone").value.trim();
      const service = document.getElementById("hero-service").value;

      if (!name || !phone) {
        showToast("Please enter your name and phone number for a callback.");
        return;
      }

      const ticket = `CB-${Math.floor(1000 + Math.random() * 9000)}`;
      renderMetaLines(heroReceiptMeta, [
        ["Ticket", ticket],
        ["Name", `${name} (${phone})`],
        ["Issue", service],
        ["Priority", heroUrgency],
      ]);
      heroForm.hidden = true;
      heroReceipt.hidden = false;
      showToast(`Callback request ${ticket} logged!`);
    });
  }

  if (heroResetBtn && heroForm && heroReceipt) {
    heroResetBtn.addEventListener("click", () => {
      heroForm.reset();
      heroForm.hidden = false;
      heroReceipt.hidden = true;
    });
  }

  // ---------------------------------------------------------------------------
  // Services Filtering & Details Modal
  // ---------------------------------------------------------------------------
  const serviceFilterBtns = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll("#services-grid .service-card");

  serviceFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-service-filter");
      serviceFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      serviceCards.forEach((card) => {
        const match = cat === "all" || card.getAttribute("data-category") === cat;
        card.hidden = !match;
      });
    });
  });

  document.querySelectorAll(".js-book-service").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBookingModal({
        service: btn.getAttribute("data-service-name"),
        urgency: btn.getAttribute("data-urgency") || "Standard",
      });
    });
  });

  const serviceModalBookBtn = document.getElementById("service-modal-book-btn");
  let activeDetailConfig = null;

  document.querySelectorAll(".js-service-details").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-service-id");
      const info = SERVICE_DETAILS[id];
      if (!info) return;
      activeDetailConfig = info;

      document.getElementById("service-modal-eyebrow").textContent = info.eyebrow;
      document.getElementById("service-modal-title").textContent = info.title;
      document.getElementById("service-modal-desc").textContent = info.desc;
      document.getElementById("service-modal-price").textContent = info.price;
      document.getElementById("service-modal-time").textContent = info.time;

      const listEl = document.getElementById("service-modal-list");
      listEl.textContent = "";
      info.checklist.forEach((item) => {
        const li = document.createElement("li");
        const badge = document.createElement("span");
        badge.className = "check-badge";
        badge.textContent = "✓";
        li.appendChild(badge);
        li.appendChild(document.createTextNode(` ${item}`));
        listEl.appendChild(li);
      });

      openModal("service-modal");
    });
  });

  if (serviceModalBookBtn) {
    serviceModalBookBtn.addEventListener("click", () => {
      if (!activeDetailConfig) return;
      openBookingModal({
        service: activeDetailConfig.bookName,
        urgency: activeDetailConfig.urgency,
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Coupons / Special Offers
  // ---------------------------------------------------------------------------
  const activeCouponStatus = document.getElementById("active-coupon-status");

  document.querySelectorAll(".js-claim-coupon").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-code");
      const label = btn.getAttribute("data-label");
      appliedCoupon = { code, label };

      document.querySelectorAll(".coupon-card").forEach((card) => {
        const isThis = card.getAttribute("data-coupon-code") === code;
        card.classList.toggle("is-claimed", isThis);
        const cardBtn = card.querySelector(".js-claim-coupon");
        if (cardBtn) {
          cardBtn.textContent = isThis ? "Applied ✓" : "Claim Offer";
          cardBtn.classList.toggle("btn-navy", isThis);
          cardBtn.classList.toggle("btn-blue", !isThis);
        }
      });

      if (activeCouponStatus) {
        activeCouponStatus.textContent = `Applied: ${code}`;
      }

      copyText(code, "coupon code");
      updateEstimator();
    });
  });

  // ---------------------------------------------------------------------------
  // Interactive Price Estimator
  // ---------------------------------------------------------------------------
  const estPropertyEl = document.getElementById("est-property");
  const estSpeedEl = document.getElementById("est-speed");
  const estPriceDisplay = document.getElementById("est-price-display");
  const estSummaryText = document.getElementById("est-summary-text");
  const estOutService = document.getElementById("est-out-service");
  const estOutTime = document.getElementById("est-out-time");
  const estOutCoupon = document.getElementById("est-out-coupon");
  const estBookBtn = document.getElementById("est-book-btn");

  function updateEstimator() {
    const item = ESTIMATOR_CATALOG[selectedEstId] || ESTIMATOR_CATALOG.drain;
    const property = estPropertyEl ? estPropertyEl.value : "Residential";
    const speed = estSpeedEl ? estSpeedEl.value : "Standard";

    let min = item.min;
    let max = item.max;

    if (property === "Commercial") {
      min = Math.round(min * 1.25);
      max = Math.round(max * 1.3);
    }

    if (speed === "Same-Day") {
      min += 25;
      max += 35;
    } else if (speed === "Emergency") {
      min += 65;
      max += 95;
    }

    let couponLabel = "None (Click Offers above)";
    if (appliedCoupon) {
      if (appliedCoupon.code === "SAVE50" && max >= 250) {
        min = Math.max(49, min - 50);
        max = Math.max(min + 30, max - 50);
      } else if (appliedCoupon.code === "HEATER75" && selectedEstId === "heater") {
        min = Math.max(95, min - 75);
        max = Math.max(min + 40, max - 75);
      } else if (appliedCoupon.code === "DRAIN49" && selectedEstId === "drain") {
        min = 49;
      }
      couponLabel = `${appliedCoupon.code} Applied`;
    }

    if (estPriceDisplay) estPriceDisplay.textContent = `$${min} – $${max}`;
    if (estSummaryText) estSummaryText.textContent = item.summary;
    if (estOutService) estOutService.textContent = `${item.label} (${property})`;
    if (estOutTime) estOutTime.textContent = item.time;
    if (estOutCoupon) estOutCoupon.textContent = couponLabel;
  }

  document.querySelectorAll(".est-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      selectedEstId = opt.getAttribute("data-est-id") || "drain";
      document.querySelectorAll(".est-option").forEach((o) => {
        o.classList.toggle("is-active", o === opt);
      });
      updateEstimator();
    });
  });

  if (estPropertyEl) estPropertyEl.addEventListener("change", updateEstimator);
  if (estSpeedEl) estSpeedEl.addEventListener("change", updateEstimator);

  if (estBookBtn) {
    estBookBtn.addEventListener("click", () => {
      const item = ESTIMATOR_CATALOG[selectedEstId] || ESTIMATOR_CATALOG.drain;
      openBookingModal({
        service: item.bookName,
        urgency: estSpeedEl ? estSpeedEl.value : "Standard",
      });
    });
  }

  updateEstimator();

  // ---------------------------------------------------------------------------
  // Reviews Filter & Add Demo Review
  // ---------------------------------------------------------------------------
  let activeReviewFilter = "all";
  const reviewFilterBtns = document.querySelectorAll("[data-review-filter]");
  const reviewsGrid = document.getElementById("reviews-grid");

  function filterReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.querySelectorAll(".review-card").forEach((card) => {
      const cat = card.getAttribute("data-review-cat");
      card.hidden = !(activeReviewFilter === "all" || cat === activeReviewFilter);
    });
  }

  reviewFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeReviewFilter = btn.getAttribute("data-review-filter") || "all";
      reviewFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      filterReviews();
    });
  });

  const openReviewModalBtn = document.getElementById("open-review-modal-btn");
  const reviewForm = document.getElementById("review-form");

  if (openReviewModalBtn) {
    openReviewModalBtn.addEventListener("click", () => openModal("review-modal"));
  }

  if (reviewForm && reviewsGrid) {
    reviewForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("rev-name").value.trim();
      const area = document.getElementById("rev-area").value.trim();
      const cat = document.getElementById("rev-category").value;
      const rawRating = Number(document.getElementById("rev-rating").value);
      const rating = Number.isFinite(rawRating) ? Math.min(5, Math.max(1, Math.round(rawRating))) : 5;
      const comment = document.getElementById("rev-comment").value.trim();

      if (!name || !area || !comment) {
        showToast("Please complete your name, neighborhood, and review comment.");
        return;
      }

      const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
      const card = document.createElement("article");
      card.className = "review-card";
      card.setAttribute("data-review-cat", cat);

      const catLabels = {
        drains: "Drain & Sewer",
        heaters: "Water Heaters",
        emergency: "Emergency Plumbing",
      };

      const p = document.createElement("p");
      p.className = "review-quote";
      p.textContent = `“${comment}”`;

      const starsDiv = document.createElement("div");
      starsDiv.className = "review-stars";
      starsDiv.setAttribute("aria-label", `${rating} out of 5 stars`);
      starsDiv.textContent = stars;

      const authorDiv = document.createElement("div");
      authorDiv.className = "review-author";

      const leftInfo = document.createElement("div");
      const strongName = document.createElement("strong");
      strongName.textContent = name;
      const spanMeta = document.createElement("span");
      spanMeta.textContent = `${area} • ${catLabels[cat] || "Plumbing Service"}`;
      leftInfo.appendChild(strongName);
      leftInfo.appendChild(spanMeta);

      const badge = document.createElement("span");
      badge.className = "service-tag";
      badge.textContent = "Demo Post";

      authorDiv.appendChild(leftInfo);
      authorDiv.appendChild(badge);

      card.appendChild(starsDiv);
      card.appendChild(p);
      card.appendChild(authorDiv);

      reviewsGrid.prepend(card);
      filterReviews();
      reviewForm.reset();
      closeAllModals();
      showToast("Your demo review has been added to the page!");
    });
  }

  // ---------------------------------------------------------------------------
  // Service Areas & ZIP Availability Checker
  // ---------------------------------------------------------------------------
  const areaSelectedTitle = document.getElementById("area-selected-title");
  const areaEta = document.getElementById("area-eta");
  const areaTrucks = document.getElementById("area-trucks");
  const bookAreaBtn = document.getElementById("book-area-btn");

  document.querySelectorAll(".area-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedArea = pill.getAttribute("data-area") || "Downtown Example";
      const eta = pill.getAttribute("data-eta") || "30–45 min";
      const trucks = pill.getAttribute("data-trucks") || "2 vans nearby";

      document.querySelectorAll(".area-pill").forEach((p) => {
        p.classList.toggle("is-active", p === pill);
      });

      if (areaSelectedTitle) areaSelectedTitle.textContent = selectedArea;
      if (areaEta) areaEta.textContent = eta;
      if (areaTrucks) areaTrucks.textContent = trucks;
      if (bookAreaBtn) bookAreaBtn.textContent = `Book Plumber in ${selectedArea} →`;
    });
  });

  if (bookAreaBtn) {
    bookAreaBtn.addEventListener("click", () => {
      openBookingModal({ area: selectedArea });
    });
  }

  const zipForm = document.getElementById("zip-check-form");
  const zipInput = document.getElementById("zip-input");
  const zipFeedback = document.getElementById("zip-feedback");

  if (zipForm && zipInput && zipFeedback) {
    zipForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const val = zipInput.value.trim();
      if (!val) {
        showToast("Enter a sample ZIP code or neighborhood name first.");
        return;
      }
      zipFeedback.hidden = false;
      zipFeedback.textContent = `✓ Great news! ${brandState.shopName} has same-day & 24/7 emergency dispatch available for "${val}".`;
    });
  }

  // ---------------------------------------------------------------------------
  // FAQ Accordion & Expand All
  // ---------------------------------------------------------------------------
  const faqQuestions = Array.from(document.querySelectorAll(".faq-question"));
  const faqToggleAll = document.getElementById("faq-toggle-all");

  function setFaqItem(btn, expand) {
    btn.setAttribute("aria-expanded", String(expand));
    const answer = btn.nextElementSibling;
    if (answer) answer.hidden = !expand;
  }

  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentlyExpanded = btn.getAttribute("aria-expanded") === "true";
      setFaqItem(btn, !currentlyExpanded);
      syncFaqToggleLabel();
    });
  });

  function syncFaqToggleLabel() {
    if (!faqToggleAll) return;
    const allExpanded = faqQuestions.every((q) => q.getAttribute("aria-expanded") === "true");
    faqToggleAll.textContent = allExpanded ? "Collapse All" : "Expand All";
  }

  if (faqToggleAll) {
    faqToggleAll.addEventListener("click", () => {
      const allExpanded = faqQuestions.every((q) => q.getAttribute("aria-expanded") === "true");
      faqQuestions.forEach((q) => setFaqItem(q, !allExpanded));
      syncFaqToggleLabel();
    });
  }

  // ---------------------------------------------------------------------------
  // Contact Form & Back to Top
  // ---------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const contactReceipt = document.getElementById("contact-receipt");
  const contactReceiptText = document.getElementById("contact-receipt-text");
  const contactResetBtn = document.getElementById("contact-reset-btn");

  if (contactForm && contactReceipt && contactReceiptText) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value;
      const msg = document.getElementById("contact-message").value.trim();

      if (!name || !email || !msg) {
        showToast("Please complete your name, contact info, and message.");
        return;
      }

      contactReceiptText.textContent = `Thanks, ${name}! Your "${subject}" message has been logged in this demo for ${brandState.shopName} (${brandState.ownerName}).`;
      contactForm.hidden = true;
      contactReceipt.hidden = false;
      showToast("Demo message sent!");
    });
  }

  if (contactResetBtn && contactForm && contactReceipt) {
    contactResetBtn.addEventListener("click", () => {
      contactForm.reset();
      contactForm.hidden = false;
      contactReceipt.hidden = true;
    });
  }

  const backToTopBtn = document.getElementById("back-to-top-btn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  applyBrandBindings();
})();
