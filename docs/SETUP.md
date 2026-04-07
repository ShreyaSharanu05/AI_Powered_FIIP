## ═══════════════════════════════════════════════
##  FIIP — COMPLETE PROJECT SETUP GUIDE (WINDOWS)
## ═══════════════════════════════════════════════

# ──────────────────────────────────────────────────────────────
# STEP 1: INSTALL PREREQUISITES (do this once)
# ──────────────────────────────────────────────────────────────

# 1a. Install Node.js (v18+)
#     → https://nodejs.org/en/download  (choose LTS)

# 1b. Install Python (3.11+)
#     → https://www.python.org/downloads/
#     ✓ CHECK "Add Python to PATH" during install

# 1c. Install VS Code
#     → https://code.visualstudio.com/

# 1d. Install MongoDB Community (local database)
#     → https://www.mongodb.com/try/download/community
#     OR use MongoDB Atlas (free cloud): https://www.mongodb.com/atlas

# 1e. Install Git
#     → https://git-scm.com/download/win

# ──────────────────────────────────────────────────────────────
# STEP 2: CREATE VS CODE PROJECT
# ──────────────────────────────────────────────────────────────

# 2a. Open Terminal in VS Code: Ctrl + `  (backtick)

# 2b. Navigate to where you want the project:
cd C:\Users\YourName\Projects

# 2c. Create the project folder:
mkdir fiip
cd fiip

# 2d. Open VS Code in this folder:
code .

# ──────────────────────────────────────────────────────────────
# STEP 3: SET UP FRONTEND (React + Vite)
# ──────────────────────────────────────────────────────────────

# In VS Code terminal:
cd C:\Users\YourName\Projects\fiip

# Create React app with Vite:
npm create vite@latest frontend -- --template react
cd frontend

# Install dependencies:
npm install
npm install recharts

# Copy the files:
#   → src/App.jsx         (from this project)
#   → src/data/companies.js  (from this project)
#   → src/main.jsx        (already exists, leave it)

# Start the dev server:
npm run dev
# → Opens at http://localhost:5173

# ──────────────────────────────────────────────────────────────
# STEP 4: SET UP BACKEND (Python + FastAPI)
# ──────────────────────────────────────────────────────────────

# Open a NEW terminal (Ctrl+Shift+` in VS Code):
cd C:\Users\YourName\Projects\fiip\backend

# Create virtual environment:
python -m venv venv

# Activate it (Windows):
venv\Scripts\activate
# You'll see (venv) in your terminal

# Install all Python packages:
pip install -r requirements.txt

# Create .env file (in backend folder):
# Add these lines:
#   MONGODB_URI=mongodb://localhost:27017
#   OPENAI_API_KEY=sk-your-key-here   (optional, for chat feature)

# Train ML models first:
cd ml
python ml_models.py
# → Will create ./models/ folder with trained .pkl files

# Start the API server:
cd ..
uvicorn api.main:app --reload --port 8000
# → API runs at http://localhost:8000
# → API docs at http://localhost:8000/docs  ← very useful!

# ──────────────────────────────────────────────────────────────
# STEP 5: RECOMMENDED VS CODE EXTENSIONS
# ──────────────────────────────────────────────────────────────

# Install these from VS Code Extensions panel (Ctrl+Shift+X):
# • Python (Microsoft)
# • Pylance
# • ESLint
# • Prettier
# • ES7+ React/Redux/React-Native snippets
# • MongoDB for VS Code
# • REST Client (to test APIs without Postman)
# • GitLens

# ──────────────────────────────────────────────────────────────
# STEP 6: FOLDER STRUCTURE OVERVIEW
# ──────────────────────────────────────────────────────────────

# fiip/
# ├── frontend/                  ← React app (Vite)
# │   ├── src/
# │   │   ├── App.jsx            ← Main app (all pages)
# │   │   ├── main.jsx           ← Entry point
# │   │   └── data/
# │   │       └── companies.js   ← Static company data (90 companies)
# │   └── package.json
# │
# ├── backend/                   ← Python FastAPI
# │   ├── api/
# │   │   └── main.py            ← All API routes
# │   ├── ml/
# │   │   ├── ml_models.py       ← All 4 ML models
# │   │   └── models/            ← Saved .pkl files (after training)
# │   ├── data/
# │   │   └── schemas/           ← MongoDB schemas
# │   ├── scrapers/              ← Web scraping scripts (build later)
# │   └── requirements.txt       ← Python dependencies
# │
# ├── docs/
# │   └── SETUP.md               ← This file!
# └── .env                       ← API keys (never commit this!)

# ──────────────────────────────────────────────────────────────
# STEP 7: CONNECT FRONTEND → BACKEND (when ready)
# ──────────────────────────────────────────────────────────────

# In frontend/src/App.jsx, replace static data calls with:
#
# const API_BASE = "http://localhost:8000";
#
# // Example: Fetch companies
# const res = await fetch(`${API_BASE}/companies/payments`);
# const data = await res.json();
#
# // Example: Get ML predictions
# const pred = await fetch(`${API_BASE}/predict/phonepe`, { method: "POST" });
# const predictions = await pred.json();
#
# // Example: Get recommendations
# const recs = await fetch(`${API_BASE}/recommend`, {
#   method: "POST",
#   headers: { "Content-Type": "application/json" },
#   body: JSON.stringify({
#     risk_appetite: "moderate",
#     investment_horizon: "medium",
#     preferred_categories: ["payments", "wealthtech"]
#   })
# });

# ──────────────────────────────────────────────────────────────
# QUICK REFERENCE COMMANDS
# ──────────────────────────────────────────────────────────────

