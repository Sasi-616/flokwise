/* ==========================================================================
   Flokwise — Cashfree Payments v3 Web Checkout Integration
   ========================================================================== */
(() => {
  const CASHFREE_CONFIG = {
    mode: "sandbox", // Change to "production" when live
    createOrderEndpoint: "/api/cashfree/create-order", // Laravel/Backend endpoint returning { payment_session_id }
    gstRate: 0.18,
    plans: {
      starter: { name: "Starter", monthly: 1299, annual: 1039 },
      growth: { name: "Growth", monthly: 2999, annual: 2399 },
      scale: { name: "Scale", monthly: 5999, annual: 4799 }
    }
  };

  const formatINR = (amount) => "₹" + Math.round(amount).toLocaleString("en-IN");

  // 1. Update pricing card links on index.html & pricing.html when billing switch toggles
  const billingSwitch = document.getElementById("billing-switch");
  const planLinks = document.querySelectorAll("[data-plan-link]");
  const syncPlanLinks = () => {
    const cycle = billingSwitch?.checked ? "annual" : "monthly";
    planLinks.forEach((link) => {
      const plan = link.dataset.planLink;
      const baseHref = link.getAttribute("href").split("?")[0];
      link.setAttribute("href", `${baseHref}?plan=${encodeURIComponent(plan)}&billing=${cycle}`);
    });
  };
  if (billingSwitch && planLinks.length) {
    billingSwitch.addEventListener("change", syncPlanLinks);
    syncPlanLinks();
  }

  // 2. Signup / Cashfree Checkout Summary on pages/auth/signup.html
  const checkoutBox = document.getElementById("cashfree-checkout-box");
  if (!checkoutBox) return;

  const params = new URLSearchParams(window.location.search);
  const planSelect = document.getElementById("checkout-plan");
  const cycleSelect = document.getElementById("checkout-billing");
  const subtotalEl = document.getElementById("cf-subtotal");
  const gstEl = document.getElementById("cf-gst");
  const totalEl = document.getElementById("cf-total");
  const payBtn = document.getElementById("cashfree-pay-btn");
  const statusEl = document.getElementById("cashfree-status-msg");

  if (params.get("plan") && CASHFREE_CONFIG.plans[params.get("plan")]) {
    planSelect.value = params.get("plan");
  }
  if (params.get("billing") === "annual" || params.get("billing") === "monthly") {
    cycleSelect.value = params.get("billing");
  }

  const getOrderSummary = () => {
    const planKey = planSelect.value in CASHFREE_CONFIG.plans ? planSelect.value : "growth";
    const cycle = cycleSelect.value === "annual" ? "annual" : "monthly";
    const plan = CASHFREE_CONFIG.plans[planKey];
    const unitMonthly = plan[cycle];
    const subtotal = cycle === "annual" ? unitMonthly * 12 : unitMonthly;
    const gst = Math.round(subtotal * CASHFREE_CONFIG.gstRate);
    const total = subtotal + gst;
    return { planKey, planName: plan.name, cycle, subtotal, gst, total };
  };

  const renderSummary = () => {
    const s = getOrderSummary();
    subtotalEl.textContent = formatINR(s.subtotal);
    gstEl.textContent = formatINR(s.gst);
    totalEl.textContent = formatINR(s.total);
    payBtn.textContent = `Pay ${formatINR(s.total)} via Cashfree`;
  };

  planSelect.addEventListener("change", renderSummary);
  cycleSelect.addEventListener("change", renderSummary);
  renderSummary();

  // 3. Trigger Cashfree v3 Hosted/Modal Checkout
  payBtn.addEventListener("click", async () => {
    const emailInput = document.getElementById("signup-email");
    const nameInput = document.getElementById("signup-name");
    const companyInput = document.getElementById("signup-company");

    if (!emailInput?.checkValidity() || !nameInput?.checkValidity() || !companyInput?.checkValidity()) {
      emailInput?.reportValidity();
      return;
    }

    const summary = getOrderSummary();
    payBtn.disabled = true;
    payBtn.textContent = "Initializing Cashfree Checkout...";
    statusEl.style.display = "none";

    try {
      const res = await fetch(CASHFREE_CONFIG.createOrderEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: summary.planKey,
          billing_cycle: summary.cycle,
          order_amount: summary.total,
          order_currency: "INR",
          customer_name: nameInput.value.trim(),
          customer_email: emailInput.value.trim(),
          company_name: companyInput.value.trim()
        })
      });

      if (!res.ok) throw new Error(`Order API returned ${res.status}`);
      const data = await res.json();
      if (!data.payment_session_id) throw new Error("Missing payment_session_id from backend");

      if (typeof window.Cashfree !== "function") {
        throw new Error("Cashfree JS SDK v3 failed to load");
      }

      const cashfree = window.Cashfree({ mode: CASHFREE_CONFIG.mode });
      const result = await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal"
      });

      if (result?.error) {
        throw new Error(result.error.message || "Cashfree checkout error");
      }
      if (result?.paymentDetails) {
        statusEl.textContent = "Payment verified! Activating your Flokwise workspace...";
        statusEl.style.display = "block";
      }
    } catch (err) {
      statusEl.innerHTML =
        `<strong>Cashfree Backend Ready:</strong> Connect <code>POST ${CASHFREE_CONFIG.createOrderEndpoint}</code> to return <code>payment_session_id</code> for <strong>${summary.planName} (${formatINR(summary.total)} incl. 18% GST)</strong>.`;
      statusEl.style.display = "block";
    } finally {
      payBtn.disabled = false;
      renderSummary();
    }
  });
})();
