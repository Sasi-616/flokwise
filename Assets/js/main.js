/* ========================================================================
   1. Preloader Dismiss (#fw-preloader)
   ======================================================================== */
(() => {
  const preloader = document.getElementById("fw-preloader");
  if (!preloader) return;

  const STORAGE_KEY = "fw_preloader_seen";
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "1") {
      preloader.remove();
      return;
    }
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch (_) {}

  const MIN_DISPLAY_MS = 350;
  const MAX_FALLBACK_MS = 1600;
  const startTime = performance.now();
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    const elapsed = performance.now() - startTime;
    const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);

    setTimeout(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || getComputedStyle(preloader).transitionDuration === "0s") {
        preloader.remove();
        return;
      }
      preloader.addEventListener("transitionend", () => preloader.remove(), { once: true });
      preloader.classList.add("is-hidden");
      setTimeout(() => preloader.remove(), 500);
    }, wait);
  };

  if (document.readyState === "complete") {
    dismiss();
  } else {
    window.addEventListener("load", dismiss, { once: true });
  }
  setTimeout(dismiss, MAX_FALLBACK_MS);
})();

/* ========================================================================
   2. Toast Helper
   ======================================================================== */
const showToast = (() => {
  const toast = document.getElementById("flok-toast");
  let timer;
  return (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };
})();

/* ========================================================================
   3. Responsive Navbar (ResizeObserver + Popover)
   ======================================================================== */
(() => {
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
    s.async = true;
    document.head.appendChild(s);
  }

  const header = document.getElementById("site-header");
  const inner = document.getElementById("header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;
  let lastWidth = 0;

  const updateNavLayout = () => {
    const currentWidth = header.clientWidth;
    const wasWide = header.classList.contains("is-wide");
    if (!wasWide && currentWidth <= lastWidth && lastWidth !== 0) return;
    lastWidth = currentWidth;

    const wasOpen = menu.matches(":popover-open, .\\:popover-open");
    header.classList.add("is-measuring", "is-wide");
    const fits = inner.scrollWidth <= inner.clientWidth;

    if (fits) {
      menu.removeAttribute("popover");
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        try { menu.showPopover(); } catch (_) {}
      }
    }
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(updateNavLayout).observe(header);
  }
  updateNavLayout();

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") && !header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
      try { menu.hidePopover(); } catch (_) {}
    }
  });
})();

/* ========================================================================
   4. Scrollspy Navigation
   ======================================================================== */
(() => {
  const navLinks = document.querySelectorAll(".site-menu a[href^='#']");
  if (CSS.supports("scroll-target-group: auto")) {
    const syncAriaCurrent = () => {
      const current = document.querySelector(".site-menu a:target-current");
      navLinks.forEach((link) => link.setAttribute("aria-current", link === current ? "true" : "false"));
    };
    syncAriaCurrent();
    document.addEventListener("scrollend", syncAriaCurrent);
  } else {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("target-current", isActive);
            link.setAttribute("aria-current", isActive ? "true" : "false");
          });
        }
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    sections.forEach((sec) => observer.observe(sec));
  }
})();

/* ========================================================================
   5. Hero Simulator Tabs & Bento Clock-In Micro-Widget
   ======================================================================== */
(() => {
  const tablists = document.querySelectorAll('[role="tablist"]');
  tablists.forEach((tablist) => {
    const listTabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const activateTab = (tab) => {
      listTabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((p) => { p.hidden = p.id !== tab.getAttribute("aria-controls"); });
    };

    listTabs.forEach((tab) => {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", () => activateTab(tab));
    });

    tablist.addEventListener("keydown", (e) => {
      const idx = listTabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % listTabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + listTabs.length) % listTabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = listTabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        listTabs[nextIdx].focus();
        activateTab(listTabs[nextIdx]);
      }
    });
  });

  document.getElementById("export-neft-btn")?.addEventListener("click", () => {
    showToast("NEFT/RTGS Bank Payout CSV exported (₹18,42,500)");
  });

  const clockBtn = document.getElementById("demo-clock-btn");
  const clockStatus = document.getElementById("demo-clock-status");
  let clockedIn = false;
  clockBtn?.addEventListener("click", () => {
    clockedIn = !clockedIn;
    clockStatus.textContent = clockedIn ? "Clocked In • 09:31 AM" : "Shift: 09:30 AM • Ready";
    clockBtn.textContent = clockedIn ? "Clock Out" : "Clock In";
    clockBtn.className = clockedIn ? "micro-btn micro-reject" : "micro-btn micro-approve";
    showToast(clockedIn ? "GPS Selfie Check-in recorded at HQ Geofence" : "Shift clocked out");
  });
})();

