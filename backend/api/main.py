"""
FIIP — FastAPI Backend
======================
Routes:
  GET  /companies/{category}          → list 30 companies
  GET  /company/{id}                  → full company detail
  POST /predict/{id}                  → ML predictions
  POST /recommend                     → personalized investment guide
  POST /benchmark/{id}                → peer comparison
  POST /chat                          → LLM Q&A (GPT-4 + DB context)
  GET  /market/trends                 → category-level trends

Run:
  pip install fastapi uvicorn motor python-dotenv openai
  uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="FIIP API", version="1.0.0")

# ── CORS (allow React dev server) ─────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Pydantic Models ────────────────────────────────────────

class RecommendRequest(BaseModel):
    risk_appetite: str = "moderate"          # conservative | moderate | aggressive
    preferred_categories: Optional[List[str]] = None
    investment_horizon: str = "medium"        # short | medium | long
    top_n: int = 5

class ChatRequest(BaseModel):
    question: str
    context_companies: Optional[List[str]] = None  # company IDs to include as context

class BenchmarkRequest(BaseModel):
    category: str
    top_n: int = 5

# ── ML Models (lazy-loaded) ────────────────────────────────

_models = {}

def get_models():
    if not _models:
        try:
            import sys
            sys.path.insert(0, os.path.join(os.path.dirname(__file__), "ml"))
            from ml_models import (
                FundingSuccessPredictor, ValuationForecaster,
                SuccessScoreCalculator, SentimentTrendAnalyzer,
                InvestmentRecommender
            )
            _models["fsp"]  = FundingSuccessPredictor.load()
            _models["vf"]   = ValuationForecaster.load()
            _models["ssc"]  = SuccessScoreCalculator.load()
            _models["sta"]  = SentimentTrendAnalyzer(use_finbert=False)
            _models["rec"]  = InvestmentRecommender()
        except Exception as e:
            print(f"[WARNING] Models not loaded: {e}")
    return _models

# ── MongoDB (optional, falls back to static data) ─────────

async def get_db():
    try:
        from motor.motor_asyncio import AsyncIOMotorClient
        client = AsyncIOMotorClient(os.getenv("MONGODB_URI", "mongodb://localhost:27017"))
        return client["fiip"]
    except Exception:
        return None

# ── ROUTES ─────────────────────────────────────────────────

@app.get("/")
async def root():
    return {"message": "FIIP API is running", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "ok", "models_loaded": len(get_models()) > 0}

@app.get("/companies/{category}")
async def get_companies(category: str, limit: int = 30, offset: int = 0):
    """Returns list of companies in a category."""
    valid = ["payments", "lending", "wealthtech"]
    if category not in valid:
        raise HTTPException(400, f"Category must be one of {valid}")
    
    db = await get_db()
    if db:
        companies = await db.companies.find(
            {"category": category},
            {"_id": 0}
        ).skip(offset).limit(limit).to_list(limit)
        return {"category": category, "companies": companies, "total": len(companies)}
    
    # Fallback: return mock summary
    return {
        "category": category,
        "message": "Connect MongoDB or use frontend static data",
        "companies": [],
        "total": 0
    }

@app.get("/company/{company_id}")
async def get_company(company_id: str):
    """Returns full company detail."""
    db = await get_db()
    if db:
        company = await db.companies.find_one({"id": company_id}, {"_id": 0})
        if not company:
            raise HTTPException(404, "Company not found")
        return company
    raise HTTPException(503, "Database not connected")

@app.post("/predict/{company_id}")
async def predict(company_id: str):
    """
    Run all ML models for a company.
    Returns: funding_probability, predicted_valuation, success_score, sentiment_trend
    """
    models = get_models()
    if not models:
        # Return pre-computed values from static data
        return {
            "company_id": company_id,
            "note": "Models not loaded — returning static predictions",
            "funding_success_probability": 0.65,
            "predicted_valuation_usd": 1_500_000_000,
            "success_score": 72,
            "sentiment_trend": "stable",
        }
    
    db = await get_db()
    if not db:
        raise HTTPException(503, "Database required for live predictions")
    
    company = await db.companies.find_one({"id": company_id})
    if not company:
        raise HTTPException(404, "Company not found")
    
    # Build feature vector
    import pandas as pd
    from ml_models import prepare_features
    
    features = {
        "age_years": 2024 - company.get("founded", 2018),
        "total_funding_usd": company.get("funding", {}).get("totalUSD", 0),
        "num_rounds": len(company.get("funding", {}).get("rounds", [])),
        "revenue": company.get("metrics", {}).get("revenue", 0),
        "users": company.get("metrics", {}).get("users", 0),
        "gmv": company.get("metrics", {}).get("gmv", 0),
        "capital_efficiency": company.get("derived", {}).get("capitalEfficiencyScore", 1.0),
        "funding_efficiency": company.get("derived", {}).get("fundingEfficiency", 0.5),
        "revenue_cagr": company.get("metrics", {}).get("revenueCAGR", 0.2),
        "user_growth_mom": company.get("metrics", {}).get("userGrowthMoM", 0.02),
        "sentiment_score": company.get("metrics", {}).get("sentimentScore", 0.6),
        "hiring_velocity": company.get("metrics", {}).get("hiringVelocity", 10),
        "investor_quality_score": company.get("derived", {}).get("investorQualityScore", 70),
        "regulatory_risk_score": company.get("derived", {}).get("regulatoryRiskScore", 30),
        "founder_retention": company.get("derived", {}).get("founderRetention", 0.8),
        "news_momentum_score": company.get("derived", {}).get("newsMomentumScore", 1.0),
        "competitive_pressure_index": company.get("derived", {}).get("competitivePressureIndex", 50),
        "market_share": company.get("metrics", {}).get("marketShare", 0.05),
        "app_rating": company.get("metrics", {}).get("appRating", 4.0),
        "category": company.get("category", "payments"),
        "stage": "series_c",
    }
    
    X, _, _ = prepare_features(pd.DataFrame([features]))
    
    fund_prob = float(models["fsp"].predict_proba(X)[0])
    pred_val  = float(models["vf"].predict(X)[0])
    
    score_input = {k: features.get(k, 0.5) for k in models["ssc"].WEIGHTS.keys()}
    success_score = models["ssc"].predict(score_input)
    
    sentiment = models["sta"].analyze(
        company.get("name", ""),
        company.get("news", [])
    )
    
    return {
        "company_id": company_id,
        "company_name": company.get("name"),
        "funding_success_probability": round(fund_prob, 3),
        "predicted_valuation_usd": round(pred_val),
        "success_score": success_score,
        "sentiment_trend": sentiment["trend"],
        "current_sentiment_score": sentiment["current_score"],
    }

@app.post("/recommend")
async def recommend(req: RecommendRequest):
    """Personalized investment recommendations."""
    models = get_models()
    
    db = await get_db()
    companies = []
    
    if db:
        query = {}
        if req.preferred_categories:
            query["category"] = {"$in": req.preferred_categories}
        companies = await db.companies.find(query, {"_id": 0}).to_list(100)
    
    if not companies:
        # Return demo recommendations
        return {
            "risk_appetite": req.risk_appetite,
            "investment_horizon": req.investment_horizon,
            "recommendations": [
                {"name": "PhonePe", "category": "payments", "recommendation_score": 88.5, "reason": "Market leader, IPO candidate"},
                {"name": "Zerodha", "category": "wealthtech", "recommendation_score": 85.2, "reason": "Profitable, bootstrapped"},
                {"name": "Groww", "category": "wealthtech", "recommendation_score": 82.1, "reason": "Strong growth, IPO pipeline"},
                {"name": "Razorpay", "category": "payments", "recommendation_score": 79.4, "reason": "B2B leader, capital efficient"},
                {"name": "Lendingkart", "category": "lending", "recommendation_score": 71.2, "reason": "MSME lending opportunity"},
            ],
            "note": "Connect MongoDB for live recommendations",
        }
    
    if not models:
        raise HTTPException(503, "ML models not loaded")
    
    result = models["rec"].recommend(
        companies=companies,
        risk_appetite=req.risk_appetite,
        preferred_categories=req.preferred_categories,
        investment_horizon=req.investment_horizon,
        top_n=req.top_n,
    )
    return result

@app.post("/benchmark/{company_id}")
async def benchmark(company_id: str, req: BenchmarkRequest):
    """Compare company vs peers in the same category."""
    db = await get_db()
    if not db:
        return {
            "company_id": company_id,
            "note": "Connect MongoDB for live benchmarking",
            "rankings": {
                "revenue_cagr":       {"value": 0.74, "percentile": 85, "category_avg": 0.42},
                "capital_efficiency": {"value": 2.28, "percentile": 72, "category_avg": 1.85},
                "sentiment_score":    {"value": 0.78, "percentile": 88, "category_avg": 0.65},
            }
        }
    
    companies = await db.companies.find(
        {"category": req.category}, {"_id": 0}
    ).to_list(100)
    
    import pandas as pd
    from ml_models import prepare_features, CompetitiveAnalyzer
    
    records = []
    for c in companies:
        row = {
            "id": c["id"],
            "revenue_cagr": c.get("metrics", {}).get("revenueCAGR", 0),
            "capital_efficiency": c.get("derived", {}).get("capitalEfficiencyScore", 0),
            "sentiment_score": c.get("metrics", {}).get("sentimentScore", 0),
            "market_share": c.get("metrics", {}).get("marketShare", 0),
            "user_growth_mom": c.get("metrics", {}).get("userGrowthMoM", 0),
            "investor_quality_score": c.get("derived", {}).get("investorQualityScore", 0),
            "success_score": c.get("ml", {}).get("successScore", 0),
        }
        records.append(row)
    
    df = pd.DataFrame(records).set_index("id")
    analyzer = CompetitiveAnalyzer()
    return analyzer.benchmark(company_id, df, top_n=req.top_n)

@app.post("/chat")
async def chat(req: ChatRequest):
    """
    LLM-powered Q&A using GPT-4 + company database context.
    Examples:
      - "Which payment company has the best growth rate?"
      - "Compare Paytm and PhonePe"
      - "Risks of investing in BharatPe?"
    """
    import openai
    
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return {
            "answer": "OpenAI API key not configured. Set OPENAI_API_KEY in .env",
            "question": req.question,
        }
    
    # Build context from DB
    db = await get_db()
    context = ""
    
    if db:
        # Smart context: extract mentioned company names
        question_lower = req.question.lower()
        all_companies = await db.companies.find({}, {"_id": 0}).to_list(90)
        
        relevant = [
            c for c in all_companies
            if c.get("name", "").lower() in question_lower
            or any(kw in question_lower for kw in [c.get("category", ""), c.get("subcategory", "").lower()])
        ]
        
        if not relevant:
            # Top 10 by success score as general context
            relevant = sorted(all_companies, key=lambda x: x.get("ml", {}).get("successScore", 0), reverse=True)[:10]
        
        # Serialize relevant companies to compact JSON
        context_data = []
        for c in relevant[:8]:
            context_data.append({
                "name": c.get("name"),
                "category": c.get("category"),
                "valuation_usd": c.get("valuation"),
                "total_funding_usd": c.get("funding", {}).get("totalUSD"),
                "revenue": c.get("metrics", {}).get("revenue"),
                "users": c.get("metrics", {}).get("users"),
                "revenue_cagr": c.get("metrics", {}).get("revenueCAGR"),
                "market_share": c.get("metrics", {}).get("marketShare"),
                "success_score": c.get("ml", {}).get("successScore"),
                "funding_probability": c.get("ml", {}).get("fundingSuccessProbability"),
                "sentiment_trend": c.get("ml", {}).get("sentimentTrend"),
                "risk_factors": c.get("riskFactors", []),
                "highlights": c.get("investmentHighlights", []),
            })
        
        import json
        context = json.dumps(context_data, indent=2)
    
    system_prompt = """You are FIIP — an expert AI analyst for the Indian Fintech ecosystem.
