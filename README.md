# RentBridge

RentBridge is a complete static mobile-responsive prototype for the Fintech Lending App assignment (Option 1). It demonstrates a rental security deposit loan for young professionals from registration through repayment.

Built by **Sourav Nayak**.

## What is included

- Welcome/about screen that explains the customer problem and the project option.
- Fictional demo registration data.
- Simulated KYC OTP verification (`123456`).
- Explicit consent before KYC and before the indicative loan offer.
- Rental city, rent, move-in date and security deposit details.
- Deterministic simulated eligibility check.
- Interactive EMI calculator using an 18% illustrative annual rate and 1% processing fee.
- Offer acceptance.
- Fictional UPI handle and simulated disbursement.
- Repayment dashboard with a sample schedule and simulated EMI payments.
- Loan history timeline and downloadable HTML demo receipt.
- FAQ section covering KYC, EMI, processing fee and demo safety.
- Light/dark theme toggle and English/Hindi preview toggle.
- Mobile-friendly journey navigation and animated eligibility/UPI states.
- Reset button and browser-local demo state.

## Run locally

No build tool or external dependency is required.

1. Open `index.html` directly in a browser, or serve the folder with any static server.
2. For a local server, run `python3 -m http.server 8000` from this folder.
3. Open `http://localhost:8000`.
4. Click **Start the demo** and then **Load Sourav’s demo data**.

## GitHub Pages deployment

1. Create a GitHub repository and add `index.html`, `styles.css`, `app.js` and `README.md` to the repository root.
2. Push the files to the default branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and the `/ (root)` folder, then save.
5. GitHub will provide the public Pages URL after the deployment finishes.

There is no build command, server code or environment variable. That is why the prototype can be hosted as a standard GitHub Pages site.

## Demo safety

This is a classroom prototype. The OTP, eligibility decision, interest rate, processing fee, UPI transfer and repayment actions are simulated in the browser. No real personal information, credit bureau, bank account, UPI app or payment gateway is connected.

## Calculation assumptions

- Annual interest rate: 18% illustrative assumption.
- Processing fee: 1% of the simulated loan amount.
- EMI: standard reducing-balance monthly EMI formula.
- The estimated disbursement shown in the offer is loan amount less the illustrative processing fee.