/* ========================================================================
   6. Interactive ROI Savings Calculator & Monthly/Annual Toggle
   ======================================================================== */
(() => {
  const billingSwitch = document.getElementById("billing-switch");
  const labelMonthly = document.getElementById("label-monthly");
  const labelAnnual = document.getElementById("label-annual");
  const priceEls = document.querySelectorAll(".plan-price[data-monthly]");
  const noteEls = document.querySelectorAll("[data-billing-note]");

  const slider = document.getElementById("team-size-slider");
  if (!billingSwitch || !slider) return;
  const sizeOutput = document.getElementById("team-size-output");
  const savingsOutput = document.getElementById("roi-annual-savings");
  const recPlanOutput = document.getElementById("roi-recommended-plan");

  const formatINR = (num) => "₹" + Math.round(num).toLocaleString("en-IN");

  const updatePricingAndROI = () => {
    const isAnnual = billingSwitch.checked;
    labelMonthly.classList.toggle("is-active", !isAnnual);
    labelAnnual.classList.toggle("is-active", isAnnual);

    priceEls.forEach((el) => {
      const val = isAnnual ? el.dataset.annual : el.dataset.monthly;
      el.textContent = formatINR(val);
    });

    noteEls.forEach((el) => {
      el.textContent = isAnnual ? "Billed annually (Save 20%)" : "Billed monthly";
    });

    // ROI calculation vs typical ₹110/employee/month enterprise tool + ₹2,500 base fee
    const employees = Number(slider.value);
    const legacyMonthly = 2500 + employees * 110;

    let planName = "Starter";
    let flokMonthly = isAnnual ? 1039 : 1299;
    if (employees > 75) {
      planName = "Scale";
      flokMonthly = isAnnual ? 4799 : 5999;
    } else if (employees > 20) {
      planName = "Growth";
      flokMonthly = isAnnual ? 2399 : 2999;
    }

    const annualSavings = Math.max(12000, (legacyMonthly - flokMonthly) * 12);
    sizeOutput.textContent = employees >= 1000 ? "1,000+ employees" : `${employees} employees`;
    savingsOutput.textContent = `${formatINR(annualSavings)} / yr`;
    recPlanOutput.textContent = `Recommended: ${planName} Plan (${formatINR(flokMonthly)}/mo)`;
  };

  billingSwitch.addEventListener("change", updatePricingAndROI);
  slider.addEventListener("input", updatePricingAndROI);
  updatePricingAndROI();
})();

/* ========================================================================
   7. Accessible Email Capture Validation (:user-invalid + ARIA live region)
   ======================================================================== */
(() => {
  const form = document.getElementById("cta-email-form");
  const emailInput = document.getElementById("cta-work-email");
  const successBox = document.getElementById("cta-email-success");
  const confirmedEmail = document.getElementById("cta-confirmed-email");
  if (!form || !emailInput) return;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);
  let announceTimer;

  const syncEmailAria = (announce = false) => {
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const invalid = supportsUserInvalid
      ? emailInput.matches(":user-invalid")
      : emailInput.classList.contains("user-invalid-fallback");

    emailInput.setAttribute("aria-invalid", invalid ? "true" : "false");
    linkError(emailInput, invalid);

    if (invalid && announce) {
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announceTimer = setTimeout(() => {
        announcer.textContent = "Work Email Address: Enter a valid work email address in the format you@company.in.";
      }, 450);
    }
  };

  emailInput.setAttribute("aria-invalid", "false");
  emailInput.addEventListener("blur", () => {
    if (!CSS.supports("selector(:user-invalid)") && emailInput.value) {
      emailInput.classList.toggle("user-invalid-fallback", !emailInput.validity.valid);
      emailInput.classList.toggle("user-valid-fallback", emailInput.validity.valid);
    }
    syncEmailAria(true);
  });

  emailInput.addEventListener("input", () => {
    if (!CSS.supports("selector(:user-invalid)")) {
      emailInput.classList.toggle("user-invalid-fallback", !emailInput.validity.valid);
      emailInput.classList.toggle("user-valid-fallback", emailInput.validity.valid);
    }
    syncEmailAria(false);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!emailInput.checkValidity()) {
      if (!CSS.supports("selector(:user-invalid)")) {
        emailInput.classList.add("user-invalid-fallback");
      }
      syncEmailAria(true);
      emailInput.focus();
      return;
    }
    confirmedEmail.textContent = emailInput.value.trim();
    successBox.classList.add("is-visible");
    form.reset();
    emailInput.setAttribute("aria-invalid", "false");
    emailInput.classList.remove("user-valid-fallback", "user-invalid-fallback");
    showToast("14-day free trial link sent!");
  });
})();