You have access to real-time data on Indian fintech companies including funding, revenue, growth metrics, and AI-generated predictions.

When answering:
- Be specific and data-driven. Cite exact numbers when available.
- Structure complex comparisons as bullet points.
- Always mention key risks alongside opportunities.
- If asked for investment advice, frame it as analytical insights, not financial advice.
- For "undervalued" or "best" queries, use success_score and revenue_cagr as primary signals.

You are analyzing Indian Fintech companies. All currency amounts are in USD unless specified.
"""
    
    user_message = f"""Question: {req.question}

Available Company Data:
{context if context else "No database connected. Answer from general knowledge about Indian fintech."}"""
    
    client = openai.OpenAI(api_key=api_key)
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message},
        ],
        temperature=0.3,
        max_tokens=800,
    )
    
    return {
        "question": req.question,
        "answer": response.choices[0].message.content,
        "model": "gpt-4o",
        "companies_in_context": len(context_data) if db else 0,
    }

@app.get("/market/trends")
async def market_trends():
    """Returns category-level trend data for the landing page charts."""
    return {
        "categories": {
            "payments": {
                "trend_score": 82,
                "total_funding_2024": 4_200_000_000,
                "avg_growth_rate": 0.38,
                "hot_subcategories": ["UPI", "BNPL", "Merchant Payments"],
                "momentum": "rising",
                "yoy_change": 0.24,
            },
            "lending": {
                "trend_score": 74,
                "total_funding_2024": 2_800_000_000,
                "avg_growth_rate": 0.44,
                "hot_subcategories": ["SME Lending", "BNPL", "Debt Marketplace"],
                "momentum": "stable",
                "yoy_change": 0.12,
            },
            "wealthtech": {
                "trend_score": 88,
                "total_funding_2024": 1_900_000_000,
                "avg_growth_rate": 0.52,
                "hot_subcategories": ["Discount Brokerage", "MF Distribution", "smallcases"],
                "momentum": "surging",
                "yoy_change": 0.38,
            },
        },
        "top_news": [
            {"title": "India's UPI crosses 15B monthly transactions", "category": "payments", "date": "2024-11"},
            {"title": "SEBI allows fractional ownership of securities", "category": "wealthtech", "date": "2024-10"},
            {"title": "RBI raises NBFC provisioning norms", "category": "lending", "date": "2024-09"},
            {"title": "Groww becomes largest MF distributor by folios", "category": "wealthtech", "date": "2024-10"},
            {"title": "BharatPe eyes IPO at $3B valuation", "category": "payments", "date": "2024-11"},
        ],
        "monthly_funding": [
            {"month": "Jan 2024", "payments": 420, "lending": 280, "wealthtech": 190},
            {"month": "Feb 2024", "payments": 380, "lending": 310, "wealthtech": 220},
            {"month": "Mar 2024", "payments": 510, "lending": 290, "wealthtech": 280},
            {"month": "Apr 2024", "payments": 460, "lending": 340, "wealthtech": 310},
            {"month": "May 2024", "payments": 530, "lending": 380, "wealthtech": 350},
            {"month": "Jun 2024", "payments": 490, "lending": 420, "wealthtech": 390},
            {"month": "Jul 2024", "payments": 610, "lending": 360, "wealthtech": 420},
            {"month": "Aug 2024", "payments": 580, "lending": 400, "wealthtech": 460},
            {"month": "Sep 2024", "payments": 640, "lending": 450, "wealthtech": 500},
            {"month": "Oct 2024", "payments": 720, "lending": 480, "wealthtech": 550},
            {"month": "Nov 2024", "payments": 680, "lending": 510, "wealthtech": 590},
        ]
    }
