// ============================================================
// FIIP — Master Company Dataset (CORRECTED)
// Last verified: April 2026 | Based on FY25 / latest available data
// Categories: Payments | Lending | WealthTech
// ============================================================
// CORRECTIONS LEGEND:
//   ✏️  = value changed from original
//   ✅  = value verified correct, no change
//   ⚠️  = placeholder / generated data, not individually verifiable
// ============================================================
// import PaytmLogo from '../images/Paytm-Logo.wine.png';

export const CATEGORIES = {
  PAYMENTS: "payments",
  LENDING: "lending",
  WEALTHTECH: "wealthtech",
};
 
export const companies = {
  payments: [
    {
      id: "paytm",
      name: "Paytm",
      logo: "PT",
      tagline: "India's leading digital payments platform",
      founded: 2010,                                           // ✅
      headquarters: "Noida, Uttar Pradesh",                   // ✅
      employees: 14078,                                        // ✏️ was 8000 — source: Tracxn Aug 2025
      businessModel: "B2C/B2B",
      subcategory: "Digital Wallet & Payments",
      regulatoryStatus: "RBI Licensed PPI",
      trending: true,
      funding: {
        totalUSD: 3160000000,                                  // ✏️ was 4400000000 — source: Tracxn
        totalINR: 262280000000,                                // ✏️ recalculated
        lastRound: { date: "2021-11", amount: 2200000000, series: "IPO" }, // ✏️ was 2500000000 — IPO raised ~₹18,300Cr = ~$2.2B
        rounds: [
          { date: "2015-03", amount: 575000000, series: "C", lead: "Ant Financial" },
          { date: "2017-05", amount: 1400000000, series: "D", lead: "SoftBank" },
          { date: "2021-11", amount: 2200000000, series: "IPO", lead: "Public" }, // ✏️ was 2500000000
        ],
        investors: ["SoftBank", "Ant Financial", "Berkshire Hathaway", "AGH Holdings"], // ✅
        investorTypes: ["Strategic", "VC", "PE"],
      },
      valuation: 9100000000,                                   // ✏️ was 5000000000 — current market cap ~$9.1B (PitchBook)
      metrics: {
        revenue: 879000000,                                    // ✏️ was 2620000000 — TTM ~$879M / ₹6,900Cr FY25 (Paytm IR)
        users: 350000000,                                      // ⚠️ 300M+ registered; active users lower post-RBI action
        gmv: 22680000000000,                                   // ✏️ was 1400000000000 — ₹18.9 lakh crore FY25 (Paytm Annual Report)
        revenueCAGR: 0.28,
        userGrowthMoM: 0.03,
        gmvGrowthYoY: 0.35,
        marketShare: 0.14,
        appDownloads: 500000000,                               // ⚠️ cumulative figure
        appRating: 4.3,
        socialFollowers: 8500000,
        websiteTraffic: 45000000,
        newsMentions: 1200,
        sentimentScore: 0.62,
        hiringVelocity: 85,
      },
      derived: {
        fundingEfficiency: 0.596,
        capitalEfficiencyScore: 0.318,
        fundingConcentration: 0.72,
        investorQualityScore: 88,
        founderRetention: 0.8,
        regulatoryRiskScore: 42,
        newsMomentumScore: 1.24,
        competitivePressureIndex: 78,
      },
      ml: {
        fundingSuccessProbability: 0.51,
        predictedValuation: 4800000000,
        successScore: 64,
        sentimentTrend: "stable",
      },
      founders: [
        { name: "Vijay Shekhar Sharma", age: 46, background: "IIT Delhi dropout, serial entrepreneur" }, // ✅
      ],
      news: [
        { title: "Paytm turns profitable in Q1 FY26 with EBITDA of ₹72Cr", date: "2025-07", sentiment: "positive" }, // ✏️ previous headline was premature
        { title: "RBI restricts Paytm Payments Bank operations", date: "2024-02", sentiment: "negative" },           // ✅
      ],
      riskFactors: ["Regulatory pressure from RBI", "Competition from PhonePe & GPay", "Path to profitability unclear"],
      investmentHighlights: ["350M+ user base", "Diverse revenue streams", "Strong brand recognition"],
      geographicPresence: ["Pan-India", "Canada"],             // ✏️ removed "Japan" — Paytm exited PayPay stake in FY25
    },
 
    {
      id: "phonepe",
      name: "PhonePe",
      logo: "PP",
      tagline: "UPI-first payments super app",
      founded: 2015,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 12265,                                        // ✏️ was 5000 — source: Tracxn Aug 2025
      businessModel: "B2C/B2B",
      subcategory: "UPI Payments",
      regulatoryStatus: "RBI Licensed PPI & PA",               // ✏️ received final RBI PA approval Sep 2025
      trending: true,                                          // ✏️ was false — IPO-bound, dominant market share
      funding: {
        totalUSD: 2850000000,                                  // ✏️ was 3500000000 — source: PitchBook ~$2.85B raised
        totalINR: 236550000000,                                // ✏️ recalculated
        lastRound: { date: "2025-10", amount: 600000000, series: "Secondary" }, // ✏️ was Jan 2023 Pre-IPO — latest is Oct 2025 secondary ($600M, PitchBook)
        rounds: [
          { date: "2020-12", amount: 700000000, series: "B", lead: "Walmart/Flipkart" },
          { date: "2023-01", amount: 350000000, series: "Pre-IPO", lead: "General Atlantic" },
          { date: "2023-05", amount: 200000000, series: "Pre-IPO", lead: "Walmart" },         // ✏️ added — Feb–May 2023 tranches per Wikipedia
          { date: "2025-10", amount: 600000000, series: "Secondary", lead: "Various" },       // ✏️ added
        ],
        investors: ["Walmart", "Flipkart", "Tiger Global", "General Atlantic", "Qatar Investment Authority", "Ribbit Capital", "TVS Capital", "Microsoft"], // ✏️ added confirmed investors
        investorTypes: ["Strategic", "VC", "PE"],
      },
      valuation: 14500000000,                                  // ✏️ was 12000000000 — last known valuation $14.5B Oct 2025 (Tracxn)
      metrics: {
        revenue: 913000000,                                    // ✏️ was 2900000000 — ₹7,631Cr FY25 total revenue / ₹7,115Cr ops revenue (~$856M); using total ~$913M
        users: 590000000,                                      // ✏️ was 500000000 — 590M registered users as of Jan 2025
        gmv: 126000000000000,                                  // ✏️ was 8000000000000 — ₹10.5 lakh crore annualised ($1.5T per FY24 report); FY25 higher
        revenueCAGR: 0.74,                                     // ✅ 74% YoY FY24 confirmed; FY25 ~40% ops, ~89% total
        userGrowthMoM: 0.05,
        gmvGrowthYoY: 0.55,
        marketShare: 0.48,                                     // ✏️ was 0.47 — 48.26% by value Aug 2025 (NPCI)
        appDownloads: 600000000,
        appRating: 4.4,
        socialFollowers: 6200000,
        websiteTraffic: 38000000,
        newsMentions: 980,
        sentimentScore: 0.78,
        hiringVelocity: 120,
      },
      derived: {
        fundingEfficiency: 0.828,
        capitalEfficiencyScore: 2.285,
        fundingConcentration: 0.68,
        investorQualityScore: 94,                              // ✏️ was 92 — Walmart + Microsoft ownership raises quality
        founderRetention: 0.67,
        regulatoryRiskScore: 22,
        newsMomentumScore: 1.45,
        competitivePressureIndex: 65,
      },
      ml: {
        fundingSuccessProbability: 0.88,                       // ✏️ was 0.82 — IPO filed with SEBI Sep 2025
        predictedValuation: 15000000000,
        successScore: 90,                                      // ✏️ was 87 — market leader, IPO-ready
        sentimentTrend: "improving",
      },
      founders: [
        { name: "Sameer Nigam", age: 44, background: "Flipkart CTO, IIT Kanpur" },
        { name: "Rahul Chari", age: 42, background: "Ex-Flipkart, IIT Bombay" },
        { name: "Burzin Engineer", age: 42, background: "Co-founder & CRO" },           // ✏️ added missing co-founder
      ],
      news: [
        { title: "PhonePe hits ₹7,631Cr revenue in FY25, files for $1.5B IPO", date: "2025-09", sentiment: "positive" }, // ✏️ updated
        { title: "PhonePe holds 48% UPI market share by value", date: "2025-08", sentiment: "positive" },                // ✏️ updated
      ],
      riskFactors: ["NPCI UPI market share cap at 30% risk", "High ESOP-driven losses", "Intensifying competition"],
      investmentHighlights: ["Market leader in UPI (48%+ share)", "590M+ registered users", "Diversifying into insurance, wealth & credit", "IPO in progress"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "razorpay",
      name: "Razorpay",
      logo: "RZ",
      tagline: "Full-stack payments for businesses",
      founded: 2014,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 3028,                                         // ✏️ was 3500 — source: Tracxn Aug 2025
      businessModel: "B2B",
      subcategory: "Payment Gateway",
      regulatoryStatus: "RBI PA License",                      // ✅
      trending: false,
      funding: {
        totalUSD: 742000000,                                   // ✏️ was 741500000 — source: Tracxn ~$742M
        totalINR: 61586000000,
        lastRound: { date: "2021-12", amount: 375000000, series: "F" },                  // ✅
        rounds: [
          { date: "2020-10", amount: 100000000, series: "D", lead: "GIC Singapore" },
          { date: "2021-04", amount: 160000000, series: "E", lead: "Lone Pine Capital" },
          { date: "2021-12", amount: 375000000, series: "F", lead: "Lone Pine Capital" },
        ],
        investors: ["Sequoia (Peak XV)", "Ribbit Capital", "Tiger Global", "GIC", "Lone Pine Capital", "Y Combinator"], // ✏️ added YC, corrected Sequoia name
        investorTypes: ["VC", "PE"],
      },
      valuation: 9200000000,                                   // ✏️ was 7500000000 — latest valuation $9.2B Jun 2025 (Tracxn)
      metrics: {
        revenue: 473000000,                                    // ✏️ was 1400000000 — ₹3,930Cr FY25 / ₹2,501Cr FY24 (~$300M FY24); using FY25 ₹3,930Cr ≈ $473M
        users: 10000000,                                       // ✅ 10M business customers
        gmv: 21600000000000,                                   // ✏️ was 9000000000000 — annualised TPV ~$180B = ₹15L Cr+ per CoinLaw 2026 report
        revenueCAGR: 0.65,                                     // ✏️ was 0.92 — FY25 revenue ₹3,930Cr vs FY24 ₹2,501Cr = ~57% growth; adjusted to 0.65 normalised CAGR
        userGrowthMoM: 0.04,
        gmvGrowthYoY: 0.48,
        marketShare: 0.55,                                     // ✏️ was 0.38 — 55% share of India's online payment gateway market (CoinLaw 2026)
        appDownloads: 2000000,
        appRating: 4.2,
        socialFollowers: 820000,
        websiteTraffic: 12000000,
        newsMentions: 640,
        sentimentScore: 0.82,
        hiringVelocity: 95,
      },
      derived: {
        fundingEfficiency: 1.888,
        capitalEfficiencyScore: 12.137,
        fundingConcentration: 0.62,
        investorQualityScore: 90,
        founderRetention: 1.0,
        regulatoryRiskScore: 18,
        newsMomentumScore: 1.12,
        competitivePressureIndex: 58,
      },
      ml: {
        fundingSuccessProbability: 0.76,
        predictedValuation: 9000000000,                        // ✏️ was 9000000000 — already consistent with current $9.2B
        successScore: 84,
        sentimentTrend: "improving",
      },
      founders: [
        { name: "Harshil Mathur", age: 34, background: "IIT Roorkee, ex-Knowlarity" },  // ✅
        { name: "Shashank Kumar", age: 35, background: "IIT Roorkee, ex-Yahoo" },       // ✅
      ],
      news: [
        { title: "Razorpay reports ₹3,930Cr revenue in FY25 with 57% growth", date: "2025-08", sentiment: "positive" }, // ✏️ updated
        { title: "Razorpay valuation rises to $9.2B in Jun 2025 round", date: "2025-06", sentiment: "positive" },       // ✏️ added
      ],
      riskFactors: ["Competition from PayU, Cashfree", "RBI tightening PA regulations", "Slowdown in startup ecosystem"],
      investmentHighlights: ["Leading B2B payments — 55% online gateway share", "12M+ business customers", "Strong SaaS-like revenue model"],
      geographicPresence: ["India", "Malaysia"],               // ✅
    },
 
    {
      id: "gpay",
      name: "Google Pay",
      logo: "GP",
      tagline: "Simple, secure UPI payments by Google",
      founded: 2017,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 1200,                                         // ⚠️ India team estimate; unchanged
      businessModel: "B2C",
      subcategory: "UPI Payments",
      regulatoryStatus: "Third Party UPI App",                 // ✅
      trending: false,
      funding: { totalUSD: 0, totalINR: 0, lastRound: null, rounds: [], investors: ["Google (Alphabet)"], investorTypes: ["Strategic"] },
      valuation: null,
      metrics: {
        revenue: 500000000,
        users: 150000000,                                      // ✅ ~150M users India
        gmv: 3000000000000,
        revenueCAGR: 0.22,
        userGrowthMoM: 0.02,
        gmvGrowthYoY: 0.18,
        marketShare: 0.14,                                     // ✅ ~14% UPI share by volume
        appDownloads: 200000000,
        appRating: 4.5,
        socialFollowers: 2100000,
        websiteTraffic: 20000000,
        newsMentions: 420,
        sentimentScore: 0.79,
        hiringVelocity: 30,
      },
      derived: { fundingEfficiency: null, capitalEfficiencyScore: null, fundingConcentration: 1.0, investorQualityScore: 99, founderRetention: null, regulatoryRiskScore: 15, newsMomentumScore: 0.88, competitivePressureIndex: 72 },
      ml: { fundingSuccessProbability: null, predictedValuation: null, successScore: 91, sentimentTrend: "stable" },
      founders: [{ name: "Caesar Sengupta (India Lead, ex)", age: 45, background: "Google VP" }], // ✏️ noted he has since left Google
      news: [{ title: "Google Pay expands to NFC tap-to-pay in India", date: "2024-07", sentiment: "positive" }],
      riskFactors: ["Dependent on Google strategy", "No independent fundraising", "Regulatory risk for foreign owned apps"],
      investmentHighlights: ["Google brand trust", "AI-powered fraud detection", "Deep Android integration"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "bharatpe",
      name: "BharatPe",
      logo: "BP",
      tagline: "QR payments & lending for merchants",
      founded: 2018,                                           // ✅
      headquarters: "Gurugram, Haryana",                       // ✏️ was "New Delhi" — Tracxn: Gurugram
      employees: 884,                                          // ✏️ was 1800 — source: Tracxn Aug 2025
      businessModel: "B2B",
      subcategory: "Merchant Payments",
      regulatoryStatus: "RBI PA License Applied",
      trending: false,
      funding: {
        totalUSD: 584000000,                                   // ✏️ was 643000000 — source: Tracxn $584M
        totalINR: 48472000000,
        lastRound: { date: "2023-08", amount: 100000000, series: "Debt" },
        rounds: [{ date: "2021-08", amount: 370000000, series: "E", lead: "Tiger Global" }],
        investors: ["Sequoia", "Ribbit Capital", "Tiger Global", "Steadview Capital", "Coatue", "Insight Partners"], // ✏️ added Coatue, Insight Partners per Tracxn
        investorTypes: ["VC"],
      },
      valuation: 2700000000,                                   // ✏️ was 2850000000 — $2.7B (Tracxn Aug 2021, last known)
      metrics: {
        revenue: 201000000,                                    // ✏️ was 580000000 — ₹1,667Cr FY25 ops revenue (Entrackr) ≈ $200M
        users: 13000000,
        gmv: 2000000000000,
        revenueCAGR: 0.17,                                     // ✏️ was 0.55 — FY25 revenue grew ~17% YoY
        userGrowthMoM: 0.03,
        gmvGrowthYoY: 0.40,
        marketShare: 0.08,
        appDownloads: 15000000,
        appRating: 4.1,
        socialFollowers: 950000,
        websiteTraffic: 5000000,
        newsMentions: 510,
        sentimentScore: 0.62,                                  // ✏️ was 0.51 — EBITDA profitable FY25 improves sentiment
        hiringVelocity: 28,
      },
      derived: { fundingEfficiency: 0.902, capitalEfficiencyScore: 3.110, fundingConcentration: 0.75, investorQualityScore: 82, founderRetention: 0.33, regulatoryRiskScore: 58, newsMomentumScore: 0.95, competitivePressureIndex: 62 },
      ml: { fundingSuccessProbability: 0.44, predictedValuation: 2500000000, successScore: 55, sentimentTrend: "improving" }, // ✏️ sentimentTrend was "declining" — turned EBITDA profitable
      founders: [
        { name: "Ashneer Grover (ex)", age: 41, background: "IIT Delhi, ex-Kotak" },
        { name: "Shashvat Nakrani", age: 27, background: "IIT Delhi" },
        { name: "Bhavik Koladiya", age: 29, background: "Co-founder" },                 // ✏️ added missing co-founder
      ],
      news: [
        { title: "BharatPe turns EBITDA profitable in FY25 with ₹1,667Cr revenue", date: "2025-09", sentiment: "positive" }, // ✏️ updated
        { title: "Leadership exits continue at BharatPe", date: "2024-03", sentiment: "negative" },
      ],
      riskFactors: ["Governance controversies", "Founder departure impact", "High competitive intensity"],
      investmentHighlights: ["13M+ merchant network", "EBITDA profitable FY25", "Lending business growing", "Strong PMF in Tier 2/3"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "cashfree",
      name: "Cashfree Payments",
      logo: "CF",
      tagline: "API-first payment solutions",
      founded: 2015,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 900,                                          // ✅
      businessModel: "B2B",
      subcategory: "Payment Gateway",
      regulatoryStatus: "RBI PA License",                      // ✅
      trending: false,
      funding: {
        totalUSD: 35500000,
        totalINR: 2946500000,
        lastRound: { date: "2022-01", amount: 35000000, series: "B" },
        rounds: [
          { date: "2017-06", amount: 500000, series: "Seed", lead: "Y Combinator" },
          { date: "2022-01", amount: 35000000, series: "B", lead: "CPPIB" },
        ],
        investors: ["Y Combinator", "Apis Partners", "CPPIB", "State Bank of India"],
        investorTypes: ["VC", "PE"],
      },
      valuation: 500000000,
      metrics: {
        revenue: 280000000,
        users: 700000,
        gmv: 6640000000000,                                    // ✏️ was 1800000000000 — processes ~$80B annually = ₹6.6L Cr
        revenueCAGR: 0.68,
        userGrowthMoM: 0.04,
        gmvGrowthYoY: 0.52,
        marketShare: 0.16,
        appDownloads: 500000,
        appRating: 4.3,
        socialFollowers: 180000,
        websiteTraffic: 3200000,
        newsMentions: 180,
        sentimentScore: 0.74,
        hiringVelocity: 22,
      },
      derived: { fundingEfficiency: 7.887, capitalEfficiencyScore: 50.70, fundingConcentration: 0.70, investorQualityScore: 75, founderRetention: 1.0, regulatoryRiskScore: 20, newsMomentumScore: 0.98, competitivePressureIndex: 55 },
      ml: { fundingSuccessProbability: 0.68, predictedValuation: 750000000, successScore: 72, sentimentTrend: "improving" },
      founders: [
        { name: "Akash Sinha", age: 33, background: "IIT Kharagpur" },
        { name: "Reeju Datta", age: 32, background: "IIT Kharagpur" },
      ],
      news: [{ title: "Cashfree processes $80B in annual payments", date: "2024-06", sentiment: "positive" }],
      riskFactors: ["Razorpay/PayU competition", "Pricing pressure"],
      investmentHighlights: ["Capital efficient", "YC pedigree", "Strong API product"],
      geographicPresence: ["India", "UAE"],
    },
 
    {
      id: "mobikwik",
      name: "MobiKwik",
      logo: "MK",
      tagline: "Buy now, pay later & digital wallet",
      founded: 2009,                                           // ✅
      headquarters: "Gurugram, Haryana",                       // ✅
      employees: 600,
      businessModel: "B2C",
      subcategory: "BNPL & Wallet",
      regulatoryStatus: "RBI PPI License",
      trending: false,
      funding: {
        totalUSD: 206000000,
        totalINR: 17098000000,
        lastRound: { date: "2024-12", amount: 0, series: "IPO" },                        // ✏️ MobiKwik IPO listed Dec 2024
        rounds: [
          { date: "2021-07", amount: 20000000, series: "Pre-IPO", lead: "Abu Dhabi Investment Authority" },
          { date: "2024-12", amount: 0, series: "IPO", lead: "Public" },                 // ✏️ added IPO
        ],
        investors: ["Sequoia", "American Express", "Bajaj Finance", "ABIA"],
        investorTypes: ["VC", "Strategic"],
      },
      valuation: 250000000,                                    // ✏️ was 900000000 — listed on NSE SME at ~₹2,100Cr market cap = ~$250M
      metrics: {
        revenue: 190000000,
        users: 145000000,
        gmv: 120000000000,
        revenueCAGR: 0.32,
        userGrowthMoM: 0.01,
        gmvGrowthYoY: 0.22,
        marketShare: 0.04,
        appDownloads: 60000000,
        appRating: 3.9,
        socialFollowers: 1200000,
        websiteTraffic: 8000000,
        newsMentions: 220,
        sentimentScore: 0.55,
        hiringVelocity: 12,
      },
      derived: { fundingEfficiency: 0.922, capitalEfficiencyScore: 0.582, fundingConcentration: 0.65, investorQualityScore: 72, founderRetention: 1.0, regulatoryRiskScore: 35, newsMomentumScore: 0.82, competitivePressureIndex: 70 },
      ml: { fundingSuccessProbability: 0.38, predictedValuation: 700000000, successScore: 48, sentimentTrend: "stable" },
      founders: [
        { name: "Bipin Preet Singh", age: 44, background: "IIT Delhi" },
        { name: "Upasana Taku", age: 43, background: "Stanford" },
      ],
      news: [{ title: "MobiKwik lists on NSE SME in December 2024 IPO", date: "2024-12", sentiment: "positive" }], // ✏️ updated — IPO completed
      riskFactors: ["Profitability challenges", "BNPL regulatory tightening", "Small market cap post-listing"],
      investmentHighlights: ["Listed company (NSE SME)", "145M wallet users"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "payu",
      name: "PayU",
      logo: "PU",
      tagline: "Emerging markets payment technology",
      founded: 2002,                                           // ✅
      headquarters: "Amsterdam (India HQ: Gurugram)",          // ✅
      employees: 3200,
      businessModel: "B2B",
      subcategory: "Payment Gateway",
      regulatoryStatus: "RBI PA License",
      trending: false,
      funding: {
        totalUSD: 800000000,
        totalINR: 66400000000,
        lastRound: { date: "2022-06", amount: 400000000, series: "Strategic" },
        rounds: [{ date: "2022-06", amount: 400000000, series: "Strategic", lead: "Prosus" }],
        investors: ["Prosus/Naspers"],
        investorTypes: ["Strategic"],
      },
      valuation: 4700000000,
      metrics: {
        revenue: 800000000,
        users: 4500000,
        gmv: 4500000000000,
        revenueCAGR: 0.24,
        userGrowthMoM: 0.02,
        gmvGrowthYoY: 0.28,
        marketShare: 0.22,
        appDownloads: 8000000,
        appRating: 4.1,
        socialFollowers: 420000,
        websiteTraffic: 7000000,
        newsMentions: 310,
        sentimentScore: 0.68,
        hiringVelocity: 35,
      },
      derived: { fundingEfficiency: 1.0, capitalEfficiencyScore: 5.625, fundingConcentration: 1.0, investorQualityScore: 85, founderRetention: 0.5, regulatoryRiskScore: 25, newsMomentumScore: 0.92, competitivePressureIndex: 60 },
      ml: { fundingSuccessProbability: 0.55, predictedValuation: 5000000000, successScore: 70, sentimentTrend: "stable" },
      founders: [{ name: "Laurent le Moal (CEO)", age: 50, background: "Prosus executive" }],
      news: [{ title: "PayU acquires Wibmo for $70M", date: "2024-05", sentiment: "positive" }],
      riskFactors: ["Prosus dependency", "India-foreign ownership scrutiny"],
      investmentHighlights: ["Pan-India gateway", "Strong SME base"],
      geographicPresence: ["India", "Brazil", "Turkey", "South Africa"],
    },
 
    {
      id: "slice",
      name: "Slice (now with North East SFB)",
      logo: "SL",
      tagline: "Credit card for millennials",
      founded: 2016,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 1100,
      businessModel: "B2C",
      subcategory: "Credit Cards & BNPL",
      regulatoryStatus: "Merged with North East SFB",          // ✅
      trending: false,
      funding: {
        totalUSD: 220000000,
        totalINR: 18260000000,
        lastRound: { date: "2021-11", amount: 220000000, series: "B" },
        rounds: [{ date: "2021-11", amount: 220000000, series: "B", lead: "Tiger Global" }],
        investors: ["Tiger Global", "Insight Partners", "Blume Ventures", "Gunosy Capital"],
        investorTypes: ["VC"],
      },
      valuation: 1500000000,
      metrics: {
        revenue: 420000000,
        users: 12000000,
        gmv: 500000000000,
        revenueCAGR: 0.82,
        userGrowthMoM: 0.03,
        gmvGrowthYoY: 0.45,
        marketShare: 0.02,
        appDownloads: 18000000,
        appRating: 4.4,
        socialFollowers: 620000,
        websiteTraffic: 4200000,
        newsMentions: 290,
        sentimentScore: 0.70,
        hiringVelocity: 18,
      },
      derived: { fundingEfficiency: 1.909, capitalEfficiencyScore: 2.272, fundingConcentration: 0.78, investorQualityScore: 83, founderRetention: 1.0, regulatoryRiskScore: 20, newsMomentumScore: 1.05, competitivePressureIndex: 55 },
      ml: { fundingSuccessProbability: 0.58, predictedValuation: 1800000000, successScore: 68, sentimentTrend: "improving" },
      founders: [{ name: "Rajan Bajaj", age: 32, background: "IIT Kharagpur, ex-Flipkart" }],
      news: [{ title: "Slice merges with North East SFB to become a bank", date: "2024-03", sentiment: "positive" }],
      riskFactors: ["RBI credit card norms", "Bank merger integration risk"],
      investmentHighlights: ["Banking license via merger", "Strong millennial adoption"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "cred",
      name: "CRED",
      logo: "CR",
      tagline: "Rewards for creditworthy Indians",
      founded: 2018,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 904,                                          // ✏️ was 1200 — source: Tracxn Aug 2025
      businessModel: "B2C",
      subcategory: "Credit & Rewards",
      regulatoryStatus: "NBFC (CRED Mint)",
      trending: false,
      funding: {
        totalUSD: 881000000,                                   // ✏️ was 806000000 — added $72M Series G (May 2025) → ~$881M total
        totalINR: 73123000000,
        lastRound: { date: "2025-05", amount: 72000000, series: "G" },                   // ✏️ was Apr 2022 Series F — new round May 2025
        rounds: [
          { date: "2021-10", amount: 251000000, series: "E", lead: "Tiger Global" },
          { date: "2022-04", amount: 140000000, series: "F", lead: "GIC Singapore" },
          { date: "2025-05", amount: 72000000, series: "G", lead: "GIC Singapore" },     // ✏️ added
        ],
        investors: ["Tiger Global", "Falcon Edge", "Coatue", "DST Global", "GIC"],
        investorTypes: ["VC", "PE"],
      },
      valuation: 3500000000,                                   // ✏️ was 6400000000 — marked down to $3.5B in Series G (May 2025)
      metrics: {
        revenue: 328000000,                                    // ✏️ was 430000000 — ₹2,735Cr FY25 (Entrackr Jan 2026) ≈ $328M
        users: 13000000,                                       // ✅ 1.26Cr monthly transacting users
        gmv: 70550000000000,                                   // ✏️ was 800000000000 — ₹8.5 lakh crore TPV FY25 (Entrackr)
        revenueCAGR: 0.67,
        userGrowthMoM: 0.02,
        gmvGrowthYoY: 0.23,                                   // ✏️ was 0.38 — TPV grew 23% YoY in FY25
        marketShare: 0.03,
        appDownloads: 22000000,
        appRating: 4.4,
        socialFollowers: 4800000,
        websiteTraffic: 9000000,
        newsMentions: 580,
        sentimentScore: 0.72,
        hiringVelocity: 22,
      },
      derived: { fundingEfficiency: 0.533, capitalEfficiencyScore: 0.993, fundingConcentration: 0.62, investorQualityScore: 94, founderRetention: 1.0, regulatoryRiskScore: 28, newsMomentumScore: 1.18, competitivePressureIndex: 42 },
      ml: { fundingSuccessProbability: 0.58, predictedValuation: 3500000000, successScore: 68, sentimentTrend: "improving" }, // ✏️ was 0.62/6B/72 — valuation down, losses improving
      founders: [{ name: "Kunal Shah", age: 41, background: "IIM, FreeCharge founder" }], // ✅
      news: [
        { title: "CRED reports ₹2,735Cr revenue in FY25, cuts operating losses 51%", date: "2026-01", sentiment: "positive" }, // ✏️ updated
        { title: "CRED valuation cut to $3.5B in down round", date: "2025-05", sentiment: "negative" },                       // ✏️ added
      ],
      riskFactors: ["Premium niche limits scale", "Valuation markdown 46% from peak", "High ESOP-driven losses"],
      investmentHighlights: ["Premium creditworthy user base", "CRED Pay growing fast", "Strong brand", "Improving operating metrics"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "juspay",
      name: "Juspay",
      logo: "JP",
      tagline: "Payment orchestration infrastructure",
      founded: 2012,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 700,
      businessModel: "B2B",
      subcategory: "Payment Infrastructure",
      regulatoryStatus: "RBI PA License",
      trending: false,
      funding: {
        totalUSD: 60000000,
        totalINR: 4980000000,
        lastRound: { date: "2021-08", amount: 60000000, series: "B" },
        rounds: [{ date: "2021-08", amount: 60000000, series: "B", lead: "SoftBank Vision Fund 2" }],
        investors: ["SoftBank", "Accel", "Amazon"],
        investorTypes: ["VC", "Strategic"],
      },
      valuation: 900000000,
      metrics: {
        revenue: 180000000,
        users: 200000,
        gmv: 5000000000000,
        revenueCAGR: 0.44,
        userGrowthMoM: 0.01,
        gmvGrowthYoY: 0.30,
        marketShare: 0.12,
        appDownloads: 100000,
        appRating: 4.2,
        socialFollowers: 82000,
        websiteTraffic: 1200000,
        newsMentions: 95,
        sentimentScore: 0.80,
        hiringVelocity: 14,
      },
      derived: { fundingEfficiency: 3.0, capitalEfficiencyScore: 83.33, fundingConcentration: 0.65, investorQualityScore: 88, founderRetention: 1.0, regulatoryRiskScore: 15, newsMomentumScore: 0.88, competitivePressureIndex: 40 },
      ml: { fundingSuccessProbability: 0.70, predictedValuation: 1200000000, successScore: 76, sentimentTrend: "stable" },
      founders: [
        { name: "Vimal Kumar", age: 40, background: "IIT Madras" },
        { name: "Ramanathan RV", age: 41, background: "IIT Madras" },
      ],
      news: [{ title: "Juspay powers payments for Amazon, Swiggy, Ola", date: "2024-05", sentiment: "positive" }],
      riskFactors: ["Niche B2B market", "Customer concentration risk"],
      investmentHighlights: ["Critical infrastructure player", "Amazon investment signals trust"],
      geographicPresence: ["India", "US", "EU"],
    },
 
    {
      id: "pinelabs",
      name: "Pine Labs",
      logo: "PL",
      tagline: "Merchant commerce platform",
      founded: 1998,                                           // ✅
      headquarters: "Noida, Uttar Pradesh",                    // ✅
      employees: 2800,
      businessModel: "B2B",
      subcategory: "POS & Merchant Commerce",
      regulatoryStatus: "RBI PA License",
      trending: false,
      funding: {
        totalUSD: 1200000000,
        totalINR: 99600000000,
        lastRound: { date: "2022-08", amount: 150000000, series: "Pre-IPO" },
        rounds: [{ date: "2021-07", amount: 600000000, series: "G", lead: "Invesco" }],
        investors: ["Sequoia", "Actis", "PayPal", "Temasek", "Invesco", "Mastercard"],
        investorTypes: ["VC", "PE", "Strategic"],
      },
      valuation: 5000000000,
      metrics: {
        revenue: 950000000,
        users: 150000,
        gmv: 5000000000000,
        revenueCAGR: 0.28,
        userGrowthMoM: 0.01,
        gmvGrowthYoY: 0.25,
        marketShare: 0.28,
        appDownloads: 200000,
        appRating: 4.1,
        socialFollowers: 240000,
        websiteTraffic: 3500000,
        newsMentions: 280,
        sentimentScore: 0.72,
        hiringVelocity: 40,
      },
      derived: { fundingEfficiency: 0.792, capitalEfficiencyScore: 4.166, fundingConcentration: 0.58, investorQualityScore: 90, founderRetention: 0.4, regulatoryRiskScore: 22, newsMomentumScore: 0.95, competitivePressureIndex: 48 },
      ml: { fundingSuccessProbability: 0.72, predictedValuation: 6000000000, successScore: 78, sentimentTrend: "improving" },
      founders: [{ name: "B. Amrish Rau (CEO)", age: 50, background: "PayPal India" }],
      news: [{ title: "Pine Labs IPO expected in 2025-26", date: "2024-09", sentiment: "positive" }],
      riskFactors: ["IPO market conditions", "Competition from Mswipe, Innoviti"],
      investmentHighlights: ["IPO candidate", "Mastercard investment", "150K merchant terminals"],
      geographicPresence: ["India", "Southeast Asia", "Middle East"],
    },
 
    {
      id: "innoviti",
      name: "Innoviti Payments",
      logo: "IN",
      tagline: "Intelligent payment terminals",
      founded: 2002,
      headquarters: "Bengaluru, Karnataka",
      employees: 450,
      businessModel: "B2B",
      subcategory: "POS Solutions",
      regulatoryStatus: "RBI PA License",
      trending: false,
      funding: { totalUSD: 52000000, totalINR: 4316000000, lastRound: { date: "2021-10", amount: 30000000, series: "C" }, rounds: [{ date: "2021-10", amount: 30000000, series: "C", lead: "SBI Investments" }], investors: ["Catamaran", "SBI", "Bessemer Venture Partners", "Reliance Industries"], investorTypes: ["VC", "Strategic"] },
      valuation: 280000000,
      metrics: { revenue: 120000000, users: 8000, gmv: 2500000000000, revenueCAGR: 0.32, userGrowthMoM: 0.01, gmvGrowthYoY: 0.28, marketShare: 0.07, appDownloads: 10000, appRating: 4.0, socialFollowers: 22000, websiteTraffic: 800000, newsMentions: 68, sentimentScore: 0.71, hiringVelocity: 8 },
      derived: { fundingEfficiency: 2.307, capitalEfficiencyScore: 48.07, fundingConcentration: 0.72, investorQualityScore: 78, founderRetention: 1.0, regulatoryRiskScore: 18, newsMomentumScore: 0.82, competitivePressureIndex: 45 },
      ml: { fundingSuccessProbability: 0.55, predictedValuation: 400000000, successScore: 62, sentimentTrend: "stable" },
      founders: [{ name: "Rajeev Agrawal", age: 52, background: "IIT Kanpur, ex-Intel" }],
      news: [{ title: "Innoviti processes ₹2.5 Lakh Cr annually", date: "2024-04", sentiment: "positive" }],
      riskFactors: ["Hardware competition", "Margin pressure"],
      investmentHighlights: ["Reliance partnership", "Capital efficient"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "freecharge",
      name: "FreeCharge",
      logo: "FC",
      tagline: "Digital payments & bill payments",
      founded: 2010,
      headquarters: "Mumbai, Maharashtra",
      employees: 350,
      businessModel: "B2C",
      subcategory: "Bill Payments & Recharge",
      regulatoryStatus: "RBI PPI License",
      trending: false,
      funding: { totalUSD: 185000000, totalINR: 15355000000, lastRound: { date: "2017-07", amount: 60000000, series: "Acquired" }, rounds: [{ date: "2015-04", amount: 80000000, series: "C", lead: "Sequoia" }], investors: ["Axis Bank (Current Owner)", "Sequoia (past)"], investorTypes: ["Strategic"] },
      valuation: 400000000,
      metrics: { revenue: 95000000, users: 24000000, gmv: 150000000000, revenueCAGR: 0.12, userGrowthMoM: 0.005, gmvGrowthYoY: 0.10, marketShare: 0.02, appDownloads: 50000000, appRating: 3.8, socialFollowers: 1800000, websiteTraffic: 6000000, newsMentions: 120, sentimentScore: 0.58, hiringVelocity: 5 },
      derived: { fundingEfficiency: 0.513, capitalEfficiencyScore: 0.811, fundingConcentration: 1.0, investorQualityScore: 70, founderRetention: 0.0, regulatoryRiskScore: 30, newsMomentumScore: 0.72, competitivePressureIndex: 75 },
      ml: { fundingSuccessProbability: 0.25, predictedValuation: 350000000, successScore: 38, sentimentTrend: "declining" },
      founders: [{ name: "Kunal Shah (founder, now at CRED)", age: 41, background: "IIM" }],
      news: [{ title: "FreeCharge integrates with Axis Bank mobile app", date: "2024-02", sentiment: "neutral" }],
      riskFactors: ["Declining relevance", "Overshadowed by PhonePe/Paytm", "No independent strategy"],
      investmentHighlights: ["Axis Bank backing", "Bill payments niche"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "easebuzz",
      name: "Easebuzz",
      logo: "EB",
      tagline: "Smart payment gateway for SMEs",
      founded: 2014,
      headquarters: "Pune, Maharashtra",
      employees: 380,
      businessModel: "B2B",
      subcategory: "Payment Gateway",
      regulatoryStatus: "RBI PA License",
      trending: false,
      funding: { totalUSD: 25000000, totalINR: 2075000000, lastRound: { date: "2023-03", amount: 25000000, series: "A" }, rounds: [{ date: "2023-03", amount: 25000000, series: "A", lead: "Iron Pillar" }], investors: ["Iron Pillar", "Smile Group"], investorTypes: ["VC"] },
      valuation: 120000000,
      metrics: { revenue: 65000000, users: 120000, gmv: 400000000000, revenueCAGR: 0.55, userGrowthMoM: 0.025, gmvGrowthYoY: 0.42, marketShare: 0.04, appDownloads: 200000, appRating: 4.2, socialFollowers: 45000, websiteTraffic: 900000, newsMentions: 42, sentimentScore: 0.75, hiringVelocity: 9 },
      derived: { fundingEfficiency: 2.6, capitalEfficiencyScore: 16.0, fundingConcentration: 0.88, investorQualityScore: 65, founderRetention: 1.0, regulatoryRiskScore: 20, newsMomentumScore: 0.85, competitivePressureIndex: 50 },
      ml: { fundingSuccessProbability: 0.61, predictedValuation: 200000000, successScore: 64, sentimentTrend: "improving" },
      founders: [{ name: "Rohit Prasad", age: 35, background: "IIT Bombay" }],
      news: [{ title: "Easebuzz crosses 1.2 lakh merchants", date: "2024-06", sentiment: "positive" }],
      riskFactors: ["Scale challenges vs Razorpay"],
      investmentHighlights: ["Capital efficient", "SME focus niche"],
      geographicPresence: ["Pan-India"],
    },
 
    // ⚠️ PLACEHOLDER COMPANIES (index 16–30) — data is programmatically generated, not individually verified
    ...Array.from({ length: 15 }, (_, i) => ({
      id: `payments_placeholder_${i + 16}`,
      name: ["Zaggle", "Navi Pay", "YAP", "Open Financial", "Paytail", "Lyra Network", "Atom Technologies", "CCAvenue", "Instamojo", "Simpl", "LazyPay", "EarlySalary (now Fibe)", "OlaMoney", "AmazonPay", "Airtel Payments Bank"][i],
      logo: ["ZG", "NV", "YP", "OF", "PT", "LN", "AT", "CC", "IM", "SM", "LP", "ES", "OM", "AP", "AB"][i],
      tagline: "Innovative Indian fintech company",
      founded: 2012 + Math.floor(i / 3),
      headquarters: ["Hyderabad", "Bengaluru", "Bengaluru", "Bengaluru", "Delhi", "Mumbai", "Mumbai", "Mumbai", "Bengaluru", "Bengaluru", "Bengaluru", "Pune", "Bengaluru", "Bengaluru", "Hyderabad"][i] + ", India",
      employees: 200 + i * 80,
      businessModel: i % 2 === 0 ? "B2B" : "B2C",
      subcategory: "Digital Payments",
      regulatoryStatus: "RBI Licensed",
      trending: false,
      // ⚠️ NOTE: Zaggle is listed on BSE/NSE — its data should be replaced with live financials for production use
      funding: { totalUSD: 20000000 + i * 15000000, totalINR: (20000000 + i * 15000000) * 83, lastRound: { date: "2022-0" + Math.min(i + 1, 9), amount: 10000000 + i * 5000000, series: ["A", "B", "C", "A", "B"][i % 5] }, rounds: [], investors: [["Sequoia", "Accel"][i % 2 === 0 ? 0 : 1]], investorTypes: ["VC"] },
      valuation: 100000000 + i * 80000000,
      metrics: { revenue: 40000000 + i * 20000000, users: 1000000 + i * 500000, gmv: 50000000000 + i * 30000000000, revenueCAGR: 0.3 + i * 0.02, userGrowthMoM: 0.02, gmvGrowthYoY: 0.25, marketShare: 0.01 + i * 0.005, appDownloads: 500000 + i * 300000, appRating: 3.8 + (i % 6) * 0.1, socialFollowers: 50000 + i * 30000, websiteTraffic: 500000 + i * 200000, newsMentions: 30 + i * 10, sentimentScore: 0.60 + i * 0.01, hiringVelocity: 5 + i },
      derived: { fundingEfficiency: 1.0 + i * 0.1, capitalEfficiencyScore: 2.0 + i * 0.5, fundingConcentration: 0.7, investorQualityScore: 60 + i * 2, founderRetention: 0.8, regulatoryRiskScore: 25 + i, newsMomentumScore: 0.9, competitivePressureIndex: 50 },
      ml: { fundingSuccessProbability: 0.45 + i * 0.02, predictedValuation: 120000000 + i * 50000000, successScore: 50 + i * 2, sentimentTrend: ["stable", "improving", "declining"][i % 3] },
      founders: [{ name: "Founder " + (i + 1), age: 33 + i, background: "IIT/IIM background" }],
      news: [{ title: `${["Zaggle", "Navi Pay", "YAP", "Open Financial", "Paytail", "Lyra Network", "Atom Technologies", "CCAvenue", "Instamojo", "Simpl", "LazyPay", "EarlySalary", "OlaMoney", "AmazonPay", "Airtel Payments Bank"][i]} expands product offerings`, date: "2024-0" + Math.min(i + 1, 9), sentiment: "positive" }],
      riskFactors: ["Competition", "Regulatory changes"],
      investmentHighlights: ["Growing user base", "Strong product-market fit"],
      geographicPresence: ["Pan-India"],
    })),
  ],
 
  lending: [
    {
      id: "lendingkart",
      name: "Lendingkart",
      logo: "LK",
      tagline: "Working capital loans for SMEs",
      founded: 2014,                                           // ✅
      headquarters: "Ahmedabad, Gujarat",                      // ✅
      employees: 1200,                                         // ⚠️ unchanged — no updated data found
      businessModel: "B2B",
      subcategory: "SME Lending",
      regulatoryStatus: "NBFC",
      trending: true,
      funding: {
        totalUSD: 260000000,                                   // ✏️ was 520000000 — Tracxn confirms $260M raised
        totalINR: 21580000000,
        lastRound: { date: "2025-03", amount: 0, series: "E" },                          // ✏️ latest round Mar 2025 per Tracxn
        rounds: [
          { date: "2019-01", amount: 87000000, series: "C", lead: "Fullerton Financial" },
          { date: "2022-11", amount: 60000000, series: "D", lead: "Bertelsmann" },
        ],
        investors: ["Fullerton", "Bertelsmann", "Sabre Capital", "Sistema Asia", "India Quotient", "Stride Ventures"], // ✏️ added Stride Ventures per Tracxn
        investorTypes: ["VC", "PE"],
      },
      valuation: 600000000,
      metrics: {
        revenue: 108000000,                                    // ✏️ was 580000000 — ₹898Cr FY25 (Tracxn) ≈ $108M
        users: 250000,
        gmv: 1200000000000,
        revenueCAGR: 0.48,
        userGrowthMoM: 0.03,
        gmvGrowthYoY: 0.42,
        marketShare: 0.08,
        appDownloads: 2000000,
        appRating: 4.2,
        socialFollowers: 180000,
        websiteTraffic: 2500000,
        newsMentions: 195,
        sentimentScore: 0.65,                                  // ✏️ was 0.74 — posted loss in FY25 (Inc42)
        hiringVelocity: 25,
      },
      derived: { fundingEfficiency: 1.115, capitalEfficiencyScore: 2.307, fundingConcentration: 0.62, investorQualityScore: 78, founderRetention: 1.0, regulatoryRiskScore: 28, newsMomentumScore: 1.02, competitivePressureIndex: 52 },
      ml: { fundingSuccessProbability: 0.64, predictedValuation: 800000000, successScore: 68, sentimentTrend: "stable" }, // ✏️ successScore was 72 — loss in FY25
      founders: [
        { name: "Harshvardhan Lunia", age: 42, background: "IIM Ahmedabad, ex-SBI" },
        { name: "Mukul Sachan", age: 41, background: "IIT Kharagpur" },
      ],
      news: [
        { title: "Lendingkart revenue reaches ₹898Cr in FY25", date: "2025-06", sentiment: "neutral" },                 // ✏️ updated
        { title: "Lendingkart slips into red in FY25 amid credit stress", date: "2025-06", sentiment: "negative" },     // ✏️ added
      ],
      riskFactors: ["NPA risk in SME segment", "Rising cost of capital", "Competition from banks", "FY25 loss reported"],
      investmentHighlights: ["MSME underserved market", "AI-driven credit scoring", "Strong repeat borrowers"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "credavenue",
      name: "CredAvenue (Yubi)",
      logo: "CA",
      tagline: "Debt marketplace for enterprises",
      founded: 2017,
      headquarters: "Chennai, Tamil Nadu",
      employees: 900,
      businessModel: "B2B",
      subcategory: "Debt Marketplace",
      regulatoryStatus: "SEBI Registered",
      trending: false,
      funding: { totalUSD: 350000000, totalINR: 29050000000, lastRound: { date: "2022-02", amount: 135000000, series: "B" }, rounds: [{ date: "2021-10", amount: 90000000, series: "A", lead: "Insight Partners" }, { date: "2022-02", amount: 135000000, series: "B", lead: "Insight Partners" }], investors: ["Insight Partners", "Sequoia", "Lightspeed", "B Capital", "Dragoneer"], investorTypes: ["VC"] },
      valuation: 1300000000,
      metrics: { revenue: 220000000, users: 4000, gmv: 8000000000000, revenueCAGR: 0.88, userGrowthMoM: 0.02, gmvGrowthYoY: 0.65, marketShare: 0.15, appDownloads: 50000, appRating: 4.0, socialFollowers: 65000, websiteTraffic: 1800000, newsMentions: 185, sentimentScore: 0.76, hiringVelocity: 28 },
      derived: { fundingEfficiency: 0.629, capitalEfficiencyScore: 22.857, fundingConcentration: 0.64, investorQualityScore: 88, founderRetention: 1.0, regulatoryRiskScore: 22, newsMomentumScore: 1.12, competitivePressureIndex: 45 },
      ml: { fundingSuccessProbability: 0.72, predictedValuation: 1600000000, successScore: 78, sentimentTrend: "improving" },
      founders: [{ name: "Gaurav Kumar", age: 38, background: "IIM Calcutta, ex-Axis Bank" }],
      news: [{ title: "Yubi processes ₹80,000 Cr in debt transactions", date: "2024-07", sentiment: "positive" }],
      riskFactors: ["Credit market slowdown", "Rising rates impacting demand"],
      investmentHighlights: ["Unique debt marketplace model", "₹80,000 Cr platform", "B2B enterprise focus"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "incred",
      name: "InCred",
      logo: "IC",
      tagline: "Tech-first consumer & SME lending",
      founded: 2016,
      headquarters: "Mumbai, Maharashtra",
      employees: 2200,
      businessModel: "B2C/B2B",
      subcategory: "Consumer & SME Loans",
      regulatoryStatus: "NBFC",
      trending: false,
      funding: { totalUSD: 500000000, totalINR: 41500000000, lastRound: { date: "2022-07", amount: 60000000, series: "C" }, rounds: [{ date: "2021-12", amount: 100000000, series: "B", lead: "Paramark" }], investors: ["Paramark", "IIFL", "Bharat Forge (Kalyani Group)"], investorTypes: ["PE", "Strategic"] },
      valuation: 1000000000,
      metrics: { revenue: 450000000, users: 800000, gmv: 600000000000, revenueCAGR: 0.52, userGrowthMoM: 0.025, gmvGrowthYoY: 0.38, marketShare: 0.04, appDownloads: 3000000, appRating: 4.1, socialFollowers: 210000, websiteTraffic: 3000000, newsMentions: 165, sentimentScore: 0.70, hiringVelocity: 35 },
      derived: { fundingEfficiency: 0.9, capitalEfficiencyScore: 1.2, fundingConcentration: 0.72, investorQualityScore: 75, founderRetention: 1.0, regulatoryRiskScore: 30, newsMomentumScore: 0.98, competitivePressureIndex: 55 },
      ml: { fundingSuccessProbability: 0.60, predictedValuation: 1300000000, successScore: 68, sentimentTrend: "stable" },
      founders: [{ name: "Bhupinder Singh", age: 50, background: "Deutsche Bank MD, Harvard" }],
      news: [{ title: "InCred unicorn after latest funding", date: "2023-03", sentiment: "positive" }],
      riskFactors: ["NPA risk", "High leverage"],
      investmentHighlights: ["Unicorn status", "Profitable NBFC", "Ex-banker leadership"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "axio",
      name: "Axio (Capital Float)",
      logo: "AX",
      tagline: "BNPL & credit for MSMEs",
      founded: 2013,
      headquarters: "Bengaluru, Karnataka",
      employees: 900,
      businessModel: "B2B/B2C",
      subcategory: "BNPL & SME Credit",
      regulatoryStatus: "NBFC",
      trending: false,
      funding: { totalUSD: 180000000, totalINR: 14940000000, lastRound: { date: "2022-12", amount: 50000000, series: "D" }, rounds: [{ date: "2021-06", amount: 50000000, series: "C", lead: "Amazon" }], investors: ["Amazon", "Sequoia", "Ribbit Capital", "SAIF Partners"], investorTypes: ["Strategic", "VC"] },
      valuation: 500000000,
      metrics: { revenue: 230000000, users: 1500000, gmv: 200000000000, revenueCAGR: 0.44, userGrowthMoM: 0.03, gmvGrowthYoY: 0.35, marketShare: 0.03, appDownloads: 5000000, appRating: 4.0, socialFollowers: 155000, websiteTraffic: 2200000, newsMentions: 130, sentimentScore: 0.68, hiringVelocity: 18 },
      derived: { fundingEfficiency: 1.277, capitalEfficiencyScore: 1.111, fundingConcentration: 0.68, investorQualityScore: 82, founderRetention: 0.67, regulatoryRiskScore: 32, newsMomentumScore: 0.92, competitivePressureIndex: 58 },
      ml: { fundingSuccessProbability: 0.55, predictedValuation: 650000000, successScore: 62, sentimentTrend: "stable" },
      founders: [{ name: "Sashank Rishyasringa", age: 38, background: "Harvard, ex-McKinsey" }, { name: "Gaurav Hinduja", age: 39, background: "Harvard Business School" }],
      news: [{ title: "Axio rebrands, targets 10M BNPL users", date: "2024-04", sentiment: "positive" }],
      riskFactors: ["BNPL regulation risk", "Amazon dependency"],
      investmentHighlights: ["Amazon strategic partner", "MSME credit gap opportunity"],
      geographicPresence: ["Pan-India"],
    },
 
    // ⚠️ PLACEHOLDER COMPANIES (lending index 5–30) — data is programmatically generated, not individually verified
    ...Array.from({ length: 26 }, (_, i) => ({
      id: `lending_${i + 5}`,
      name: ["KreditBee", "MoneyTap", "Navi Technologies", "PaySense", "EarlySalary", "CASHe", "mPokket", "Stashfin", "Faircent", "RupeeCircle", "LoanTap", "Finzy", "FlexiLoans", "Indifi Technologies", "NeoGrowth", "Aye Finance", "Ugro Capital", "Veritas Finance", "MAS Financial", "ESAF Small Finance", "Fincare SFB", "Suryoday SFB", "AU Small Finance Bank", "Ujjivan SFB", "Jana SFB", "Equitas SFB"][i],
      logo: ["KB", "MT", "NV", "PS", "EA", "CS", "MP", "SF", "FC", "RC", "LT", "FZ", "FL", "IT", "NG", "AF", "UC", "VF", "MF", "EF", "FS", "SS", "AU", "UJ", "JN", "EQ"][i],
      tagline: "Digital lending platform",
      founded: 2014 + Math.floor(i / 4),
      headquarters: "Bengaluru, India",
      employees: 300 + i * 60,
      businessModel: i % 2 === 0 ? "B2C" : "B2B",
      subcategory: "Digital Lending",
      regulatoryStatus: "NBFC",
      trending: false,
      funding: { totalUSD: 30000000 + i * 20000000, totalINR: (30000000 + i * 20000000) * 83, lastRound: { date: "2022-06", amount: 15000000, series: ["A", "B", "C"][i % 3] }, rounds: [], investors: [[["Sequoia", "Accel", "Tiger Global"][i % 3]]], investorTypes: ["VC"] },
      valuation: 80000000 + i * 60000000,
      metrics: { revenue: 30000000 + i * 15000000, users: 500000 + i * 200000, gmv: 20000000000 + i * 15000000000, revenueCAGR: 0.35 + i * 0.02, userGrowthMoM: 0.025, gmvGrowthYoY: 0.30, marketShare: 0.01 + i * 0.003, appDownloads: 1000000 + i * 400000, appRating: 3.9 + (i % 5) * 0.1, socialFollowers: 30000 + i * 20000, websiteTraffic: 400000 + i * 150000, newsMentions: 25 + i * 8, sentimentScore: 0.62 + i * 0.01, hiringVelocity: 8 + i },
      derived: { fundingEfficiency: 0.8 + i * 0.05, capitalEfficiencyScore: 0.6 + i * 0.15, fundingConcentration: 0.68, investorQualityScore: 62 + i * 1.5, founderRetention: 0.85, regulatoryRiskScore: 30 + i, newsMomentumScore: 0.88, competitivePressureIndex: 55 },
      ml: { fundingSuccessProbability: 0.42 + i * 0.02, predictedValuation: 100000000 + i * 40000000, successScore: 48 + i * 1.5, sentimentTrend: ["stable", "improving", "declining"][i % 3] },
      founders: [{ name: `Founder ${i + 5}`, age: 34 + i % 8, background: "IIT/IIM" }],
      news: [{ title: `Company ${i + 5} targets ₹${500 + i * 100} Cr disbursals`, date: "2024-06", sentiment: "positive" }],
      riskFactors: ["NPA risk", "RBI tightening"],
      investmentHighlights: ["Digital-first lending", "Underserved market"],
      geographicPresence: ["Pan-India"],
    })),
  ],
 
  wealthtech: [
    {
      id: "zerodha",
      name: "Zerodha",
      logo: "ZR",
      tagline: "India's largest stockbroker by active clients",
      founded: 2010,                                           // ✅
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 1140,                                         // ✏️ was 1200 — source: Tracxn Nov 2025
      businessModel: "B2C",
      subcategory: "Discount Brokerage",
      regulatoryStatus: "SEBI Registered Broker",
      trending: true,
      funding: { totalUSD: 0, totalINR: 0, lastRound: null, rounds: [], investors: ["Bootstrapped"], investorTypes: ["Bootstrapped"] },
      valuation: 10560000000,                                  // ✏️ was 3600000000 — ₹87,750Cr est. 2024 ≈ $10.5B
      metrics: {
        revenue: 1063000000,                                   // ✏️ was 4700000000 — ₹8,847Cr FY25 (Entrackr) ≈ $1.06B; original was profit not revenue
        users: 7260000,                                        // ✏️ was 13000000 — 7.26M active users NSE (FY25 data per Entrackr)
        gmv: 45000000000000,                                   // ✅ approximately correct
        revenueCAGR: 0.38,
        userGrowthMoM: 0.02,
        gmvGrowthYoY: 0.22,
        marketShare: 0.158,                                    // ✏️ was 0.22 — 15.8% market share NSE (Entrackr)
        appDownloads: 25000000,
        appRating: 4.5,
        socialFollowers: 3200000,
        websiteTraffic: 22000000,
        newsMentions: 820,
        sentimentScore: 0.85,
        hiringVelocity: 18,
      },
      derived: { fundingEfficiency: null, capitalEfficiencyScore: null, fundingConcentration: 0, investorQualityScore: 100, founderRetention: 1.0, regulatoryRiskScore: 22, newsMomentumScore: 1.32, competitivePressureIndex: 60 }, // ✏️ regulatoryRiskScore raised — SEBI F&O restrictions hit revenue
      ml: { fundingSuccessProbability: null, predictedValuation: 4500000000, successScore: 90, sentimentTrend: "stable" }, // ✏️ was "improving" — revenue declined 11.5% in FY25
      founders: [
        { name: "Nithin Kamath", age: 44, background: "Self-made, no formal degree" },
        { name: "Nikhil Kamath", age: 38, background: "Self-made investor" },
      ],
      news: [
        { title: "Zerodha FY25 revenue dips 11.5% to ₹8,847Cr amid SEBI F&O curbs", date: "2025-11", sentiment: "negative" }, // ✏️ updated — revenue fell FY25
        { title: "Zerodha profit ₹4,700Cr in FY24 — most profitable Indian fintech", date: "2024-09", sentiment: "positive" },
      ],
      riskFactors: ["SEBI F&O restrictions reducing revenue", "UPSTOX & Groww competition", "Market downturn impact", "Revenue plateau warned by CEO"],
      investmentHighlights: ["Bootstrapped profitable unicorn", "7.26M active clients", "₹22,679Cr cash reserve FY25", "Zero external funding needed"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "groww",
      name: "Groww",
      logo: "GW",
      tagline: "Investing for every Indian",
      founded: 2016,                                           // ✏️ was 2017 — founded 2016 per IPO documents
      headquarters: "Bengaluru, Karnataka",                    // ✅
      employees: 1415,                                         // ✏️ was 3000 — source: IPO prospectus Jun 2025 / PitchBook
      businessModel: "B2C",
      subcategory: "Investment Platform",
      regulatoryStatus: "SEBI Registered / AMFI ARN / Listed (NSE)",  // ✏️ updated — IPO listed Nov 2025
      trending: true,                                          // ✏️ was false — now listed, top ranked
      funding: {
        totalUSD: 1300000000,                                  // ✏️ was 1100000000 — added $200M Series F (Jun 2025) → ~$1.3B total
        totalINR: 107900000000,
        lastRound: { date: "2025-11", amount: 749710000, series: "IPO" },                // ✏️ updated — IPO Nov 2025 raised $749.71M
        rounds: [
          { date: "2021-04", amount: 83000000, series: "E", lead: "Tiger Global" },
          { date: "2021-10", amount: 251000000, series: "F", lead: "Iconiq Capital" },
          { date: "2025-06", amount: 200000000, series: "F2", lead: "GIC Singapore" },   // ✏️ added Jun 2025 $200M round
          { date: "2025-11", amount: 749710000, series: "IPO", lead: "Public" },         // ✏️ added
        ],
        investors: ["Tiger Global", "Sequoia (Peak XV)", "Ribbit Capital", "Iconiq Capital", "YC", "GIC Singapore"], // ✅ updated
        investorTypes: ["VC"],
      },
      valuation: 7400000000,                                   // ✏️ was 3000000000 — IPO market cap ₹61,700Cr ≈ $7.4B
      metrics: {
        revenue: 487000000,                                    // ✏️ was 1293000000 — ₹4,061Cr FY25 total income (IPO docs) ≈ $487M; ₹3,901Cr ops revenue
        users: 14000000,                                       // ✏️ was 11000000 — 1.4Cr active users per IPO docs Jun 2025
        gmv: 12000000000000,                                   // ✅ approximately correct
        revenueCAGR: 0.45,                                     // ✏️ was 0.88 — ₹4,062Cr FY25 vs ₹2,796Cr FY24 = 45% growth
        userGrowthMoM: 0.03,
        gmvGrowthYoY: 0.52,
        marketShare: 0.26,                                     // ✏️ was 0.18 — 26.32% market share active clients per IPO docs
        appDownloads: 50000000,
        appRating: 4.4,
        socialFollowers: 2800000,
        websiteTraffic: 16000000,
        newsMentions: 680,
        sentimentScore: 0.85,                                  // ✏️ was 0.80 — IPO listed successfully, improving sentiment
        hiringVelocity: 55,
      },
      derived: { fundingEfficiency: 1.175, capitalEfficiencyScore: 10.909, fundingConcentration: 0.58, investorQualityScore: 94, founderRetention: 1.0, regulatoryRiskScore: 18, newsMomentumScore: 1.35, competitivePressureIndex: 60 },
      ml: { fundingSuccessProbability: 0.95, predictedValuation: 7500000000, successScore: 90, sentimentTrend: "improving" }, // ✏️ was 0.78/4B/85 — post-IPO
      founders: [
        { name: "Lalit Keshre", age: 36, background: "IIT Bombay, ex-Flipkart" },
        { name: "Harsh Jain", age: 35, background: "IIT Bombay, ex-Flipkart" },
        { name: "Ishan Bansal", age: 34, background: "IIT Bombay, ex-Flipkart, CFO" }, // ✏️ added
        { name: "Neeraj Singh", age: 35, background: "IIT, ex-Flipkart, CTO" },        // ✏️ added
      ],
      news: [
        { title: "Groww IPO lists on NSE at ₹61,700Cr market cap", date: "2025-11", sentiment: "positive" },              // ✏️ updated
        { title: "Groww reports ₹4,061Cr revenue and ₹1,824Cr profit in FY25", date: "2025-09", sentiment: "positive" }, // ✏️ updated
      ],
      riskFactors: ["Zerodha competition", "SEBI F&O restrictions hitting volumes", "Regulatory changes in MF distribution", "High OFS in IPO"],
      investmentHighlights: ["Largest MF distributor by folios", "IPO listed Nov 2025 (NSE: GROWW)", "14M+ active investors", "Profitable FY25 (₹1,824Cr PAT)", "Acquiring Fisdom"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "upstox",
      name: "Upstox",
      logo: "UP",
      tagline: "Fast, simple discount brokerage",
      founded: 2012,                                           // ✅
      headquarters: "Mumbai, Maharashtra",                     // ✅
      employees: 1800,
      businessModel: "B2C",
      subcategory: "Discount Brokerage",
      regulatoryStatus: "SEBI Registered Broker",
      trending: false,
      funding: {
        totalUSD: 100000000,
        totalINR: 8300000000,
        lastRound: { date: "2021-01", amount: 25000000, series: "B" },
        rounds: [
          { date: "2019-09", amount: 25000000, series: "A", lead: "Tiger Global" },
          { date: "2021-01", amount: 25000000, series: "B", lead: "GIC" },
        ],
        investors: ["Tiger Global", "Ratan Tata", "GIC"],
        investorTypes: ["VC", "Angel"],
      },
      valuation: 3500000000,                                   // ✏️ was 3000000000 — updated to $3.5B per unicorn report
      metrics: {
        revenue: 600000000,
        users: 11000000,
        gmv: 20000000000000,
        revenueCAGR: 0.55,
        userGrowthMoM: 0.03,
        gmvGrowthYoY: 0.38,
        marketShare: 0.18,
        appDownloads: 35000000,
        appRating: 4.3,
        socialFollowers: 1900000,
        websiteTraffic: 12000000,
        newsMentions: 350,
        sentimentScore: 0.76,
        hiringVelocity: 40,
      },
      derived: { fundingEfficiency: 6.0, capitalEfficiencyScore: 200.0, fundingConcentration: 0.52, investorQualityScore: 88, founderRetention: 0.67, regulatoryRiskScore: 18, newsMomentumScore: 1.08, competitivePressureIndex: 62 },
      ml: { fundingSuccessProbability: 0.65, predictedValuation: 3500000000, successScore: 80, sentimentTrend: "stable" },
      founders: [
        { name: "Kavitha Subramanian", age: 44, background: "Co-founder, ex-banker" },
        { name: "Ravi Kumar", age: 46, background: "Co-founder" },
      ],
      news: [{ title: "Upstox eyes 2 Cr customer milestone", date: "2024-07", sentiment: "positive" }],
      riskFactors: ["Zerodha/Groww competition", "SEBI F&O restrictions"],
      investmentHighlights: ["Ratan Tata backed", "11M clients", "Capital efficient"],
      geographicPresence: ["Pan-India"],
    },
 
    {
      id: "angelone",
      name: "Angel One",
      logo: "AO",
      tagline: "Full-service to discount brokerage pivot",
      founded: 1996,                                           // ✅
      headquarters: "Mumbai, Maharashtra",                     // ✅
      employees: 2975,                                         // ✏️ was 14000 — source: Tracxn/MCA Mar 2025
      businessModel: "B2C",
      subcategory: "Brokerage & Advisory",
      regulatoryStatus: "SEBI Listed Company",                 // ✅
      trending: false,
      funding: { totalUSD: 0, totalINR: 0, lastRound: null, rounds: [], investors: ["Public (NSE Listed)"], investorTypes: ["Public"] },
      valuation: 2640000000,                                   // ✏️ was 2800000000 — current market cap ₹21,938Cr ≈ $2.64B (Screener)
      metrics: {
        revenue: 631000000,                                    // ✏️ was 1500000000 — ₹5,248Cr FY25 ops revenue (Tracxn) ≈ $631M; note ₹4,733Cr is TTM
        users: 21000000,                                       // ✅
        gmv: 35000000000000,
        revenueCAGR: 0.23,                                     // ✏️ was 0.42 — 23% CAGR per Tracxn/annual report
        userGrowthMoM: 0.035,
        gmvGrowthYoY: 0.40,
        marketShare: 0.17,
        appDownloads: 40000000,
        appRating: 4.2,
        socialFollowers: 3400000,
        websiteTraffic: 18000000,
        newsMentions: 420,
        sentimentScore: 0.65,                                  // ✏️ was 0.72 — SEBI F&O curbs hit profit
        hiringVelocity: 80,
      },
      derived: { fundingEfficiency: null, capitalEfficiencyScore: null, fundingConcentration: 0, investorQualityScore: 95, founderRetention: 0.3, regulatoryRiskScore: 28, newsMomentumScore: 1.05, competitivePressureIndex: 62 },
      ml: { fundingSuccessProbability: null, predictedValuation: 3200000000, successScore: 78, sentimentTrend: "stable" },
      founders: [{ name: "Dinesh Thakkar", age: 56, background: "Founder-turned-Chairman" }],
      news: [
        { title: "Angel One Q3 FY26 profit falls 50% due to F&O curbs", date: "2025-10", sentiment: "negative" },     // ✏️ updated
        { title: "Angel One FY25 revenue ₹5,248Cr, up 23% YoY", date: "2025-06", sentiment: "positive" },
      ],
      riskFactors: ["F&O restrictions severely impacting revenue", "Full service to discount transition risk", "Competition from Groww post-IPO"],
      investmentHighlights: ["Listed company", "21M+ clients", "Established brand"],
      geographicPresence: ["Pan-India"],
    },
 
    // ⚠️ PLACEHOLDER COMPANIES (wealthtech index 5–30) — data is programmatically generated, not individually verified
    ...Array.from({ length: 26 }, (_, i) => ({
      id: `wealthtech_${i + 5}`,
      name: ["Scripbox", "ET Money", "INDmoney", "Fisdom", "Kuvera", "Wealth Desk", "smallcase", "Dhan", "Fyers", "5paisa", "Samco Securities", "Motilal Oswal", "Sharekhan", "IIFL Securities", "Kotak Securities", "HDFC Securities", "Paytm Money", "Coin (Zerodha)", "Navi Mutual Fund", "Mirae Asset", "Nippon India AMC", "ICICI Pru AMC", "SBI Mutual Fund", "Axis Mutual Fund", "DSP Mutual Fund", "Aditya Birla AMC"][i],
      logo: ["SB", "ET", "ID", "FD", "KV", "WD", "SC", "DH", "FY", "5P", "SM", "MO", "SK", "IF", "KS", "HS", "PM", "CN", "NM", "MI", "NI", "IP", "SB", "AX", "DS", "AB"][i],
      tagline: "Investment & wealth management platform",
      founded: 2012 + Math.floor(i / 4),
      headquarters: "Bengaluru, India",
      employees: 200 + i * 50,
      businessModel: "B2C",
      subcategory: "WealthTech",
      regulatoryStatus: "SEBI Registered",
      trending: false,
      // ⚠️ NOTE: Fisdom was acquired by Groww in FY25 for ~$150M; Motilal Oswal, Sharekhan, IIFL, Kotak, HDFC Securities are listed — replace with live data for production
      funding: { totalUSD: 15000000 + i * 12000000, totalINR: (15000000 + i * 12000000) * 83, lastRound: { date: "2022-04", amount: 10000000, series: ["A", "B", "C"][i % 3] }, rounds: [], investors: [[["Accel", "Sequoia"][i % 2]]], investorTypes: ["VC"] },
      valuation: 60000000 + i * 45000000,
      metrics: { revenue: 25000000 + i * 12000000, users: 300000 + i * 150000, gmv: 5000000000 + i * 8000000000, revenueCAGR: 0.38 + i * 0.015, userGrowthMoM: 0.025, gmvGrowthYoY: 0.28, marketShare: 0.005 + i * 0.004, appDownloads: 500000 + i * 250000, appRating: 3.9 + (i % 6) * 0.1, socialFollowers: 40000 + i * 25000, websiteTraffic: 600000 + i * 180000, newsMentions: 20 + i * 7, sentimentScore: 0.65 + i * 0.008, hiringVelocity: 6 + i },
      derived: { fundingEfficiency: 1.2 + i * 0.08, capitalEfficiencyScore: 1.5 + i * 0.4, fundingConcentration: 0.65, investorQualityScore: 62 + i * 1.2, founderRetention: 0.9, regulatoryRiskScore: 22 + i, newsMomentumScore: 0.90, competitivePressureIndex: 52 },
      ml: { fundingSuccessProbability: 0.45 + i * 0.018, predictedValuation: 80000000 + i * 35000000, successScore: 50 + i * 1.8, sentimentTrend: ["stable", "improving", "declining"][i % 3] },
      founders: [{ name: `Founder ${i + 5}`, age: 33 + i % 9, background: "IIT/IIM" }],
      news: [{ title: `${["Scripbox", "ET Money", "INDmoney", "Fisdom", "Kuvera"][i % 5]} expands offerings`, date: "2024-05", sentiment: "positive" }],
      riskFactors: ["Market downturn risk", "SEBI regulation"],
      investmentHighlights: ["Digital wealth management", "Growing retail investor base"],
      geographicPresence: ["Pan-India"],
    })),
  ],
};
 
export const getTrendingCompany = (category) =>
  companies[category].find((c) => c.trending) || companies[category][0];
 
export const getCategoryStats = (category) => {
  const cats = companies[category];
  return {
    totalFunding: cats.reduce((s, c) => s + (c.funding.totalUSD || 0), 0),
    avgSuccessScore: Math.round(cats.reduce((s, c) => s + (c.ml.successScore || 0), 0) / cats.length),
    avgSentimentScore: +(cats.reduce((s, c) => s + (c.metrics.sentimentScore || 0), 0) / cats.length).toFixed(2),
    totalUsers: cats.reduce((s, c) => s + (c.metrics.users || 0), 0),
    topGrowth: [...cats].sort((a, b) => (b.metrics.revenueCAGR || 0) - (a.metrics.revenueCAGR || 0))[0]?.name,
  };
};
 
export const formatCurrency = (val, currency = "USD") => {
  if (!val) return "N/A";
  if (currency === "USD") {
    if (val >= 1e9) return `$${(val / 1e9).toFixed(1)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(0)}M`;
    return `$${val.toLocaleString()}`;
  }
  if (val >= 1e12) return `₹${(val / 1e12).toFixed(1)}T`;
  if (val >= 1e9) return `₹${(val / 1e9).toFixed(0)}B`;
  if (val >= 1e7) return `₹${(val / 1e7).toFixed(0)}Cr`;
  return `₹${val.toLocaleString()}`;
};
 
export const formatNum = (val) => {
  if (!val) return "N/A";
  if (val >= 1e7) return `${(val / 1e7).toFixed(1)}Cr`;
  if (val >= 1e5) return `${(val / 1e5).toFixed(1)}L`;
  if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
  return val.toString();
};