/* ========================================================================
   8. Native Modal Dialog for Trial, Demo & Login
   ======================================================================== */
(() => {
  const dialog = document.getElementById("action-dialog");
  if (!dialog) return;
  const titleEl = document.getElementById("dialog-title");
  const subtitleEl = document.getElementById("dialog-subtitle");
  const companyWrap = document.getElementById("dialog-company-wrap");
  const submitBtn = document.getElementById("dialog-submit-btn");
  const feedback = document.getElementById("dialog-feedback");
  const form = document.getElementById("dialog-form");

  const modes = {
    trial: {
      title: "Start your 14-day free trial",
      subtitle: "No credit card required. Set up your Indian payroll workspace in 5 minutes.",
      company: true,
      cta: "Create Free Workspace",
      done: "Workspace invite sent! Check your inbox to finish setup."
    },
    demo: {
      title: "Book a 48-Hour Migration Call",
      subtitle: "See how Flokwise automates PF, ESI, PT, TDS & NEFT payouts for your team.",
      company: true,
      cta: "Request Migration Call",
      done: "Request received! Our onboarding specialist will reach out shortly."
    },
    login: {
      title: "Log in to Flokwise",
      subtitle: "Enter your work email to receive a secure one-click sign-in link.",
      company: false,
      cta: "Send Magic Link",
      done: "Magic sign-in link sent to your work email."
    }
  };

  let currentMode = "trial";

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-dialog]");
    if (!trigger) return;
    currentMode = trigger.dataset.openDialog || "trial";
    const cfg = modes[currentMode] || modes.trial;
    titleEl.textContent = cfg.title;
    subtitleEl.textContent = cfg.subtitle;
    companyWrap.style.display = cfg.company ? "block" : "none";
    submitBtn.textContent = cfg.cta;
    feedback.style.display = "none";
    form.reset();
    dialog.showModal();
  });

  const closeDialog = (el) => {
    if (!el.open) return;
    const canAnimateExit =
      CSS.supports("overlay", "auto") &&
      CSS.supports("transition-behavior", "allow-discrete") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (canAnimateExit) {
      el.close();
      return;
    }
    el.setAttribute("data-closing", "");
    const done = () => {
      el.removeAttribute("data-closing");
      if (el.open) el.close();
    };
    const hasTransition = getComputedStyle(el).transitionDuration !== "0s";
    if (hasTransition) {
      el.addEventListener("transitionend", done, { once: true });
    } else {
      done();
    }
  };

  document.getElementById("dialog-close-btn").addEventListener("click", () => closeDialog(dialog));
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeDialog(dialog);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cfg = modes[currentMode] || modes.trial;
    feedback.textContent = cfg.done;
    feedback.style.display = "block";
  });
})();

/* ========================================================================
   9. Subpage Forms (Login & Free Trial Signup Validation)
   ======================================================================== */
