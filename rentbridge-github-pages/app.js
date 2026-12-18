(function () {
  "use strict";

  const STORAGE_KEY = "rentbridge-demo-v1";
  const DEMO_OTP = "123456";
  const ANNUAL_RATE = 18;
  const PROCESSING_FEE_RATE = 1;
  const steps = [
    { label: "Your profile", title: "Start with the basics" },
    { label: "Verify identity", title: "A simple simulated KYC" },
    { label: "Rental details", title: "Tell us about the move" },
    { label: "Eligibility", title: "Check your indicative eligibility" },
    { label: "Loan offer", title: "Shape a repayment plan" },
    { label: "Disbursement", title: "Send the demo funds" },
    { label: "Repayment", title: "Stay on top of your EMI" }
  ];

  const defaultState = () => ({
    screen: "welcome",
    currentStep: 0,
    profile: { name: "", email: "", phone: "" },
    kyc: { otpSent: false, verified: false, consent: false },
    rental: { city: "Bengaluru", monthlyRent: 30000, deposit: 60000, moveIn: "" },
    eligibility: { checked: false, consent: false },
    offer: { tenure: 12, accepted: false },
    disbursement: { upi: "", complete: false, reference: "" },
    paidInstallments: 0
  });

  let state = loadState();
  let toastTimer;

  const main = () => document.getElementById("main-content");
  const money = (amount) => "₹" + Math.round(amount).toLocaleString("en-IN");
  const formatDate = (date) => new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
  const today = () => new Date();
  const addDays = (date, days) => { const copy = new Date(date); copy.setDate(copy.getDate() + days); return copy; };
  const getLoanAmount = () => Number(state.rental.deposit) || 0;
  const getFee = () => getLoanAmount() * PROCESSING_FEE_RATE / 100;
  const getEmi = () => {
    const principal = getLoanAmount();
    const months = Number(state.offer.tenure) || 12;
    const monthlyRate = ANNUAL_RATE / 1200;
    if (!principal) return 0;
    return principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
  };
  const getTotalRepayment = () => getEmi() * Number(state.offer.tenure);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  const icon = (name, className = "icon") => {
    const icons = {
      arrow: '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      check: '<path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
      spark: '<path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m20.5 17 .6 2 .9.4-.9.4-.6 2-.6-2-.9-.4.9-.4.6-2Z" fill="currentColor"/>',
      shield: '<path d="M12 3 20 6v5.2c0 5.2-3.5 8.4-8 10.3-4.5-1.9-8-5.1-8-10.3V6l8-3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m8.2 12 2.4 2.4 4.9-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H24v15H6.5A2.5 2.5 0 0 1 4 17.5v-10Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 8h20v4H17a2 2 0 0 0 0 4h7M20 14h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      house: '<path d="m4 12 8-7 8 7v8H4v-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 20v-5h6v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
      calendar: '<rect x="4" y="5" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3v4M16 3v4M4 10h16M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5M12 8h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      send: '<path d="m3 4 18 8-18 8 3-8-3-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 12h15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      chart: '<path d="M4 19V5M4 19h17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m7 15 3-4 3 2 5-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 5v4h4M4 13a8 8 0 0 0 14.9 3M20 19v-4h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
      phone: '<rect x="7" y="3" width="10" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 6h4M11 18h2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      card: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M7 15h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    };
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.info}</svg>`;
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return defaultState();
      return { ...defaultState(), ...saved, profile: { ...defaultState().profile, ...saved.profile }, kyc: { ...defaultState().kyc, ...saved.kyc }, rental: { ...defaultState().rental, ...saved.rental }, eligibility: { ...defaultState().eligibility, ...saved.eligibility }, offer: { ...defaultState().offer, ...saved.offer }, disbursement: { ...defaultState().disbursement, ...saved.disbursement } };
    } catch (error) {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function resetDemo() {
    state = defaultState();
    localStorage.removeItem(STORAGE_KEY);
    render();
    showToast("Demo reset. You can start a fresh RentBridge journey.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyDemoData() {
    state.profile = { name: "Sourav Nayak", email: "sourav.demo@rentbridge.test", phone: "90000 00000" };
    state.rental = { city: "Bengaluru", monthlyRent: 30000, deposit: 60000, moveIn: "" };
    saveState();
    render();
    showToast("Demo profile loaded. The details are fictional and safe to edit.");
  }

  function welcomeView() {
    return `
      <section class="landing" id="top">
        <div class="hero">
          <div>
            <p class="eyebrow">Individual project · Option 1</p>
            <h1>Move in today.<br /><span>Pay your deposit</span><br />in instalments.</h1>
            <p class="hero-lead">RentBridge is a simple digital lending journey for young professionals who need help bridging a rental security deposit at move-in.</p>
            <div class="hero-actions">
              <button class="button button-primary" type="button" data-action="start">Start the demo ${icon("arrow")}</button>
              <a class="button button-secondary" href="#how-it-works">See how it works</a>
            </div>
            <div class="hero-meta">
              <span><span class="check-dot">✓</span> Simulated KYC</span>
              <span><span class="check-dot">✓</span> Indicative eligibility</span>
              <span><span class="check-dot">✓</span> Simulated UPI</span>
            </div>
          </div>
          <div class="hero-visual" aria-label="Illustrative RentBridge loan offer">
            <div class="floating-note">${icon("shield")} Paperless by design</div>
            <div class="loan-preview">
              <div class="preview-top"><span class="preview-label"><span class="status-dot"></span>Illustrative loan offer</span><span>RB / 001</span></div>
              <div class="preview-amount">₹60,000</div>
              <div class="preview-caption">Rental security deposit</div>
              <div class="preview-grid">
                <div class="preview-stat"><span>Monthly EMI</span><b>₹5,501</b></div>
                <div class="preview-stat"><span>Repayment</span><b>12 months</b></div>
                <div class="preview-stat"><span>Annual rate</span><b>18%</b></div>
                <div class="preview-stat"><span>Fee</span><b>₹600</b></div>
              </div>
              <div class="preview-foot">${icon("info")} Illustrative assumptions, not a lending offer</div>
            </div>
          </div>
        </div>

        <div class="section-heading" id="how-it-works">
          <p class="eyebrow">A clear seven-step journey</p>
          <h2>Everything your professor needs to see.</h2>
          <p>From registration to repayment, RentBridge keeps each decision visible and easy to explain.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card"><div class="feature-icon">${icon("card")}</div><h3>Simple registration</h3><p>Start with a small profile and load fictional demo details in one tap.</p></article>
          <article class="feature-card"><div class="feature-icon">${icon("shield")}</div><h3>Responsible simulation</h3><p>Try KYC, consent and eligibility without connecting to a real identity or credit system.</p></article>
          <article class="feature-card"><div class="feature-icon">${icon("chart")}</div><h3>Transparent repayment</h3><p>Adjust the loan tenure, see the EMI change, and track a sample repayment schedule.</p></article>
        </div>
        <div class="about-strip">
          <div><strong>About this prototype</strong><p>Built by Sourav Nayak for the Fintech Lending App option. RentBridge demonstrates a focused rental security deposit loan for young professionals.</p></div>
          <div class="about-tag">18% illustrative rate · 1% fee</div>
        </div>
      </section>`;
  }

  function progressView() {
    return `<aside class="progress-card"><h2>Your journey</h2><ol class="progress-list">${steps.map((step, index) => {
      const complete = state.currentStep > index || state.screen === "dashboard";
      const active = state.currentStep === index && state.screen !== "welcome";
      return `<li class="progress-item ${active ? "active" : ""} ${complete ? "complete" : ""}"><span class="progress-number">${complete ? "✓" : index + 1}</span><span class="progress-label">${step.label}</span></li>`;
    }).join("")}</ol><div class="progress-summary"><p>All actions are simulated. Nothing is sent to a bank, credit bureau or payment network.</p><span class="secure-note">${icon("lock")} Demo data stays in this browser</span></div></aside>`;
  }

  function screenShell(content) {
    const current = steps[Math.min(state.currentStep, steps.length - 1)];
    return `<section class="app-view"><div class="app-intro"><div><p class="eyebrow">RentBridge demo workspace</p><h1>${state.screen === "dashboard" ? "Your repayment view" : current.title}</h1><p>${state.screen === "dashboard" ? "A simple snapshot of your simulated loan and upcoming instalments." : "Follow the prompts to complete a fictional loan journey."}</p></div><p class="micro-note">${state.screen === "dashboard" ? "Journey complete" : `Step ${state.currentStep + 1} of ${steps.length}`}</p></div><div class="workspace">${progressView()}<div class="screen-card">${content}</div></div></section>`;
  }

  function actions(back = true, nextLabel = "Continue") {
    return `<div class="screen-actions">${back ? `<button class="button button-ghost" type="button" data-action="back">${icon("arrow", "icon rotate-left")} Back</button>` : `<span class="muted-small">You can reset the demo any time.</span>`}<div class="right-actions"><button class="button button-primary" type="button" data-action="next">${nextLabel} ${icon("arrow")}</button></div></div>`;
  }

  function profileScreen() {
    const { name, email, phone } = state.profile;
    return `<div class="screen-heading"><p class="step-kicker">Step 1 · Registration</p><h2>Let’s make this personal.</h2><p>Use the fictional demo profile or enter your own placeholders. No real personal information is required.</p></div><button class="demo-fill" type="button" data-action="demo-data">${icon("spark")} Load Sourav’s demo data</button><div class="form-grid"><div class="field full"><label for="profile-name">Full name</label><input class="input" id="profile-name" data-field="profile.name" value="${escapeHtml(name)}" placeholder="e.g. Sourav Nayak" autocomplete="name" /></div><div class="field"><label for="profile-email">Email address</label><input class="input" id="profile-email" data-field="profile.email" value="${escapeHtml(email)}" placeholder="you@example.test" type="email" autocomplete="email" /></div><div class="field"><label for="profile-phone">Mobile number</label><input class="input" id="profile-phone" data-field="profile.phone" value="${escapeHtml(phone)}" placeholder="90000 00000" inputmode="tel" autocomplete="tel" /></div></div><div class="notice info">${icon("info")}<div><strong>Why we ask:</strong> This demo uses a lightweight profile only. There is no account creation and no data leaves this browser.</div></div>${actions(false, "Continue to verification")}`;
  }

  function verifyScreen() {
    const { otpSent, verified, consent } = state.kyc;
    return `<div class="screen-heading"><p class="step-kicker">Step 2 · Simulated KYC</p><h2>Verify identity, the demo way.</h2><p>RentBridge shows how a digital lender could verify a customer before assessing a rental deposit loan.</p></div><div class="otp-box"><div class="field"><label for="otp">One-time password</label><input class="input otp-input" id="otp" data-field="otp" value="" placeholder="6-digit OTP" inputmode="numeric" maxlength="6" ${verified ? "disabled" : ""} /></div><button class="button button-secondary" type="button" data-action="send-otp" ${verified ? "disabled" : ""}>${otpSent ? "Resend OTP" : "Send demo OTP"}</button></div>${otpSent && !verified ? `<p class="otp-hint">Demo hint: use <strong>123456</strong>. This code is not sent anywhere.</p>` : ""}${verified ? `<div class="notice success">${icon("check")}<div><strong>Demo identity verified.</strong> The simulated KYC step is complete for this journey.</div></div>` : ""}<label class="check-row"><input type="checkbox" data-field="kyc.consent" ${consent ? "checked" : ""} /><span>I consent to RentBridge using this fictional profile for a simulated KYC and eligibility journey. <a href="#privacy" data-action="noop">Read the demo note</a>.</span></label>${actions(true, "Continue to rental details")}`;
  }

  function rentalScreen() {
    const { city, monthlyRent, deposit, moveIn } = state.rental;
    return `<div class="screen-heading"><p class="step-kicker">Step 3 · Rental details</p><h2>What are you bridging?</h2><p>Share the basic move-in numbers so the indicative loan can match the security deposit.</p></div><div class="rent-layout"><div><div class="form-grid"><div class="field"><label for="city">City</label><select class="select" id="city" data-field="rental.city"><option ${city === "Bengaluru" ? "selected" : ""}>Bengaluru</option><option ${city === "Mumbai" ? "selected" : ""}>Mumbai</option><option ${city === "Pune" ? "selected" : ""}>Pune</option><option ${city === "Hyderabad" ? "selected" : ""}>Hyderabad</option><option ${city === "Chennai" ? "selected" : ""}>Chennai</option></select></div><div class="field"><label for="move-in">Expected move-in date <span class="field-hint">(optional)</span></label><input class="input" id="move-in" data-field="rental.moveIn" value="${escapeHtml(moveIn)}" type="date" /></div><div class="field"><label for="rent">Monthly rent</label><input class="input" id="rent" data-field="rental.monthlyRent" value="${escapeHtml(monthlyRent)}" type="number" min="1000" step="500" /></div><div class="field"><label for="deposit">Security deposit</label><input class="input" id="deposit" data-field="rental.deposit" value="${escapeHtml(deposit)}" type="number" min="30000" max="150000" step="5000" /></div></div><div class="range-wrap"><div class="range-label"><label for="deposit-range">Or adjust the deposit</label><output id="deposit-output">${money(deposit)}</output></div><input id="deposit-range" data-field="rental.deposit" type="range" min="30000" max="150000" step="5000" value="${escapeHtml(deposit)}" /><div class="range-hint"><span>₹30,000</span><span>₹1,50,000</span></div></div></div><div class="deposit-card"><p>Indicative loan amount</p><strong id="deposit-card-amount">${money(deposit)}</strong><span>Matches the rental security deposit</span><div class="notice" style="margin-top:20px;color:#c9e5f0;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.13)">${icon("house")}<div>Keep it easy to explain: RentBridge funds the deposit, then the customer repays in monthly EMIs.</div></div></div></div>${actions(true, "Check eligibility")}`;
  }

  function eligibilityScreen() {
    const checked = state.eligibility.checked;
    const consent = state.eligibility.consent;
    return `<div class="screen-heading"><p class="step-kicker">Step 4 · Eligibility</p><h2>See an indicative decision.</h2><p>This is a transparent rules-based simulation for the classroom prototype, not a real credit assessment.</p></div><div class="eligibility-card">${checked ? `<div class="eligibility-icon">${icon("check")}</div><h3>Indicatively eligible</h3><p>Your demo profile fits this prototype’s simple criteria for a rental deposit loan.</p><div class="eligibility-result"><div class="result-stat"><b>${money(getLoanAmount())}</b><span>Deposit matched</span></div><div class="result-stat"><b>${ANNUAL_RATE}%</b><span>Illustrative rate</span></div><div class="result-stat"><b>${PROCESSING_FEE_RATE}%</b><span>Processing fee</span></div></div>` : `<div class="eligibility-icon">${icon("spark")}</div><h3>Ready to check</h3><p>We will compare the fictional profile with the demo rules in under a second.</p><button class="button button-dark" type="button" data-action="check-eligibility">Run demo check ${icon("arrow")}</button>`}</div>${checked ? `<label class="check-row"><input type="checkbox" data-field="eligibility.consent" ${consent ? "checked" : ""} /><span>I understand this is an indicative, simulated decision and I consent to continue to the illustrative offer.</span></label>` : `<div class="notice warning">${icon("info")}<div>Nothing is checked outside this page. The result is intentionally deterministic so it is easy to demonstrate.</div></div>`}${actions(true, "View loan offer")}`;
  }

  function offerScreen() {
    const tenure = Number(state.offer.tenure);
    const loan = getLoanAmount();
    const emi = getEmi();
    const fee = getFee();
    const received = loan - fee;
    return `<div class="screen-heading"><p class="step-kicker">Step 5 · Loan offer</p><h2>Choose a comfortable plan.</h2><p>Move the tenure to show how the EMI changes. The prototype uses an 18% illustrative annual rate and a 1% processing fee.</p></div><div class="offer-layout"><div class="calculator"><h3>Interactive EMI calculator</h3><div class="calc-row"><span>Loan amount</span><b>${money(loan)}</b></div><div class="calc-row"><span>Annual interest rate</span><b>${ANNUAL_RATE}% <small>(illustrative)</small></b></div><div class="calc-row"><span>Repayment tenure</span><div class="tenure-options">${[6, 9, 12, 18].map((months) => `<button class="tenure-button ${months === tenure ? "selected" : ""}" type="button" data-tenure="${months}">${months} mo</button>`).join("")}</div></div><div class="emi-result"><span>Estimated monthly EMI</span><strong>${money(emi)}</strong><small>${tenure} instalments · total repayment ${money(getTotalRepayment())}</small></div></div><div class="offer-side"><div class="offer-side-card"><span class="side-label">Processing fee · ${PROCESSING_FEE_RATE}%</span><b>${money(fee)}</b><p>Shown separately for transparency.</p></div><div class="offer-side-card"><span class="side-label">Estimated disbursement</span><b>${money(received)}</b><p>Deposit amount less the illustrative fee.</p></div><div class="offer-side-card"><span class="side-label">Loan purpose</span><b>Rental deposit</b><p>${escapeHtml(state.rental.city)} · ${escapeHtml(state.profile.name || "Demo customer")}</p></div></div></div><label class="check-row"><input type="checkbox" data-field="offer.accepted" ${state.offer.accepted ? "checked" : ""} /><span>I accept this illustrative offer and understand that the rate, fee and repayment plan are for demonstration only.</span></label><p class="assumption">Calculation uses the standard reducing-balance EMI formula. No interest, fees or offer are real or binding.</p>${actions(true, "Continue to UPI disbursement")}`;
  }

  function disbursementScreen() {
    const complete = state.disbursement.complete;
    return `<div class="disbursement"><div class="disbursement-icon">${icon(complete ? "check" : "send")}</div><div class="screen-heading"><p class="step-kicker">Step 6 · Simulated UPI</p><h2>${complete ? "Demo funds sent." : "Where should the demo funds go?"}</h2><p>${complete ? "The transfer is fictional, but the hand-off is visible so the full lending journey is easy to explain." : "Enter a fictional UPI handle. RentBridge will only display a simulated success state."}</p></div>${complete ? `<span class="success-badge">${icon("check")} Simulated disbursement complete</span><div class="transaction-card"><div><span>Amount sent</span><b>${money(getLoanAmount() - getFee())}</b></div><div><span>UPI handle</span><b>${escapeHtml(state.disbursement.upi)}</b></div><div><span>Reference</span><b>${escapeHtml(state.disbursement.reference)}</b></div><div><span>Time</span><b>${formatDate(today())}</b></div></div>${actions(false, "Open repayment dashboard")}` : `<div class="upi-box"><div class="field"><label for="upi">Fictional UPI ID</label><input class="input" id="upi" data-field="disbursement.upi" value="${escapeHtml(state.disbursement.upi)}" placeholder="sourav.demo@upi" /></div><button class="button button-primary" type="button" data-action="disburse">Send demo funds ${icon("send")}</button></div><div class="notice info" style="max-width:500px;margin:20px auto 0;text-align:left">${icon("lock")}<div>Use a made-up handle such as <strong>sourav.demo@upi</strong>. No UPI app or payment gateway is connected.</div></div>${actions(true, "Review disbursement")}`}</div>`;
  }

  function repaymentScreen() {
    state.screen = "dashboard";
    const tenure = Number(state.offer.tenure);
    const paid = Math.min(state.paidInstallments, tenure);
    const remaining = Math.max(tenure - paid, 0);
    const nextDue = addDays(today(), 30);
    const rows = Array.from({ length: tenure }, (_, index) => {
      const installment = index + 1;
      const status = installment <= paid ? "paid" : installment === paid + 1 ? "next" : "upcoming";
      const date = addDays(today(), 30 * installment);
      const label = status === "paid" ? "Paid in demo" : status === "next" ? "Next due" : "Upcoming";
      return `<tr><td>${installment}</td><td>${formatDate(date)}</td><td><span class="table-status ${status}"><i></i>${label}</span></td><td>${money(getEmi())}</td></tr>`;
    }).join("");
    return `<div class="dashboard-header"><div><p class="step-kicker">Step 7 · Repayment dashboard</p><h2>RentBridge, at a glance.</h2><p>Your simulated loan is active. Here’s what the repayment plan looks like.</p></div><span class="success-badge">${icon("check")} Active demo loan</span></div><div class="dashboard-grid"><div class="dashboard-hero"><span class="dash-label">Outstanding balance</span><strong>${money(getEmi() * remaining)}</strong><span class="dash-sub">${remaining ? `${remaining} of ${tenure} instalments remaining` : "Demo loan fully repaid"}</span><div class="dashboard-hero-meta"><div><span>Monthly EMI</span><b>${money(getEmi())}</b></div><div><span>Next due</span><b>${remaining ? formatDate(nextDue) : "Complete"}</b></div></div></div><div class="summary-card"><h3>Loan summary</h3><div class="summary-row"><span>Purpose</span><b>Rental deposit</b></div><div class="summary-row"><span>Principal</span><b>${money(getLoanAmount())}</b></div><div class="summary-row"><span>Tenure</span><b>${tenure} months</b></div><div class="summary-row"><span>Rate</span><b>${ANNUAL_RATE}% illustrative</b></div></div></div><div class="repayment-card"><div class="repayment-card-head"><h3>Repayment progress</h3><span>${paid} paid · ${remaining} remaining</span></div><div class="progress-track"><div class="progress-fill" style="width:${(paid / tenure) * 100}%"></div></div><div class="repayment-foot"><span>${money(paid * getEmi())} paid</span><span>${money(getTotalRepayment())} total scheduled</span></div><div class="repayment-table-wrap"><table class="repayment-table"><thead><tr><th>#</th><th>Due date</th><th>Status</th><th>EMI</th></tr></thead><tbody>${rows}</tbody></table></div><div class="screen-actions"><button class="button button-secondary" type="button" data-action="reset">${icon("refresh")} Start over</button><div class="right-actions"><button class="button button-primary" type="button" data-action="pay-emi" ${remaining ? "" : "disabled"}>${remaining ? "Simulate next EMI" : "Loan complete"} ${icon("arrow")}</button></div></div></div>`;
  }

  function render() {
    if (state.screen === "welcome") {
      main().innerHTML = welcomeView();
      return;
    }
    let content;
    if (state.screen === "dashboard") content = repaymentScreen();
    else if (state.currentStep === 0) content = profileScreen();
    else if (state.currentStep === 1) content = verifyScreen();
    else if (state.currentStep === 2) content = rentalScreen();
    else if (state.currentStep === 3) content = eligibilityScreen();
    else if (state.currentStep === 4) content = offerScreen();
    else if (state.currentStep === 5) content = disbursementScreen();
    else content = repaymentScreen();
    main().innerHTML = screenShell(content);
  }

  function setNested(path, value) {
    const parts = path.split(".");
    let target = state;
    for (let index = 0; index < parts.length - 1; index += 1) target = target[parts[index]];
    target[parts[parts.length - 1]] = value;
  }

  function getNested(path) {
    return path.split(".").reduce((result, key) => result?.[key], state);
  }

  function validateCurrentStep() {
    if (state.currentStep === 0) {
      const { name, email, phone } = state.profile;
      const valid = name.trim().length >= 2 && /\S+@\S+\.\S+/.test(email) && phone.replace(/\D/g, "").length >= 10;
      if (!valid) {
        showToast("Please add a name, a demo email and a 10-digit mobile number.");
        return false;
      }
    }
    if (state.currentStep === 1) {
      if (!state.kyc.verified) { showToast("Send the demo OTP and verify it with 123456."); return false; }
      if (!state.kyc.consent) { showToast("Please give consent for the simulated KYC step."); return false; }
    }
    if (state.currentStep === 2) {
      if (!state.rental.city || Number(state.rental.monthlyRent) < 1000 || Number(state.rental.deposit) < 30000) { showToast("Add a valid city, rent and deposit amount."); return false; }
    }
    if (state.currentStep === 3) {
      if (!state.eligibility.checked) { showToast("Run the demo eligibility check first."); return false; }
      if (!state.eligibility.consent) { showToast("Please confirm the indicative decision before continuing."); return false; }
    }
    if (state.currentStep === 4) {
      if (!state.offer.accepted) { showToast("Tick the offer acceptance box to continue."); return false; }
    }
    if (state.currentStep === 5) {
      if (!state.disbursement.complete) { showToast("Enter a fictional UPI ID and send the demo funds."); return false; }
    }
    return true;
  }

  function goNext() {
    if (!validateCurrentStep()) return;
    if (state.currentStep < 6) {
      state.currentStep += 1;
      if (state.currentStep === 6) state.screen = "dashboard";
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goBack() {
    if (state.screen === "dashboard") return;
    state.currentStep = Math.max(0, state.currentStep - 1);
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function markAsPaid() {
    if (state.paidInstallments >= state.offer.tenure) return;
    state.paidInstallments += 1;
    saveState();
    render();
    showToast("Next EMI marked as paid in the simulation.");
  }

  document.addEventListener("click", (event) => {
    const actionElement = event.target.closest("[data-action]");
    if (actionElement) {
      const action = actionElement.dataset.action;
      if (action === "start") { state.screen = "app"; state.currentStep = 0; saveState(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      if (action === "home") { state.screen = "welcome"; saveState(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      if (action === "reset") resetDemo();
      if (action === "demo-data") applyDemoData();
      if (action === "send-otp") { state.kyc.otpSent = true; saveState(); render(); showToast("Demo OTP ready. Use 123456 to verify."); }
      if (action === "check-eligibility") { state.eligibility.checked = true; saveState(); render(); showToast("Indicative eligibility check complete."); }
      if (action === "next") goNext();
      if (action === "back") goBack();
      if (action === "disburse") {
        const upi = state.disbursement.upi.trim();
        if (!upi || !upi.includes("@")) { showToast("Use a fictional UPI ID such as sourav.demo@upi."); return; }
        state.disbursement.complete = true;
        state.disbursement.reference = "RB" + Math.floor(100000 + Math.random() * 899999);
        saveState(); render(); showToast("Demo funds sent. No payment network was contacted.");
      }
      if (action === "pay-emi") markAsPaid();
      if (action === "noop") event.preventDefault();
      return;
    }
    const tenureButton = event.target.closest("[data-tenure]");
    if (tenureButton) { state.offer.tenure = Number(tenureButton.dataset.tenure); saveState(); render(); }
  });

  document.addEventListener("input", (event) => {
    const field = event.target.closest("[data-field]");
    if (!field) return;
    const path = field.dataset.field;
    if (path === "otp") {
      if (field.value === DEMO_OTP) state.kyc.verified = true;
      if (field.value !== DEMO_OTP) state.kyc.verified = false;
      return;
    }
    let value = field.type === "number" || field.type === "range" ? Number(field.value) : field.value;
    setNested(path, value);
    saveState();
    if (path === "rental.deposit") {
      const output = document.getElementById("deposit-output");
      const card = document.getElementById("deposit-card-amount");
      if (output) output.textContent = money(value);
      if (card) card.textContent = money(value);
    }
  });

  document.addEventListener("change", (event) => {
    const field = event.target.closest("[data-field]");
    if (!field) return;
    const path = field.dataset.field;
    const value = field.type === "checkbox" ? field.checked : field.type === "number" ? Number(field.value) : field.value;
    setNested(path, value);
    saveState();
    if (path === "rental.deposit") render();
  });

  render();
})();
