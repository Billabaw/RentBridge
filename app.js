(function () {
  "use strict";

  const STORAGE_KEY = "rentbridge-demo-v1";
  const DEMO_OTP = "123456";
  const ANNUAL_RATE = 18;
  const PROCESSING_FEE_RATE = 1;
  const steps = [
    { label: "Your profile", labelHi: "आपकी प्रोफ़ाइल", title: "Start with the basics", titleHi: "बुनियादी जानकारी से शुरू करें" },
    { label: "Verify identity", labelHi: "पहचान सत्यापित करें", title: "A simple simulated KYC", titleHi: "सरल सिम्युलेटेड KYC" },
    { label: "Rental details", labelHi: "किराये का विवरण", title: "Tell us about the move", titleHi: "अपने घर बदलने के बारे में बताएँ" },
    { label: "Eligibility", labelHi: "पात्रता", title: "Check your indicative eligibility", titleHi: "अपनी संकेतात्मक पात्रता देखें" },
    { label: "Loan offer", labelHi: "लोन ऑफ़र", title: "Shape a repayment plan", titleHi: "भुगतान योजना चुनें" },
    { label: "Disbursement", labelHi: "राशि भेजना", title: "Send the demo funds", titleHi: "डेमो राशि भेजें" },
    { label: "Repayment", labelHi: "भुगतान", title: "Stay on top of your EMI", titleHi: "अपनी EMI पर नज़र रखें" }
  ];

  const translations = {
    en: {
      demoMode: "Demo mode", reset: "Reset", switchToHindi: "हिंदी", switchToEnglish: "English", switchToDark: "Use dark mode", switchToLight: "Use light mode",
      projectEyebrow: "Individual project · Option 1", heroTitle1: "Move in today.", heroTitle2: "Pay your deposit", heroTitle3: "in instalments.", heroLead: "RentBridge is a simple digital lending journey for young professionals who need help bridging a rental security deposit at move-in.", startDemo: "Start the demo", seeHow: "See how it works", kyc: "Simulated KYC", eligibility: "Indicative eligibility", upi: "Simulated UPI", paperless: "Paperless by design", illustrativeOffer: "Illustrative loan offer", rentalDeposit: "Rental security deposit", monthlyEmi: "Monthly EMI", repayment: "Repayment", annualRate: "Annual rate", fee: "Fee", illustrativeNote: "Illustrative assumptions, not a lending offer", journeyEyebrow: "A clear seven-step journey", professorHeading: "Everything your professor needs to see.", journeyLead: "From registration to repayment, RentBridge keeps each decision visible and easy to explain.", registrationTitle: "Simple registration", registrationText: "Start with a small profile and load fictional demo details in one tap.", responsibleTitle: "Responsible simulation", responsibleText: "Try KYC, consent and eligibility without connecting to a real identity or credit system.", transparentTitle: "Transparent repayment", transparentText: "Adjust the loan tenure, see the EMI change, and track a sample repayment schedule.", aboutTitle: "About this prototype", aboutText: "Built by Sourav Nayak for the Fintech Lending App option. RentBridge demonstrates a focused rental security deposit loan for young professionals.", faqEyebrow: "Common questions", faqHeading: "A little clarity goes a long way.", faqLead: "Use these quick answers while explaining the prototype.", faqKycQ: "What is the KYC step?", faqKycA: "KYC means Know Your Customer. In this prototype it is represented by a fictional OTP, so no identity document or real verification is required.", faqEmiQ: "How is the EMI calculated?", faqEmiA: "The EMI uses the standard reducing-balance formula with an illustrative annual rate of 18%. You can change the tenure to see the monthly amount update.", faqFeeQ: "What is the processing fee?", faqFeeA: "The processing fee is shown as 1% of the simulated loan amount. It is an illustrative assumption, not a real charge.", faqDataQ: "Does RentBridge use real data or payments?", faqDataA: "No. The profile, OTP, eligibility result, UPI transfer and repayment actions are all simulated in this browser.", workspace: "RentBridge demo workspace", workspaceLead: "Follow the prompts to complete a fictional loan journey.", dashboardView: "Your repayment view", dashboardLead: "A simple snapshot of your simulated loan and upcoming instalments.", journeyComplete: "Journey complete", next: "Next", back: "Back", home: "Home", languagePreview: "Hindi preview is active for the welcome, navigation and dashboard labels.", checking: "Checking demo rules…", sending: "Simulating UPI transfer…", downloadReceipt: "Download demo receipt", receiptReady: "Demo receipt downloaded.", loanHistory: "Loan history", historyLead: "A simple audit trail of this simulated application.", applicationStarted: "Application started", kycCompleted: "Simulated KYC completed", offerAccepted: "Illustrative offer accepted", fundsSent: "Demo funds sent", notYet: "Not yet", progress: "Repayment progress", outstanding: "Outstanding balance", activeDemoLoan: "Active demo loan", simulateNext: "Simulate next EMI", totalScheduled: "total scheduled", paid: "paid", remaining: "remaining", demoLoanFullyRepaid: "Demo loan fully repaid", nextDue: "Next due", loanSummary: "Loan summary", purpose: "Purpose", principal: "Principal", tenure: "Tenure", rate: "Rate", rentalDepositPurpose: "Rental deposit"
    },
    hi: {
      demoMode: "डेमो मोड", reset: "रीसेट", switchToHindi: "हिंदी", switchToEnglish: "English", switchToDark: "डार्क मोड", switchToLight: "लाइट मोड",
      projectEyebrow: "व्यक्तिगत प्रोजेक्ट · विकल्प 1", heroTitle1: "आज शिफ्ट हों।", heroTitle2: "अपनी जमा राशि", heroTitle3: "किश्तों में चुकाएँ।", heroLead: "RentBridge उन युवा पेशेवरों के लिए एक सरल डिजिटल लोन यात्रा है जिन्हें घर बदलते समय किराये की सुरक्षा जमा राशि में मदद चाहिए।", startDemo: "डेमो शुरू करें", seeHow: "यह कैसे काम करता है", kyc: "सिम्युलेटेड KYC", eligibility: "संकेतात्मक पात्रता", upi: "सिम्युलेटेड UPI", paperless: "पूरी तरह पेपरलेस", illustrativeOffer: "संकेतात्मक लोन ऑफ़र", rentalDeposit: "किराये की सुरक्षा जमा", monthlyEmi: "मासिक EMI", repayment: "भुगतान", annualRate: "वार्षिक दर", fee: "शुल्क", illustrativeNote: "संकेतात्मक अनुमान, वास्तविक लोन ऑफ़र नहीं", journeyEyebrow: "सात आसान चरण", professorHeading: "आपके प्रोफेसर को दिखाने के लिए सब कुछ।", journeyLead: "रजिस्ट्रेशन से भुगतान तक, RentBridge हर निर्णय को स्पष्ट और समझाने में आसान रखता है।", registrationTitle: "सरल रजिस्ट्रेशन", registrationText: "एक छोटे प्रोफ़ाइल से शुरू करें और एक टैप में काल्पनिक डेमो जानकारी भरें।", responsibleTitle: "जिम्मेदार सिमुलेशन", responsibleText: "किसी असली पहचान या क्रेडिट सिस्टम से जुड़े बिना KYC, सहमति और पात्रता देखें।", transparentTitle: "पारदर्शी भुगतान", transparentText: "लोन अवधि बदलें, EMI में बदलाव देखें और भुगतान शेड्यूल ट्रैक करें।", aboutTitle: "इस प्रोटोटाइप के बारे में", aboutText: "Fintech Lending App विकल्प के लिए Sourav Nayak द्वारा बनाया गया। RentBridge युवा पेशेवरों के लिए किराये की सुरक्षा जमा लोन दिखाता है।", faqEyebrow: "आम सवाल", faqHeading: "थोड़ी स्पष्टता बहुत मदद करती है।", faqLead: "प्रोटोटाइप समझाते समय इन छोटे जवाबों का उपयोग करें।", faqKycQ: "KYC चरण क्या है?", faqKycA: "KYC का अर्थ Know Your Customer है। इस प्रोटोटाइप में इसे काल्पनिक OTP से दिखाया गया है, इसलिए किसी दस्तावेज़ या असली सत्यापन की आवश्यकता नहीं है।", faqEmiQ: "EMI कैसे निकाली जाती है?", faqEmiA: "EMI 18% की संकेतात्मक वार्षिक दर और घटती शेष राशि के फ़ॉर्मूला से निकाली जाती है। अवधि बदलने पर मासिक राशि बदलती है।", faqFeeQ: "प्रोसेसिंग शुल्क क्या है?", faqFeeA: "प्रोसेसिंग शुल्क सिम्युलेटेड लोन राशि का 1% है। यह केवल संकेतात्मक अनुमान है, असली शुल्क नहीं।", faqDataQ: "क्या RentBridge असली डेटा या भुगतान का उपयोग करता है?", faqDataA: "नहीं। प्रोफ़ाइल, OTP, पात्रता, UPI ट्रांसफर और भुगतान सभी इसी ब्राउज़र में सिम्युलेटेड हैं।", workspace: "RentBridge डेमो वर्कस्पेस", workspaceLead: "काल्पनिक लोन यात्रा पूरी करने के लिए निर्देशों का पालन करें।", dashboardView: "आपका भुगतान डैशबोर्ड", dashboardLead: "आपके सिम्युलेटेड लोन और आने वाली किस्तों का सरल सारांश।", journeyComplete: "यात्रा पूरी", next: "आगे", back: "पीछे", home: "होम", languagePreview: "हिंदी प्रीव्यू सक्रिय है: स्वागत, नेविगेशन और डैशबोर्ड लेबल हिंदी में हैं।", checking: "डेमो नियमों की जाँच हो रही है…", sending: "UPI ट्रांसफर सिम्युलेट हो रहा है…", downloadReceipt: "डेमो रसीद डाउनलोड करें", receiptReady: "डेमो रसीद डाउनलोड हो गई।", loanHistory: "लोन इतिहास", historyLead: "इस सिम्युलेटेड आवेदन की छोटी ऑडिट ट्रेल।", applicationStarted: "आवेदन शुरू", kycCompleted: "सिम्युलेटेड KYC पूरा", offerAccepted: "संकेतात्मक ऑफ़र स्वीकार", fundsSent: "डेमो राशि भेजी गई", notYet: "अभी नहीं", progress: "भुगतान प्रगति", outstanding: "बाकी राशि", activeDemoLoan: "सक्रिय डेमो लोन", simulateNext: "अगली EMI सिम्युलेट करें", totalScheduled: "कुल निर्धारित", paid: "भुगतान हुआ", remaining: "बाकी", demoLoanFullyRepaid: "डेमो लोन पूरा भुगतान", nextDue: "अगली देय तिथि", loanSummary: "लोन सारांश", purpose: "उद्देश्य", principal: "मूलधन", tenure: "अवधि", rate: "दर", rentalDepositPurpose: "किराये की जमा"
    }
  };

  const screenTranslations = {
    en: {
      profileStep: "Step 1 · Registration", profileTitle: "Let’s make this personal.", profileLead: "Use the fictional demo profile or enter your own placeholders. No real personal information is required.", demoFill: "Load Sourav’s demo data", fullName: "Full name", email: "Email address", mobile: "Mobile number", whyAsk: "Why we ask:", profileNote: "This demo uses a lightweight profile only. There is no account creation and no data leaves this browser.", continueVerification: "Continue to verification",
      verifyStep: "Step 2 · Simulated KYC", verifyTitle: "Verify identity, the demo way.", verifyLead: "RentBridge shows how a digital lender could verify a customer before assessing a rental deposit loan.", otpLabel: "One-time password", sendOtp: "Send demo OTP", resendOtp: "Resend OTP", otpHint: "Demo hint: use", otpSuccess: "Demo identity verified.", otpSuccessBody: "The simulated KYC step is complete for this journey.", kycConsent: "I consent to RentBridge using this fictional profile for a simulated KYC and eligibility journey.", demoNote: "Read the demo note", continueRental: "Continue to rental details",
      rentalStep: "Step 3 · Rental details", rentalTitle: "What are you bridging?", rentalLead: "Share the basic move-in numbers so the indicative loan can match the security deposit.", city: "City", moveIn: "Expected move-in date", optional: "(optional)", monthlyRent: "Monthly rent", securityDeposit: "Security deposit", adjustDeposit: "Or adjust the deposit", matchesDeposit: "Matches the rental security deposit", keepEasy: "Keep it easy to explain: RentBridge funds the deposit, then the customer repays in monthly EMIs.", checkEligibility: "Check eligibility",
      eligibilityStep: "Step 4 · Eligibility", eligibilityTitle: "See an indicative decision.", eligibilityLead: "This is a transparent rules-based simulation for the classroom prototype, not a real credit assessment.", eligibleTitle: "Indicatively eligible", eligibleBody: "Your demo profile fits this prototype’s simple criteria for a rental deposit loan.", depositMatched: "Deposit matched", illustrativeRate: "Illustrative rate", processingFee: "Processing fee", readyTitle: "Ready to check", readyBody: "We will compare the fictional profile with the demo rules in under a second.", runDemoCheck: "Run demo check", eligibilityConsent: "I understand this is an indicative, simulated decision and I consent to continue to the illustrative offer.", eligibilityWarning: "Nothing is checked outside this page. The result is intentionally deterministic so it is easy to demonstrate.", viewOffer: "View loan offer",
      offerStep: "Step 5 · Loan offer", offerTitle: "Choose a comfortable plan.", offerLead: "Move the tenure to show how the EMI changes. The prototype uses an 18% illustrative annual rate and a 1% processing fee.", emiCalculator: "Interactive EMI calculator", loanAmount: "Loan amount", annualInterest: "Annual interest rate", tenureLabel: "Repayment tenure", estimatedEmi: "Estimated monthly EMI", instalments: "instalments", totalRepayment: "total repayment", feeShown: "Shown separately for transparency.", estimatedDisbursement: "Estimated disbursement", depositLessFee: "Deposit amount less the illustrative fee.", loanPurpose: "Loan purpose", acceptOffer: "I accept this illustrative offer and understand that the rate, fee and repayment plan are for demonstration only.", calculationNote: "Calculation uses the standard reducing-balance EMI formula. No interest, fees or offer are real or binding.", continueUpi: "Continue to UPI disbursement",
      disbStep: "Step 6 · Simulated UPI", disbTitle: "Where should the demo funds go?", disbCompleteTitle: "Demo funds sent.", disbLead: "Enter a fictional UPI handle. RentBridge will only display a simulated success state.", disbCompleteLead: "The transfer is fictional, but the hand-off is visible so the full lending journey is easy to explain.", disbSuccess: "Simulated disbursement complete", amountSent: "Amount sent", upiHandle: "UPI handle", reference: "Reference", time: "Time", fictionalUpi: "Fictional UPI ID", sendDemoFunds: "Send demo funds", upiNotice: "Use a made-up handle such as sourav.demo@upi. No UPI app or payment gateway is connected.", reviewDisbursement: "Review disbursement", openDashboard: "Open repayment dashboard"
    },
    hi: {
      profileStep: "चरण 1 · रजिस्ट्रेशन", profileTitle: "इसे थोड़ा व्यक्तिगत बनाते हैं।", profileLead: "काल्पनिक डेमो प्रोफ़ाइल का उपयोग करें या अपने प्लेसहोल्डर लिखें। असली व्यक्तिगत जानकारी की आवश्यकता नहीं है।", demoFill: "Sourav का डेमो डेटा भरें", fullName: "पूरा नाम", email: "ईमेल पता", mobile: "मोबाइल नंबर", whyAsk: "हम क्यों पूछते हैं:", profileNote: "यह डेमो केवल एक हल्की प्रोफ़ाइल का उपयोग करता है। कोई अकाउंट नहीं बनता और डेटा इस ब्राउज़र से बाहर नहीं जाता।", continueVerification: "सत्यापन पर जाएँ",
      verifyStep: "चरण 2 · सिम्युलेटेड KYC", verifyTitle: "डेमो तरीके से पहचान सत्यापित करें।", verifyLead: "RentBridge दिखाता है कि डिजिटल लेंडर किराये की जमा लोन का आकलन करने से पहले ग्राहक को कैसे सत्यापित कर सकता है।", otpLabel: "वन-टाइम पासवर्ड", sendOtp: "डेमो OTP भेजें", resendOtp: "OTP फिर भेजें", otpHint: "डेमो संकेत: उपयोग करें", otpSuccess: "डेमो पहचान सत्यापित हो गई।", otpSuccessBody: "इस यात्रा के लिए सिम्युलेटेड KYC पूरा हो गया है।", kycConsent: "मैं इस काल्पनिक प्रोफ़ाइल को सिम्युलेटेड KYC और पात्रता यात्रा के लिए उपयोग करने की सहमति देता/देती हूँ।", demoNote: "डेमो नोट पढ़ें", continueRental: "किराये के विवरण पर जाएँ",
      rentalStep: "चरण 3 · किराये का विवरण", rentalTitle: "आप किस राशि में मदद चाहते हैं?", rentalLead: "बुनियादी मूव-इन जानकारी दें ताकि संकेतात्मक लोन सुरक्षा जमा से मेल खा सके।", city: "शहर", moveIn: "अपेक्षित मूव-इन तारीख", optional: "(वैकल्पिक)", monthlyRent: "मासिक किराया", securityDeposit: "सुरक्षा जमा", adjustDeposit: "या जमा राशि बदलें", matchesDeposit: "किराये की सुरक्षा जमा से मेल खाता है", keepEasy: "समझाना आसान रखें: RentBridge जमा राशि देता है, फिर ग्राहक मासिक EMI में भुगतान करता है।", checkEligibility: "पात्रता जाँचें",
      eligibilityStep: "चरण 4 · पात्रता", eligibilityTitle: "संकेतात्मक निर्णय देखें।", eligibilityLead: "यह कक्षा के प्रोटोटाइप के लिए पारदर्शी नियम-आधारित सिमुलेशन है, असली क्रेडिट जाँच नहीं।", eligibleTitle: "संकेतात्मक रूप से पात्र", eligibleBody: "आपकी डेमो प्रोफ़ाइल इस प्रोटोटाइप के सरल नियमों के अनुसार पात्र है।", depositMatched: "मिलती जमा राशि", illustrativeRate: "संकेतात्मक दर", processingFee: "प्रोसेसिंग शुल्क", readyTitle: "जाँच के लिए तैयार", readyBody: "हम काल्पनिक प्रोफ़ाइल की तुलना डेमो नियमों से एक सेकंड से कम समय में करेंगे।", runDemoCheck: "डेमो जाँच चलाएँ", eligibilityConsent: "मैं समझता/समझती हूँ कि यह संकेतात्मक सिम्युलेटेड निर्णय है और ऑफ़र देखने के लिए आगे बढ़ने की सहमति देता/देती हूँ।", eligibilityWarning: "इस पेज के बाहर कुछ भी जाँच नहीं होती। परिणाम जानबूझकर निश्चित है ताकि इसे आसानी से समझाया जा सके।", viewOffer: "लोन ऑफ़र देखें",
      offerStep: "चरण 5 · लोन ऑफ़र", offerTitle: "आरामदायक योजना चुनें।", offerLead: "EMI में बदलाव देखने के लिए अवधि बदलें। प्रोटोटाइप में 18% संकेतात्मक वार्षिक दर और 1% प्रोसेसिंग शुल्क है।", emiCalculator: "इंटरैक्टिव EMI कैलकुलेटर", loanAmount: "लोन राशि", annualInterest: "वार्षिक ब्याज दर", tenureLabel: "भुगतान अवधि", estimatedEmi: "अनुमानित मासिक EMI", instalments: "किश्तें", totalRepayment: "कुल भुगतान", feeShown: "पारदर्शिता के लिए अलग दिखाया गया है।", estimatedDisbursement: "अनुमानित भेजी जाने वाली राशि", depositLessFee: "जमा राशि में से संकेतात्मक शुल्क घटाकर।", loanPurpose: "लोन का उद्देश्य", acceptOffer: "मैं इस संकेतात्मक ऑफ़र को स्वीकार करता/करती हूँ और समझता/समझती हूँ कि दर, शुल्क और भुगतान योजना केवल प्रदर्शन के लिए हैं।", calculationNote: "गणना घटती शेष राशि वाले मानक EMI फ़ॉर्मूला से होती है। कोई ब्याज, शुल्क या ऑफ़र वास्तविक या बाध्यकारी नहीं है।", continueUpi: "UPI भेजने पर जाएँ",
      disbStep: "चरण 6 · सिम्युलेटेड UPI", disbTitle: "डेमो राशि कहाँ भेजें?", disbCompleteTitle: "डेमो राशि भेजी गई।", disbLead: "एक काल्पनिक UPI हैंडल लिखें। RentBridge केवल सिम्युलेटेड सफलता दिखाएगा।", disbCompleteLead: "ट्रांसफर काल्पनिक है, लेकिन पूरा लोन सफ़र आसानी से समझाने के लिए दिखाया गया है।", disbSuccess: "सिम्युलेटेड राशि भेजना पूरा", amountSent: "भेजी गई राशि", upiHandle: "UPI हैंडल", reference: "रेफ़रेंस", time: "समय", fictionalUpi: "काल्पनिक UPI ID", sendDemoFunds: "डेमो राशि भेजें", upiNotice: "sourav.demo@upi जैसे काल्पनिक हैंडल का उपयोग करें। कोई UPI ऐप या पेमेंट गेटवे जुड़ा नहीं है।", reviewDisbursement: "राशि भेजने की समीक्षा", openDashboard: "भुगतान डैशबोर्ड खोलें"
    }
  };

  const defaultState = () => ({
    screen: "welcome",
    currentStep: 0,
    profile: { name: "", email: "", phone: "" },
    kyc: { otpSent: false, verified: false, consent: false },
    rental: { city: "Bengaluru", monthlyRent: 30000, deposit: 60000, moveIn: "" },
    eligibility: { checked: false, consent: false },
    offer: { tenure: 12, accepted: false },
    disbursement: { upi: "", complete: false, reference: "", processing: false },
    eligibilityProcessing: false,
    paidInstallments: 0,
    theme: "light",
    language: "en"
  });

  let state = loadState();
  let toastTimer;

  const main = () => document.getElementById("main-content");
  const t = (key) => (translations[state.language] && translations[state.language][key]) || (screenTranslations[state.language] && screenTranslations[state.language][key]) || translations.en[key] || screenTranslations.en[key] || key;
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
      card: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M7 15h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      download: '<path d="M12 3v11M8 10l4 4 4-4M5 20h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
      sun: '<circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      moon: '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
      globe: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.2 2.5 3.3 5.5 3.3 9s-1.1 6.5-3.3 9c-2.2-2.5-3.3-5.5-3.3-9S9.8 5.5 12 3Z" fill="none" stroke="currentColor" stroke-width="1.5"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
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

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
    document.documentElement.lang = state.language === "hi" ? "hi" : "en";
    const demoMode = document.getElementById("demo-mode-label");
    if (demoMode) demoMode.innerHTML = `<span class="status-dot"></span> ${t("demoMode")}`;
    const reset = document.querySelector("[data-action=reset]");
    if (reset && reset.closest(".topbar")) reset.textContent = t("reset");
    const languageToggle = document.getElementById("language-toggle");
    if (languageToggle) {
      languageToggle.textContent = state.language === "en" ? t("switchToHindi") : t("switchToEnglish");
      languageToggle.setAttribute("aria-label", state.language === "en" ? t("switchToHindi") : t("switchToEnglish"));
    }
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.innerHTML = icon(state.theme === "dark" ? "sun" : "moon");
      themeToggle.setAttribute("aria-label", state.theme === "dark" ? t("switchToLight") : t("switchToDark"));
      themeToggle.title = state.theme === "dark" ? t("switchToLight") : t("switchToDark");
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    showToast(state.theme === "dark" ? "Dark mode enabled." : "Light mode enabled.");
  }

  function toggleLanguage() {
    state.language = state.language === "en" ? "hi" : "en";
    saveState();
    render();
    showToast(state.language === "hi" ? "Hindi preview enabled." : "English preview enabled.");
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
            <p class="eyebrow">${t("projectEyebrow")}</p>
            <h1>${t("heroTitle1")}<br /><span>${t("heroTitle2")}</span><br />${t("heroTitle3")}</h1>
            <p class="hero-lead">${t("heroLead")}</p>
            <div class="hero-actions">
              <button class="button button-primary" type="button" data-action="start">${t("startDemo")} ${icon("arrow")}</button>
              <a class="button button-secondary" href="#how-it-works">${t("seeHow")}</a>
            </div>
            <div class="hero-meta">
              <span><span class="check-dot">✓</span> ${t("kyc")}</span>
              <span><span class="check-dot">✓</span> ${t("eligibility")}</span>
              <span><span class="check-dot">✓</span> ${t("upi")}</span>
            </div>
          </div>
          <div class="hero-visual" aria-label="Illustrative RentBridge loan offer">
            <div class="floating-note">${icon("shield")} ${t("paperless")}</div>
            <div class="loan-preview">
              <div class="preview-top"><span class="preview-label"><span class="status-dot"></span>${t("illustrativeOffer")}</span><span>RB / 001</span></div>
              <div class="preview-amount">₹60,000</div>
              <div class="preview-caption">${t("rentalDeposit")}</div>
              <div class="preview-grid">
                <div class="preview-stat"><span>${t("monthlyEmi")}</span><b>₹5,501</b></div>
                <div class="preview-stat"><span>${t("repayment")}</span><b>12 months</b></div>
                <div class="preview-stat"><span>${t("annualRate")}</span><b>18%</b></div>
                <div class="preview-stat"><span>${t("fee")}</span><b>₹600</b></div>
              </div>
              <div class="preview-foot">${icon("info")} ${t("illustrativeNote")}</div>
            </div>
          </div>
        </div>

        <div class="section-heading" id="how-it-works">
          <p class="eyebrow">${t("journeyEyebrow")}</p>
          <h2>${t("professorHeading")}</h2>
          <p>${t("journeyLead")}</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card"><div class="feature-icon">${icon("card")}</div><h3>${t("registrationTitle")}</h3><p>${t("registrationText")}</p></article>
          <article class="feature-card"><div class="feature-icon">${icon("shield")}</div><h3>${t("responsibleTitle")}</h3><p>${t("responsibleText")}</p></article>
          <article class="feature-card"><div class="feature-icon">${icon("chart")}</div><h3>${t("transparentTitle")}</h3><p>${t("transparentText")}</p></article>
        </div>
        <div class="about-strip">
          <div><strong>${t("aboutTitle")}</strong><p>${t("aboutText")}</p></div>
          <div class="about-tag">18% illustrative rate · 1% fee</div>
        </div>
        <div class="section-heading faq-heading" id="faq">
          <p class="eyebrow">${t("faqEyebrow")}</p>
          <h2>${t("faqHeading")}</h2>
          <p>${t("faqLead")}</p>
        </div>
        <div class="faq-list">
          ${[
            ["faqKycQ", "faqKycA"],
            ["faqEmiQ", "faqEmiA"],
            ["faqFeeQ", "faqFeeA"],
            ["faqDataQ", "faqDataA"]
          ].map(([question, answer], index) => `<article class="faq-item"><button type="button" class="faq-question" data-faq="${index}" aria-expanded="false"><span>${t(question)}</span><span class="faq-plus">+</span></button><div class="faq-answer" data-faq-answer="${index}"><p>${t(answer)}</p></div></article>`).join("")}
        </div>
      </section>`;
  }

  function progressView() {
    return `<aside class="progress-card"><h2>${state.language === "hi" ? "आपकी यात्रा" : "Your journey"}</h2><ol class="progress-list">${steps.map((step, index) => {
      const complete = state.currentStep > index || state.screen === "dashboard";
      const active = state.currentStep === index && state.screen !== "welcome";
      return `<li class="progress-item ${active ? "active" : ""} ${complete ? "complete" : ""}"><span class="progress-number">${complete ? "✓" : index + 1}</span><span class="progress-label">${state.language === "hi" ? step.labelHi : step.label}</span></li>`;
    }).join("")}</ol><div class="progress-summary"><p>All actions are simulated. Nothing is sent to a bank, credit bureau or payment network.</p><span class="secure-note">${icon("lock")} Demo data stays in this browser</span></div></aside>`;
  }

  function screenShell(content) {
    const current = steps[Math.min(state.currentStep, steps.length - 1)];
    const title = state.screen === "dashboard" ? t("dashboardView") : state.language === "hi" ? current.titleHi : current.title;
    const lead = state.screen === "dashboard" ? t("dashboardLead") : t("workspaceLead");
    const micro = state.screen === "dashboard" ? t("journeyComplete") : `${state.language === "hi" ? "चरण" : "Step"} ${state.currentStep + 1} ${state.language === "hi" ? "में से" : "of"} ${steps.length}`;
    const mobileBack = state.currentStep > 0 && state.screen !== "dashboard" ? `<button class="mobile-nav-button" type="button" data-action="back">${icon("arrow", "icon rotate-left")} ${t("back")}</button>` : `<button class="mobile-nav-button" type="button" data-action="home">${icon("house")} ${t("home")}</button>`;
    return `<section class="app-view"><div class="app-intro"><div><p class="eyebrow">${t("workspace")}</p><h1>${title}</h1><p>${lead}</p></div><p class="micro-note">${micro}</p></div><div class="mobile-nav">${mobileBack}<span>${state.screen === "dashboard" ? t("journeyComplete") : `${state.currentStep + 1} / ${steps.length}`}</span><button class="mobile-nav-button" type="button" data-action="reset">${icon("refresh")} ${t("reset")}</button></div><div class="workspace">${progressView()}<div class="screen-card">${content}</div></div></section>`;
  }

  function actions(back = true, nextLabel = "Continue") {
    return `<div class="screen-actions">${back ? `<button class="button button-ghost" type="button" data-action="back">${icon("arrow", "icon rotate-left")} ${t("back")}</button>` : `<span class="muted-small">You can reset the demo any time.</span>`}<div class="right-actions"><button class="button button-primary" type="button" data-action="next">${nextLabel} ${icon("arrow")}</button></div></div>`;
  }

  function profileScreen() {
    const { name, email, phone } = state.profile;
    return `<div class="screen-heading"><p class="step-kicker">${t("profileStep")}</p><h2>${t("profileTitle")}</h2><p>${t("profileLead")}</p></div><button class="demo-fill" type="button" data-action="demo-data">${icon("spark")} ${t("demoFill")}</button><div class="form-grid"><div class="field full"><label for="profile-name">${t("fullName")}</label><input class="input" id="profile-name" data-field="profile.name" value="${escapeHtml(name)}" placeholder="e.g. Sourav Nayak" autocomplete="name" /></div><div class="field"><label for="profile-email">${t("email")}</label><input class="input" id="profile-email" data-field="profile.email" value="${escapeHtml(email)}" placeholder="you@example.test" type="email" autocomplete="email" /></div><div class="field"><label for="profile-phone">${t("mobile")}</label><input class="input" id="profile-phone" data-field="profile.phone" value="${escapeHtml(phone)}" placeholder="90000 00000" inputmode="tel" autocomplete="tel" /></div></div><div class="notice info">${icon("info")}<div><strong>${t("whyAsk")}</strong> ${t("profileNote")}</div></div>${actions(false, t("continueVerification"))}`;
  }

  function verifyScreen() {
    const { otpSent, verified, consent } = state.kyc;
    return `<div class="screen-heading"><p class="step-kicker">${t("verifyStep")}</p><h2>${t("verifyTitle")}</h2><p>${t("verifyLead")}</p></div><div class="otp-box"><div class="field"><label for="otp">${t("otpLabel")}</label><input class="input otp-input" id="otp" data-field="otp" value="" placeholder="6-digit OTP" inputmode="numeric" maxlength="6" ${verified ? "disabled" : ""} /></div><button class="button button-secondary" type="button" data-action="send-otp" ${verified ? "disabled" : ""}>${otpSent ? t("resendOtp") : t("sendOtp")}</button></div>${otpSent && !verified ? `<p class="otp-hint">${t("otpHint")} <strong>123456</strong>. This code is not sent anywhere.</p>` : ""}${verified ? `<div class="notice success">${icon("check")}<div><strong>${t("otpSuccess")}</strong> ${t("otpSuccessBody")}</div></div>` : ""}<label class="check-row"><input type="checkbox" data-field="kyc.consent" ${consent ? "checked" : ""} /><span>${t("kycConsent")} <a href="#privacy" data-action="noop">${t("demoNote")}</a>.</span></label>${actions(true, t("continueRental"))}`;
  }

  function rentalScreen() {
    const { city, monthlyRent, deposit, moveIn } = state.rental;
    return `<div class="screen-heading"><p class="step-kicker">${t("rentalStep")}</p><h2>${t("rentalTitle")}</h2><p>${t("rentalLead")}</p></div><div class="rent-layout"><div><div class="form-grid"><div class="field"><label for="city">${t("city")}</label><select class="select" id="city" data-field="rental.city"><option ${city === "Bengaluru" ? "selected" : ""}>Bengaluru</option><option ${city === "Mumbai" ? "selected" : ""}>Mumbai</option><option ${city === "Pune" ? "selected" : ""}>Pune</option><option ${city === "Hyderabad" ? "selected" : ""}>Hyderabad</option><option ${city === "Chennai" ? "selected" : ""}>Chennai</option></select></div><div class="field"><label for="move-in">${t("moveIn")} <span class="field-hint">${t("optional")}</span></label><input class="input" id="move-in" data-field="rental.moveIn" value="${escapeHtml(moveIn)}" type="date" /></div><div class="field"><label for="rent">${t("monthlyRent")}</label><input class="input" id="rent" data-field="rental.monthlyRent" value="${escapeHtml(monthlyRent)}" type="number" min="1000" step="500" /></div><div class="field"><label for="deposit">${t("securityDeposit")}</label><input class="input" id="deposit" data-field="rental.deposit" value="${escapeHtml(deposit)}" type="number" min="30000" max="150000" step="5000" /></div></div><div class="range-wrap"><div class="range-label"><label for="deposit-range">${t("adjustDeposit")}</label><output id="deposit-output">${money(deposit)}</output></div><input id="deposit-range" data-field="rental.deposit" type="range" min="30000" max="150000" step="5000" value="${escapeHtml(deposit)}" /><div class="range-hint"><span>₹30,000</span><span>₹1,50,000</span></div></div></div><div class="deposit-card"><p>Indicative loan amount</p><strong id="deposit-card-amount">${money(deposit)}</strong><span>${t("matchesDeposit")}</span><div class="notice" style="margin-top:20px;color:#c9e5f0;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.13)">${icon("house")}<div>${t("keepEasy")}</div></div></div></div>${actions(true, t("checkEligibility"))}`;
  }

  function eligibilityScreen() {
    const checked = state.eligibility.checked;
    const consent = state.eligibility.consent;
    const processing = state.eligibilityProcessing;
    return `<div class="screen-heading"><p class="step-kicker">${t("eligibilityStep")}</p><h2>${t("eligibilityTitle")}</h2><p>${t("eligibilityLead")}</p></div><div class="eligibility-card ${processing ? "is-processing" : checked ? "is-complete" : ""}">${processing ? `<div class="eligibility-icon pulse-icon"><span class="spinner"></span></div><h3>${t("checking")}</h3><p>We are animating the fictional decision so the flow feels like a real digital lending app.</p><div class="loading-line"><span></span></div>` : checked ? `<div class="eligibility-icon success-pop">${icon("check")}</div><h3>${t("eligibleTitle")}</h3><p>${t("eligibleBody")}</p><div class="eligibility-result"><div class="result-stat"><b>${money(getLoanAmount())}</b><span>${t("depositMatched")}</span></div><div class="result-stat"><b>${ANNUAL_RATE}%</b><span>${t("illustrativeRate")}</span></div><div class="result-stat"><b>${PROCESSING_FEE_RATE}%</b><span>${t("processingFee")}</span></div></div>` : `<div class="eligibility-icon">${icon("spark")}</div><h3>${t("readyTitle")}</h3><p>${t("readyBody")}</p><button class="button button-dark" type="button" data-action="check-eligibility">${t("runDemoCheck")} ${icon("arrow")}</button>`}</div>${checked ? `<label class="check-row"><input type="checkbox" data-field="eligibility.consent" ${consent ? "checked" : ""} /><span>${t("eligibilityConsent")}</span></label>` : processing ? "" : `<div class="notice warning">${icon("info")}<div>${t("eligibilityWarning")}</div></div>`}${actions(true, t("viewOffer"))}`;
  }

  function offerScreen() {
    const tenure = Number(state.offer.tenure);
    const loan = getLoanAmount();
    const emi = getEmi();
    const fee = getFee();
    const received = loan - fee;
    return `<div class="screen-heading"><p class="step-kicker">${t("offerStep")}</p><h2>${t("offerTitle")}</h2><p>${t("offerLead")}</p></div><div class="offer-layout"><div class="calculator"><h3>${t("emiCalculator")}</h3><div class="calc-row"><span>${t("loanAmount")}</span><b>${money(loan)}</b></div><div class="calc-row"><span>${t("annualInterest")}</span><b>${ANNUAL_RATE}% <small>(illustrative)</small></b></div><div class="calc-row"><span>${t("tenureLabel")}</span><div class="tenure-options">${[6, 9, 12, 18].map((months) => `<button class="tenure-button ${months === tenure ? "selected" : ""}" type="button" data-tenure="${months}">${months} mo</button>`).join("")}</div></div><div class="emi-result"><span>${t("estimatedEmi")}</span><strong>${money(emi)}</strong><small>${tenure} ${t("instalments")} · ${t("totalRepayment")} ${money(getTotalRepayment())}</small></div></div><div class="offer-side"><div class="offer-side-card"><span class="side-label">${t("processingFee")} · ${PROCESSING_FEE_RATE}%</span><b>${money(fee)}</b><p>${t("feeShown")}</p></div><div class="offer-side-card"><span class="side-label">${t("estimatedDisbursement")}</span><b>${money(received)}</b><p>${t("depositLessFee")}</p></div><div class="offer-side-card"><span class="side-label">${t("loanPurpose")}</span><b>${t("rentalDepositPurpose")}</b><p>${escapeHtml(state.rental.city)} · ${escapeHtml(state.profile.name || "Demo customer")}</p></div></div></div><label class="check-row"><input type="checkbox" data-field="offer.accepted" ${state.offer.accepted ? "checked" : ""} /><span>${t("acceptOffer")}</span></label><p class="assumption">${t("calculationNote")}</p>${actions(true, t("continueUpi"))}`;
  }

  function disbursementScreen() {
    const complete = state.disbursement.complete;
    const processing = state.disbursement.processing;
    return `<div class="disbursement"><div class="disbursement-icon ${processing ? "is-processing" : complete ? "success-pop" : ""}">${processing ? `<span class="spinner"></span>` : icon(complete ? "check" : "send")}</div><div class="screen-heading"><p class="step-kicker">${t("disbStep")}</p><h2>${processing ? t("sending") : complete ? t("disbCompleteTitle") : t("disbTitle")}</h2><p>${processing ? "The prototype is animating the hand-off. No payment network is contacted." : complete ? t("disbCompleteLead") : t("disbLead")}</p></div>${complete ? `<span class="success-badge">${icon("check")} ${t("disbSuccess")}</span><div class="transaction-card"><div><span>${t("amountSent")}</span><b>${money(getLoanAmount() - getFee())}</b></div><div><span>${t("upiHandle")}</span><b>${escapeHtml(state.disbursement.upi)}</b></div><div><span>${t("reference")}</span><b>${escapeHtml(state.disbursement.reference)}</b></div><div><span>${t("time")}</span><b>${formatDate(today())}</b></div></div>${actions(false, t("openDashboard"))}` : processing ? `<div class="transfer-steps"><span class="active">1. Validating demo handle</span><span>2. Creating fictional reference</span><span>3. Updating repayment view</span></div>${actions(true, "Processing…")}` : `<div class="upi-box"><div class="field"><label for="upi">${t("fictionalUpi")}</label><input class="input" id="upi" data-field="disbursement.upi" value="${escapeHtml(state.disbursement.upi)}" placeholder="sourav.demo@upi" /></div><button class="button button-primary" type="button" data-action="disburse">${t("sendDemoFunds")} ${icon("send")}</button></div><div class="notice info" style="max-width:500px;margin:20px auto 0;text-align:left">${icon("lock")}<div>${t("upiNotice")}</div></div>${actions(true, t("reviewDisbursement"))}`}</div>`;
  }

  function loanHistoryView() {
    const history = [
      { label: t("applicationStarted"), detail: formatDate(today()), done: true, icon: "card" },
      { label: t("kycCompleted"), detail: state.kyc.verified ? formatDate(today()) : t("notYet"), done: state.kyc.verified, icon: "shield" },
      { label: t("offerAccepted"), detail: state.offer.accepted ? formatDate(today()) : t("notYet"), done: state.offer.accepted, icon: "wallet" },
      { label: t("fundsSent"), detail: state.disbursement.complete ? formatDate(today()) : t("notYet"), done: state.disbursement.complete, icon: "send" }
    ];
    return `<div class="loan-history"><div class="history-head"><div><h3>${t("loanHistory")}</h3><p>${t("historyLead")}</p></div><button class="button button-secondary button-small" type="button" data-action="download-receipt">${icon("download")} ${t("downloadReceipt")}</button></div><div class="history-timeline">${history.map((item) => `<div class="history-item ${item.done ? "done" : "pending"}"><span class="history-icon">${icon(item.icon)}</span><div><strong>${item.label}</strong><span>${item.detail}</span></div><b>${item.done ? "✓" : "·"}</b></div>`).join("")}</div></div>`;
  }

  function downloadReceipt() {
    const receipt = `<!doctype html><html><head><meta charset="utf-8"><title>RentBridge demo receipt</title><style>body{font-family:Arial,sans-serif;color:#14283f;max-width:700px;margin:40px auto;padding:0 20px}header{background:#0a2342;color:white;padding:24px;border-radius:14px}h1{margin:0 0 6px}p{line-height:1.5;color:#617187}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:24px 0}.card{padding:16px;border:1px solid #d9e2ec;border-radius:10px}.label{display:block;color:#617187;font-size:12px}.value{display:block;margin-top:5px;font-size:18px;font-weight:700}.note{padding:14px;background:#eff8fb;border-radius:10px;font-size:13px}</style></head><body><header><h1>RentBridge</h1><div>Simulated rental deposit loan receipt</div></header><p>Generated for the classroom prototype. No payment was made and no real financial account was contacted.</p><div class="grid"><div class="card"><span class="label">Customer</span><span class="value">${escapeHtml(state.profile.name || "Demo customer")}</span></div><div class="card"><span class="label">Reference</span><span class="value">${escapeHtml(state.disbursement.reference || "RB-DEMO")}</span></div><div class="card"><span class="label">Loan amount</span><span class="value">${money(getLoanAmount())}</span></div><div class="card"><span class="label">Estimated disbursement</span><span class="value">${money(getLoanAmount() - getFee())}</span></div><div class="card"><span class="label">Monthly EMI</span><span class="value">${money(getEmi())}</span></div><div class="card"><span class="label">Tenure</span><span class="value">${state.offer.tenure} months</span></div></div><div class="note">Illustrative assumptions: ${ANNUAL_RATE}% annual interest rate and ${PROCESSING_FEE_RATE}% processing fee. This receipt is for demonstration only.</div></body></html>`;
    const blob = new Blob([receipt], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rentbridge-demo-receipt.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(t("receiptReady"));
  }

  function repaymentScreen() {
    state.screen = "dashboard";
    const tenure = Number(state.offer.tenure);
    const paid = Math.min(state.paidInstallments, tenure);
    const remaining = Math.max(tenure - paid, 0);
    const progress = Math.round((paid / tenure) * 100);
    const nextDue = addDays(today(), 30);
    const rows = Array.from({ length: tenure }, (_, index) => {
      const installment = index + 1;
      const status = installment <= paid ? "paid" : installment === paid + 1 ? "next" : "upcoming";
      const date = addDays(today(), 30 * installment);
      const label = status === "paid" ? "Paid in demo" : status === "next" ? "Next due" : "Upcoming";
      return `<tr><td>${installment}</td><td>${formatDate(date)}</td><td><span class="table-status ${status}"><i></i>${label}</span></td><td>${money(getEmi())}</td></tr>`;
    }).join("");
    return `<div class="dashboard-header"><div><p class="step-kicker">Step 7 · Repayment dashboard</p><h2>RentBridge, at a glance.</h2><p>Your simulated loan is active. Here’s what the repayment plan looks like.</p></div><div class="dashboard-header-actions"><span class="success-badge">${icon("check")} ${t("activeDemoLoan")}</span><button class="button button-secondary button-small" type="button" data-action="download-receipt">${icon("download")} ${t("downloadReceipt")}</button></div></div><div class="dashboard-stats"><div class="dashboard-stat"><span>${t("outstanding")}</span><strong>${money(getEmi() * remaining)}</strong><small>${remaining} ${t("remaining")}</small></div><div class="dashboard-stat"><span>${t("monthlyEmi")}</span><strong>${money(getEmi())}</strong><small>${tenure} instalments</small></div><div class="dashboard-stat"><span>${t("nextDue")}</span><strong>${remaining ? formatDate(nextDue) : "Complete"}</strong><small>${remaining ? "30-day cycle" : "All paid"}</small></div><div class="dashboard-stat accent"><span>${t("progress")}</span><strong>${progress}%</strong><small>${paid} ${t("paid")} · ${remaining} ${t("remaining")}</small></div></div><div class="dashboard-grid"><div class="dashboard-hero"><span class="dash-label">${t("outstanding")}</span><strong>${money(getEmi() * remaining)}</strong><span class="dash-sub">${remaining ? `${remaining} of ${tenure} instalments remaining` : t("demoLoanFullyRepaid")}</span><div class="dashboard-hero-meta"><div><span>${t("monthlyEmi")}</span><b>${money(getEmi())}</b></div><div><span>${t("nextDue")}</span><b>${remaining ? formatDate(nextDue) : "Complete"}</b></div></div></div><div class="summary-card"><h3>${t("loanSummary")}</h3><div class="summary-row"><span>${t("purpose")}</span><b>${t("rentalDepositPurpose")}</b></div><div class="summary-row"><span>${t("principal")}</span><b>${money(getLoanAmount())}</b></div><div class="summary-row"><span>${t("tenure")}</span><b>${tenure} months</b></div><div class="summary-row"><span>${t("rate")}</span><b>${ANNUAL_RATE}% illustrative</b></div></div></div><div class="repayment-card"><div class="repayment-card-head"><h3>${t("progress")}</h3><span>${paid} ${t("paid")} · ${remaining} ${t("remaining")}</span></div><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div><div class="repayment-foot"><span>${money(paid * getEmi())} ${t("paid")}</span><span>${money(getTotalRepayment())} ${t("totalScheduled")}</span></div><div class="repayment-table-wrap"><table class="repayment-table"><thead><tr><th>#</th><th>Due date</th><th>Status</th><th>EMI</th></tr></thead><tbody>${rows}</tbody></table></div><div class="screen-actions"><button class="button button-secondary" type="button" data-action="reset">${icon("refresh")} ${t("reset")}</button><div class="right-actions"><button class="button button-primary" type="button" data-action="pay-emi" ${remaining ? "" : "disabled"}>${remaining ? t("simulateNext") : t("demoLoanFullyRepaid")} ${icon("arrow")}</button></div></div></div>${loanHistoryView()}`;
  }

  function render() {
    applyTheme();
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
      if (action === "theme-toggle") toggleTheme();
      if (action === "language-toggle") toggleLanguage();
      if (action === "demo-data") applyDemoData();
      if (action === "send-otp") { state.kyc.otpSent = true; saveState(); render(); showToast("Demo OTP ready. Use 123456 to verify."); }
      if (action === "check-eligibility") {
        if (state.eligibilityProcessing || state.eligibility.checked) return;
        state.eligibilityProcessing = true;
        render();
        setTimeout(() => {
          state.eligibilityProcessing = false;
          state.eligibility.checked = true;
          saveState();
          render();
          showToast("Indicative eligibility check complete.");
        }, 850);
      }
      if (action === "next") goNext();
      if (action === "back") goBack();
      if (action === "disburse") {
        const upi = state.disbursement.upi.trim();
        if (!upi || !upi.includes("@")) { showToast("Use a fictional UPI ID such as sourav.demo@upi."); return; }
        if (state.disbursement.processing || state.disbursement.complete) return;
        state.disbursement.processing = true;
        render();
        setTimeout(() => {
          state.disbursement.processing = false;
          state.disbursement.complete = true;
          state.disbursement.reference = "RB" + Math.floor(100000 + Math.random() * 899999);
          saveState();
          render();
          showToast("Demo funds sent. No payment network was contacted.");
        }, 1000);
      }
      if (action === "download-receipt") downloadReceipt();
      if (action === "pay-emi") markAsPaid();
      if (action === "noop") event.preventDefault();
      return;
    }
    const faqButton = event.target.closest("[data-faq]");
    if (faqButton) {
      const answer = document.querySelector(`[data-faq-answer="${faqButton.dataset.faq}"]`);
      const isOpen = faqButton.getAttribute("aria-expanded") === "true";
      faqButton.setAttribute("aria-expanded", String(!isOpen));
      faqButton.classList.toggle("open", !isOpen);
      if (answer) answer.classList.toggle("open", !isOpen);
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