(() => {
  const forms = document.querySelectorAll(".js-validated-form");
  if (!forms.length) return;

  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");

  forms.forEach((form) => {
    const controls = form.querySelectorAll("input, select, textarea");
    controls.forEach((el) => el.setAttribute("aria-invalid", "false"));

    const syncField = (el) => {
      if (!el.matches?.("input, select, textarea") || !el.checkValidity) return;
      if (el.validity.valid) {
        el.classList.remove("user-invalid-fallback");
      }
      if (!supportsUserInvalid) {
        el.classList.toggle("user-invalid-fallback", !el.validity.valid);
        el.classList.toggle("user-valid-fallback", el.validity.valid);
      }
      const invalid =
        (supportsUserInvalid && el.matches(":user-invalid")) ||
        el.classList.contains("user-invalid-fallback");
      el.setAttribute("aria-invalid", invalid ? "true" : "false");
    };

    form.addEventListener("blur", (e) => syncField(e.target), true);
    form.addEventListener("input", (e) => syncField(e.target));
    form.addEventListener("change", (e) => syncField(e.target));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;
      controls.forEach((el) => {
        if (el.checkValidity && !el.checkValidity()) {
          el.classList.add("user-invalid-fallback");
          syncField(el);
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const successEl = form.querySelector(".form-success-banner");
      if (successEl) {
        successEl.classList.add("is-visible");
      }
      if (typeof showToast === "function") {
        showToast(form.dataset.successToast || "Submitted successfully");
      }
      form.reset();
      controls.forEach((el) => {
        el.setAttribute("aria-invalid", "false");
        el.classList.remove("user-valid-fallback", "user-invalid-fallback");
      });
    });
  });
})();

/* ========================================================================
   10. Hero Background Video Playback Speed (1.5x)
   ======================================================================== */
(() => {
  const heroVideo = document.querySelector(".hero-bg-video");
  if (!heroVideo) return;
  const applyRate = () => {
    heroVideo.defaultPlaybackRate = 1.5;
    heroVideo.playbackRate = 1.5;
  };
  applyRate();
  heroVideo.addEventListener("loadedmetadata", applyRate);
  heroVideo.addEventListener("play", applyRate);
})();

/* ========================================================================
   11. Spotlight Statutory Pipeline Interactive Controls
   ======================================================================== */
(() => {
  const regimeSwitch = document.getElementById("spotlight-regime-switch");
  const regimeText = document.getElementById("spotlight-regime-text");
  const tdsLabel = document.getElementById("pipeline-tds-label");
  const tdsVal = document.getElementById("pipeline-tds-val");
  const totalVerified = document.getElementById("pipeline-total-verified");
  const runBtn = document.getElementById("pipeline-run-btn");
  const computeStatus = document.getElementById("pipeline-compute-status");

  if (regimeSwitch) {
    regimeSwitch.addEventListener("change", () => {
      const isNew = regimeSwitch.checked;
      regimeText.textContent = isNew ? "New Regime" : "Old Regime";
      tdsLabel.textContent = isNew ? "New Regime TDS (Sec 192)" : "Old Regime TDS (Sec 192)";
      tdsVal.textContent = isNew ? "₹2,16,800" : "₹2,64,200";
      totalVerified.lastChild.textContent = isNew ? " ₹18,42,500 Verified" : " ₹17,95,100 Verified";
      showToast(isNew ? "Switched to New Tax Regime (FY 2026–27 slabs)" : "Switched to Old Tax Regime (80C/HRA deductions)");
    });
  }

  runBtn?.addEventListener("click", () => {
    runBtn.disabled = true;
    runBtn.textContent = "Auditing…";
    computeStatus.textContent = "Validating 142 PAN / UAN / ESIC records…";
    setTimeout(() => {
      runBtn.disabled = false;
      runBtn.textContent = "Run Audit Check";
      computeStatus.textContent = "All 142 records verified in 0.8s";
      showToast("Audit complete: 0 anomalies across EPF, ESIC, PT & TDS");
    }, 650);
  });
})();

/* ========================================================================
   12. Unified Pill Chevron UI/UX Enhancement Across All Buttons
   ======================================================================== */
(() => {
  const buttons = document.querySelectorAll(".btn-primary, .btn-secondary, .btn-emerald");
  buttons.forEach((btn) => {
    if (btn.querySelector(".btn-chevron-circle, svg")) return;
    const isSmall = Boolean(btn.closest(".header-actions")) || !btn.classList.contains("btn-lg");
    const circle = document.createElement("span");
    circle.className = isSmall ? "btn-chevron-circle btn-chevron-sm" : "btn-chevron-circle";
    circle.setAttribute("aria-hidden", "true");
    circle.innerHTML = `<svg width="${isSmall ? 12 : 14}" height="${isSmall ? 12 : 14}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
    btn.appendChild(circle);
  });
})();

/* ========================================================================
   13. Shanix-Style Testimonial Carousel (01 / 03)
   ======================================================================== */
(() => {
  const slides = Array.from(document.querySelectorAll(".shanix-quote-slide"));
  if (!slides.length) return;
  let current = 0;

  const showSlide = (idx) => {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => { s.hidden = i !== current; });
  };

  document.getElementById("testimonial-prev")?.addEventListener("click", () => showSlide(current - 1));
  document.getElementById("testimonial-next")?.addEventListener("click", () => showSlide(current + 1));
  document.querySelectorAll(".js-t-prev").forEach((b) => b.addEventListener("click", () => showSlide(current - 1)));
  document.querySelectorAll(".js-t-next").forEach((b) => b.addEventListener("click", () => showSlide(current + 1)));
})();

/* ========================================================================
   14. Detailed Comparison Matrix Category Filter (compare.html)
   ======================================================================== */
(() => {
  const pills = document.querySelectorAll(".compare-filter-pill");
  const rows = document.querySelectorAll("#detailed-compare-table tbody tr[data-cat]");
  if (!pills.length || !rows.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.dataset.cat;
      pills.forEach((p) => p.setAttribute("aria-pressed", p === pill ? "true" : "false"));
      rows.forEach((row) => {
        row.hidden = cat !== "all" && row.dataset.cat !== cat;
      });
    });
  });
})();
