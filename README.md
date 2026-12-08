# TRADESTEP

A polished beginner-first Indian stock market learning and paper-trading website.

## Run locally

1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm start
   ```

5. Open http://localhost:3000

## Features

- Responsive dashboard with learning progress and simulated portfolio.
- 10-part Indian stock market learning path.
- Lesson viewer with short explanations and knowledge checks.
- Staged paper-trading levels with illustrative per-share price bands.
- Virtual buy/sell orders, holdings, wallet and order history.
- Progression based on lessons, quizzes, risk knowledge and practice habits — never profit alone.
- Video learning library with clearly marked demo video placeholders.
- Guidance session request form and customer-care ticket inbox (local demo).
- Browser-local demo persistence.

## Important financial and technical limitations

This is an educational prototype only. It does not place real orders and does not connect to a broker, exchange, demat account, payment provider, KYC service or live market data. All displayed stock prices are illustrative demo values, not live quotes or investment recommendations.

The first levels use illustrative per-share price bands (₹100–₹200, then up to ₹1,000, etc.). A lower share price does not mean a company is safer or cheaper in valuation terms.

Live trading must not be enabled merely because a learner has made a profit in the simulator. Any future real-money functionality requires a properly authorised broker integration, secure server-side systems, eligibility and suitability checks, clear risk disclosures, legal/regulatory review, privacy/security controls and professional security testing in each supported jurisdiction. Never store broker credentials in this front-end application.

Demo profile, portfolio and support tickets are stored in the browser's localStorage. Do not enter real passwords, payment details, identity documents or other sensitive information. The support form does not contact a staffed customer-care team.

## Project structure

- `server.js` — Express server
- `public/index.html` — application shell
- `public/style.css` — responsive visual design
- `public/app.js` — learning, paper-trading and support interactions

## Deployment

Deploy as a Node.js app on a host that supports Express. Set the build/install step to `npm install` and start command to `npm start`. The host supplies the public URL. Add secure backend services and complete regulatory review before any production financial use.


## Progressive practice levels

The simulator gradually expands the illustrative share-price range as learners complete knowledge-check modules:

1. Level 1: ₹100–₹200
2. Level 2: ₹200–₹500
3. Level 3: ₹1,000–₹1,500
4. Level 4: Up to ₹5,000
5. Level 5: Up to ₹10,000

After all 10 learning modules are completed, the learner graduates from staged restrictions and can place virtual buy or sell orders for any instrument available in the simulator. This remains paper trading only; it does not place real-money orders.
TRADESTEP deployment update