# Start frontend:      cd frontend && npm run dev
# Start backend:       cd backend && venv\Scripts\activate && uvicorn api.main:app --reload
# Train ML models:     cd backend && venv\Scripts\activate && python ml/ml_models.py
# API docs:            http://localhost:8000/docs
# Frontend:            http://localhost:5173



<!-- // ============================================================
// REFERENCES
// All corrections are grounded in the following sources,
// accessed between March–April 2026.
// ============================================================
//
// PAYTM
//   [1] Paytm FY25 Annual Report — https://paytm.com/document/ir/agm/fy/-25/Paytm_Annual_Report_2025.pdf
//   [2] Tracxn Paytm Profile — https://tracxn.com/d/companies/paytm/
//   [3] PitchBook Paytm — https://pitchbook.com/profiles/company/39605-77
//   [4] Wikipedia Paytm — https://en.wikipedia.org/wiki/Paytm
//
// PHONEPE
//   [5] PhonePe FY25 Revenue / IPO filing — https://www.medianama.com/2025/09/223-1-5b-ipo-phonepe-7631-cr-revenue-fy25-loss/
//   [6] Entrackr PhonePe FY25 — https://entrackr.com/fintrackr/phonepe-posts-rs-7115-cr-revenue-and-rs-630-cr-adjusted-pat-in-fy25-10487742
//   [7] PhonePe press release FY24 — https://www.phonepe.com/press/phonepe-grows-revenue-at-74-y-o-y-and-turns-adjusted-pat-positive/
//   [8] Tracxn PhonePe — https://tracxn.com/d/companies/phonepe/
//   [9] Wikipedia PhonePe — https://en.wikipedia.org/wiki/PhonePe
//   [10] PitchBook PhonePe — https://pitchbook.com/profiles/company/156397-78
//
// RAZORPAY
//   [11] Tracxn Razorpay — https://tracxn.com/d/companies/razorpay/
//   [12] Inc42 Razorpay FY24 — https://inc42.com/buzz/razorpays-fy24-profit-jumps-4-5x-to-inr-34-cr/
//   [13] Inc42 Razorpay FY24 PAT — https://inc42.com/buzz/razorpay-logs-4-85x-increase-in-pat-revenue-up-by-9/
//   [14] CoinLaw Razorpay Statistics — https://coinlaw.io/razorpay-statistics/
//
// BHARATPE
//   [15] Tracxn BharatPe — https://tracxn.com/d/companies/bharatpe/
//   [16] Entrackr BharatPe FY25 — https://entrackr.com (via Inc42 FY25 tracker)
//   [17] Inc42 FY25 Financial Tracker — https://inc42.com/features/fy25-financial-tracker-tracking-the-financial-performance-of-indian-startups/
//
// CRED
//   [18] Entrackr CRED FY25 — https://entrackr.com/news/cred-reports-rs-2735-cr-revenue-in-fy25-operating-losses-fall-51-11058243
//   [19] Tracxn CRED — https://tracxn.com/d/companies/cred/
//   [20] CBInsights CRED — https://www.cbinsights.com/company/cred-3/financials
//
// ZERODHA
//   [21] Entrackr Zerodha FY25 — https://entrackr.com/fintrackr/zerodha-cash-reserve-stands-at-rs-22679-cr-in-fy25-10799921
//   [22] Inc42 Zerodha FY24 — https://inc42.com/buzz/zerodhas-revenue-nears-inr-10000-cr-mark/
//   [23] Business Standard Zerodha FY24 — https://www.business-standard.com/companies/start-ups/zerodha-profit-jumps-61-5-in-fy24-ceo-warns-of-regulatory-challenges-124092501126_1.html
//   [24] Tracxn Zerodha — https://tracxn.com/d/companies/zerodha/
//   [25] ipocentral.in Zerodha Valuation — https://ipocentral.in/zerodha-market-cap-valuation-financial-overview/
//
// GROWW
//   [26] YourStory Groww FY25 / Series F — https://yourstory.com/2025/06/ipo-bound-groww-reports-3x-jump-fy25-profit-raises--200m-7b-valuation
//   [27] Paytm Money Groww IPO Review — https://www.paytmmoney.com/blog/groww-ipo-review-strengths-risks-what-the-numbers-reveal/
//   [28] Screener Groww (Billionbrains) — https://www.screener.in/company/GROWW/consolidated/
//   [29] PitchBook Groww — https://pitchbook.com/profiles/company/224435-62
//   [30] CBInsights Groww — https://www.cbinsights.com/company/groww/financials
//
// ANGEL ONE
//   [31] Tracxn Angel One — https://tracxn.com/d/legal-entities/india/angel-one-limited/
//   [32] Equitymaster Angel One FY25 — https://www.equitymaster.com/research-it/annual-results-analysis/ANGE/
//   [33] Screener Angel One — https://www.screener.in/company/ANGELONE/consolidated/
//   [34] Zerodha Markets Angel One live data — https://zerodha.com/markets/stocks/NSE/ANGELONE/
//
// LENDINGKART
//   [35] Tracxn Lendingkart — https://tracxn.com/d/companies/lendingkart/
//   [36] Inc42 FY25 Financial Tracker (Lendingkart loss) — https://inc42.com/features/fy25-financial-tracker-tracking-the-financial-performance-of-indian-startups/
//
// GENERAL / SECTOR
//   [37] India Unicorn Report 2025 — https://bhavyasharmaandassociates.com/reports/top-100-startups-2026.html
//   [38] MobiKwik IPO (Dec 2024) — public NSE SME listing news
// ============================================================ -->
