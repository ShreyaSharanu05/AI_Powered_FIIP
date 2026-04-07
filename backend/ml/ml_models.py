"""
FIIP — ML Models Suite
======================
Models:
  1. FundingSuccessPredictor   — RandomForestClassifier
  2. ValuationForecaster        — GradientBoostingRegressor
  3. SuccessScoreCalculator     — Weighted composite scorer
  4. SentimentTrendAnalyzer     — FinBERT / VADER pipeline

Run:  python ml_models.py
"""

import numpy as np
import pandas as pd
import json
import warnings
warnings.filterwarnings("ignore")

from sklearn.ensemble import RandomForestClassifier, GradientBoostingRegressor
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import classification_report, r2_score, mean_absolute_error
from sklearn.pipeline import Pipeline
import joblib
import os

# ─────────────────────────────────────────────
# 0. SYNTHETIC TRAINING DATA GENERATOR
#    (Replace with real MongoDB fetch in production)
# ─────────────────────────────────────────────

np.random.seed(42)

def generate_training_data(n=2000):
    """
    Simulates realistic Indian fintech company data.
    In production: replace with pymongo fetch from DB.
    """
    categories = ["payments", "lending", "wealthtech", "insurtech", "neobank"]
    stages = ["seed", "series_a", "series_b", "series_c", "series_d", "pre_ipo"]
    
    data = []
    for _ in range(n):
        category = np.random.choice(categories)
        stage = np.random.choice(stages)
        founding_year = np.random.randint(2010, 2023)
        age_years = 2026 - founding_year
        
        # Base funding signal
        total_funding = np.random.lognormal(mean=17, sigma=2.0)  # USD
        num_rounds = np.random.randint(1, 7)
        
        # Correlated metrics (realistic)
        revenue = total_funding * np.random.uniform(0.1, 2.5)
        users = np.random.lognormal(mean=13, sigma=2.5)
        gmv = revenue * np.random.uniform(2, 20)
        
        # Derived
        capital_efficiency = gmv / max(total_funding, 1)
        funding_efficiency = revenue / max(total_funding, 1)
        revenue_cagr = np.random.beta(2, 5) * 1.5
        user_growth_mom = np.random.beta(1.5, 8)
        sentiment_score = np.random.beta(5, 3)
        hiring_velocity = np.random.exponential(20)
        investor_quality = np.random.randint(40, 100)
        regulatory_risk = np.random.randint(10, 80)
        founder_retention = np.random.choice([0.33, 0.5, 0.67, 1.0])
        news_momentum = np.random.gamma(2, 0.5)
        competitive_pressure = np.random.randint(20, 90)
        market_share = np.random.beta(1, 20)
        app_rating = np.random.uniform(3.0, 4.9)
        
        # ── Labels ──────────────────────────────
        # funding_success: raised next round within 12m
        funding_score = (
            0.25 * np.clip(capital_efficiency / 10, 0, 1) +
            0.20 * np.clip(revenue_cagr, 0, 1) +
            0.15 * (investor_quality / 100) +
            0.15 * sentiment_score +
            0.10 * (1 - regulatory_risk / 100) +
            0.10 * founder_retention +
            0.05 * np.clip(hiring_velocity / 50, 0, 1)
        )
        funding_success = int(funding_score + np.random.normal(0, 0.15) > 0.45)
        
        # valuation_next (regression target)
        valuation_next = total_funding * np.random.uniform(2, 8) * (1 + revenue_cagr)
        
        # success_score (0-100)
        raw_success = (
            0.20 * np.clip(revenue_cagr, 0, 1) +
            0.15 * (investor_quality / 100) +
            0.15 * np.clip(capital_efficiency / 15, 0, 1) +
            0.12 * sentiment_score +
            0.10 * founder_retention +
            0.10 * (1 - regulatory_risk / 100) +
            0.08 * np.clip(market_share * 10, 0, 1) +
            0.05 * (app_rating / 5) +
            0.05 * np.clip(hiring_velocity / 100, 0, 1)
        ) * 100
        success_score = np.clip(raw_success + np.random.normal(0, 5), 0, 100)
        
        data.append({
            # Features
            "category": category,
            "stage": stage,
            "age_years": age_years,
            "total_funding_usd": total_funding,
            "num_rounds": num_rounds,
            "revenue": revenue,
            "users": users,
            "gmv": gmv,
            "capital_efficiency": capital_efficiency,
            "funding_efficiency": funding_efficiency,
            "revenue_cagr": revenue_cagr,
            "user_growth_mom": user_growth_mom,
            "sentiment_score": sentiment_score,
            "hiring_velocity": hiring_velocity,
            "investor_quality_score": investor_quality,
            "regulatory_risk_score": regulatory_risk,
            "founder_retention": founder_retention,
            "news_momentum_score": news_momentum,
            "competitive_pressure_index": competitive_pressure,
            "market_share": market_share,
            "app_rating": app_rating,
            # Targets
            "funding_success": funding_success,
            "valuation_next": valuation_next,
            "success_score": success_score,
        })
    
    return pd.DataFrame(data)


# ─────────────────────────────────────────────
# 1. FEATURE ENGINEERING
# ─────────────────────────────────────────────

NUMERIC_FEATURES = [
    "age_years", "total_funding_usd", "num_rounds", "revenue", "users", "gmv",
    "capital_efficiency", "funding_efficiency", "revenue_cagr", "user_growth_mom",
    "sentiment_score", "hiring_velocity", "investor_quality_score",
    "regulatory_risk_score", "founder_retention", "news_momentum_score",
    "competitive_pressure_index", "market_share", "app_rating",
]

CATEGORICAL_FEATURES = ["category", "stage"]

def prepare_features(df):
    """Encode categoricals and return full feature matrix X."""
    X = df[NUMERIC_FEATURES].copy()
    
    le_cat = LabelEncoder()
    le_stage = LabelEncoder()
    X["category_enc"] = le_cat.fit_transform(df["category"])
    X["stage_enc"] = le_stage.fit_transform(df["stage"])
    
    return X, le_cat, le_stage


# ─────────────────────────────────────────────
# 2. MODEL 1 — FUNDING SUCCESS PREDICTOR
# ─────────────────────────────────────────────

class FundingSuccessPredictor:
    """
    Predicts probability a company will raise next round within 12 months.
    Algorithm: RandomForestClassifier
    Output: float [0, 1]
    """
    
    def __init__(self):
        self.model = RandomForestClassifier(
            n_estimators=200,
            max_depth=12,
            min_samples_split=10,
            min_samples_leaf=5,
            class_weight="balanced",
            random_state=42,
            n_jobs=-1,
        )
        self.scaler = StandardScaler()
        self.feature_importances_ = None
        self.is_trained = False
    
    def train(self, X, y):
        X_scaled = self.scaler.fit_transform(X)
        X_train, X_val, y_train, y_val = train_test_split(
            X_scaled, y, test_size=0.2, random_state=42, stratify=y
        )
        self.model.fit(X_train, y_train)
        
        # Evaluation
        y_pred = self.model.predict(X_val)
        print("\n[FundingSuccessPredictor] Validation Report:")
        print(classification_report(y_val, y_pred))
        
        # Cross-val
        cv_scores = cross_val_score(self.model, X_scaled, y, cv=5, scoring="roc_auc")
        print(f"  ROC-AUC: {cv_scores.mean():.3f} ± {cv_scores.std():.3f}")
        
        # Feature importances
        self.feature_importances_ = dict(zip(
            X.columns, self.model.feature_importances_
        ))
        self.is_trained = True
        return self
    
    def predict_proba(self, X):
        """Returns probability of funding success."""
        X_scaled = self.scaler.transform(X)
        return self.model.predict_proba(X_scaled)[:, 1]
    
    def top_features(self, n=10):
        if not self.feature_importances_:
            return {}
        return dict(sorted(
            self.feature_importances_.items(),
            key=lambda x: x[1], reverse=True
        )[:n])
    
    def save(self, path="models/funding_predictor.pkl"):
        os.makedirs("models", exist_ok=True)
        joblib.dump({"model": self.model, "scaler": self.scaler}, path)
    
    @classmethod
    def load(cls, path="models/funding_predictor.pkl"):
        obj = cls()
        saved = joblib.load(path)
        obj.model = saved["model"]
        obj.scaler = saved["scaler"]
        obj.is_trained = True
        return obj


# ─────────────────────────────────────────────
# 3. MODEL 2 — VALUATION FORECASTER
# ─────────────────────────────────────────────

class ValuationForecaster:
    """
    Forecasts expected valuation at next funding round (USD).
    Algorithm: GradientBoostingRegressor
    Output: float (USD valuation)
    """
    
    def __init__(self):
        self.model = GradientBoostingRegressor(
            n_estimators=300,
            learning_rate=0.05,
            max_depth=5,
            min_samples_split=20,
            min_samples_leaf=10,
            subsample=0.8,
            random_state=42,
        )
        self.scaler = StandardScaler()
        self.is_trained = False
    
    def train(self, X, y):
        # Log-transform target (valuations are log-normal)
        y_log = np.log1p(y)
        
        X_scaled = self.scaler.fit_transform(X)
        X_train, X_val, y_train, y_val = train_test_split(
            X_scaled, y_log, test_size=0.2, random_state=42
        )
        self.model.fit(X_train, y_train)
        
        # Evaluation
        y_pred_log = self.model.predict(X_val)
        y_pred = np.expm1(y_pred_log)
        y_actual = np.expm1(y_val)
        
        r2 = r2_score(y_val, y_pred_log)
        mae_pct = np.mean(np.abs(y_pred - y_actual) / y_actual) * 100
        
        print(f"\n[ValuationForecaster] R² (log scale): {r2:.3f}")
        print(f"  Mean Absolute % Error: {mae_pct:.1f}%")
        
        cv_scores = cross_val_score(self.model, X_scaled, y_log, cv=5, scoring="r2")
        print(f"  CV R²: {cv_scores.mean():.3f} ± {cv_scores.std():.3f}")
        
        self.is_trained = True
        return self
    
    def predict(self, X):
        """Returns predicted valuation in USD."""
        X_scaled = self.scaler.transform(X)
        y_log = self.model.predict(X_scaled)
        return np.expm1(y_log)
    
    def save(self, path="models/valuation_forecaster.pkl"):
        os.makedirs("models", exist_ok=True)
        joblib.dump({"model": self.model, "scaler": self.scaler}, path)
    
    @classmethod
    def load(cls, path="models/valuation_forecaster.pkl"):
        obj = cls()
        saved = joblib.load(path)
        obj.model = saved["model"]
        obj.scaler = saved["scaler"]
        obj.is_trained = True
        return obj


# ─────────────────────────────────────────────
# 4. MODEL 3 — SUCCESS SCORE CALCULATOR
# ─────────────────────────────────────────────

class SuccessScoreCalculator:
    """
    Calculates 0-100 unicorn/exit likelihood score.
    Method: Weighted multi-dimensional scoring + GBR calibration
    """
    
    # Weights for each dimension (sum = 1.0)
    WEIGHTS = {
        "revenue_cagr":              0.18,
        "capital_efficiency":        0.15,
        "investor_quality_score":    0.14,
        "sentiment_score":           0.10,
        "founder_retention":         0.10,
        "regulatory_risk_score":     0.09,  # inverted
        "market_share":              0.08,
        "user_growth_mom":           0.07,
        "app_rating":                0.05,
        "hiring_velocity":           0.04,
    }
    
    def __init__(self):
        # Calibrator to align composite score with actual outcomes
        self.calibrator = GradientBoostingRegressor(
            n_estimators=100, learning_rate=0.1, max_depth=3, random_state=42
        )
        self.scaler = StandardScaler()
        self.is_trained = False
    
    def _composite_score(self, row):
        """Rule-based composite score before calibration."""
        s = 0.0
        
        # Normalize each metric to [0, 1]
        s += self.WEIGHTS["revenue_cagr"]           * np.clip(row["revenue_cagr"], 0, 1)
        s += self.WEIGHTS["capital_efficiency"]     * np.clip(row["capital_efficiency"] / 20, 0, 1)
        s += self.WEIGHTS["investor_quality_score"] * (row["investor_quality_score"] / 100)
        s += self.WEIGHTS["sentiment_score"]         * row["sentiment_score"]
        s += self.WEIGHTS["founder_retention"]       * row["founder_retention"]
        s += self.WEIGHTS["regulatory_risk_score"]  * (1 - row["regulatory_risk_score"] / 100)
        s += self.WEIGHTS["market_share"]            * np.clip(row["market_share"] * 10, 0, 1)
        s += self.WEIGHTS["user_growth_mom"]         * np.clip(row["user_growth_mom"] / 0.2, 0, 1)
        s += self.WEIGHTS["app_rating"]              * (row["app_rating"] / 5)
        s += self.WEIGHTS["hiring_velocity"]         * np.clip(row["hiring_velocity"] / 100, 0, 1)
        
        return s * 100  # to 0-100
    
    def train(self, X_df, y):
        """
        X_df: DataFrame with raw features
        y: actual success scores (from training data)
        """
        composite = X_df.apply(self._composite_score, axis=1).values.reshape(-1, 1)
        X_full = np.hstack([self.scaler.fit_transform(X_df[list(self.WEIGHTS.keys())]), composite])
        
        X_train, X_val, y_train, y_val = train_test_split(X_full, y, test_size=0.2, random_state=42)
        self.calibrator.fit(X_train, y_train)
        
        y_pred = self.calibrator.predict(X_val)
        print(f"\n[SuccessScoreCalculator] MAE: {mean_absolute_error(y_val, y_pred):.2f} pts")
        print(f"  R²: {r2_score(y_val, y_pred):.3f}")
        
        self.is_trained = True
        return self
    
    def predict(self, company_dict):
        """
        Takes a dict of company metrics.
        Returns success score 0-100.
        """
        row = pd.Series(company_dict)
        composite = self._composite_score(row)
        
        feature_values = [company_dict.get(k, 0.5) for k in self.WEIGHTS.keys()]
        scaled = self.scaler.transform([feature_values])
        X = np.hstack([scaled, [[composite]]])
        
        score = float(np.clip(self.calibrator.predict(X)[0], 0, 100))
        return round(score, 1)
    
    def score_breakdown(self, company_dict):
        """Returns per-dimension contribution to score."""
        row = pd.Series(company_dict)
        breakdown = {}
        
        breakdown["revenue_growth"]    = self.WEIGHTS["revenue_cagr"]           * np.clip(row.get("revenue_cagr", 0), 0, 1)           * 100
        breakdown["capital_efficiency"]= self.WEIGHTS["capital_efficiency"]     * np.clip(row.get("capital_efficiency", 0) / 20, 0, 1) * 100
        breakdown["investor_quality"]  = self.WEIGHTS["investor_quality_score"] * (row.get("investor_quality_score", 50) / 100)         * 100
        breakdown["market_sentiment"]  = self.WEIGHTS["sentiment_score"]         * row.get("sentiment_score", 0.5)                       * 100
        breakdown["founder_stability"] = self.WEIGHTS["founder_retention"]       * row.get("founder_retention", 0.8)                     * 100
        breakdown["regulatory_safety"] = self.WEIGHTS["regulatory_risk_score"]  * (1 - row.get("regulatory_risk_score", 30) / 100)      * 100
        
        return {k: round(v, 2) for k, v in breakdown.items()}
    
    def save(self, path="models/success_scorer.pkl"):
        os.makedirs("models", exist_ok=True)
        joblib.dump({"calibrator": self.calibrator, "scaler": self.scaler}, path)
    
    @classmethod
    def load(cls, path="models/success_scorer.pkl"):
        obj = cls()
        saved = joblib.load(path)
        obj.calibrator = saved["calibrator"]
        obj.scaler = saved["scaler"]
        obj.is_trained = True
        return obj


# ─────────────────────────────────────────────
# 5. MODEL 4 — SENTIMENT TREND ANALYZER
# ─────────────────────────────────────────────

class SentimentTrendAnalyzer:
    """
    Analyzes news/social media sentiment trajectory.
    
    Production:  FinBERT (ProsusAI/finbert) via HuggingFace
    Fallback:    VADER (no GPU needed)
    
    Usage:
        analyzer = SentimentTrendAnalyzer()
        result = analyzer.analyze(company_name, news_list)
        → {"current_score": 0.72, "trend": "improving", "trajectory": [...]}
    """
    
    def __init__(self, use_finbert=False):
        self.use_finbert = use_finbert
        self.pipeline = None
        self._setup()
    
    def _setup(self):
        if self.use_finbert:
            try:
                from transformers import pipeline as hf_pipeline
                self.pipeline = hf_pipeline(
                    "text-classification",
                    model="ProsusAI/finbert",
                    return_all_scores=True
                )
                print("[SentimentTrendAnalyzer] FinBERT loaded.")
            except Exception as e:
                print(f"[SentimentTrendAnalyzer] FinBERT unavailable: {e}. Falling back to VADER.")
                self._setup_vader()
        else:
            self._setup_vader()
    
    def _setup_vader(self):
        try:
            from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
            self.vader = SentimentIntensityAnalyzer()
            print("[SentimentTrendAnalyzer] VADER loaded.")
        except ImportError:
            print("[SentimentTrendAnalyzer] Neither FinBERT nor VADER available. Install: pip install vaderSentiment")
            self.vader = None
    
    def score_text(self, text):
        """Returns sentiment score in [-1, 1]."""
        if self.pipeline:  # FinBERT
            results = self.pipeline(text[:512])[0]
            scores = {r["label"].lower(): r["score"] for r in results}
            return scores.get("positive", 0) - scores.get("negative", 0)
        
        elif hasattr(self, "vader") and self.vader:  # VADER
            return self.vader.polarity_scores(text)["compound"]
        
        else:
            # Keyword fallback
            positive_words = {"growth", "profit", "expand", "raise", "launch", "unicorn", "record", "milestone"}
            negative_words = {"loss", "fraud", "ban", "rbi", "restrict", "layoff", "decline", "exit"}
            text_lower = text.lower()
            pos = sum(1 for w in positive_words if w in text_lower)
            neg = sum(1 for w in negative_words if w in text_lower)
            if pos + neg == 0:
                return 0.0
            return (pos - neg) / (pos + neg)
    
    def analyze(self, company_name, news_list):
        """
        news_list: [{"title": str, "date": "YYYY-MM", "sentiment": str}, ...]
        Returns sentiment analysis with trend.
        """
        if not news_list:
            return {"current_score": 0.5, "trend": "stable", "trajectory": []}
        
        # Score each news item
        scored = []
        for item in sorted(news_list, key=lambda x: x.get("date", "")):
            text = item.get("title", "")
            if item.get("sentiment") == "positive":
                score = abs(self.score_text(text)) if text else 0.6
            elif item.get("sentiment") == "negative":
                score = -abs(self.score_text(text)) if text else -0.4
            else:
                score = self.score_text(text) if text else 0.0
            
            # Normalize to [0, 1]
            normalized = (score + 1) / 2
            scored.append({"date": item.get("date"), "score": round(normalized, 3)})
        
        # Trend detection
        if len(scored) >= 2:
            recent = np.mean([s["score"] for s in scored[-3:]])
            older  = np.mean([s["score"] for s in scored[:max(1, len(scored)//2)]])
            delta  = recent - older
            
            if delta > 0.05:
                trend = "improving"
            elif delta < -0.05:
                trend = "declining"
            else:
                trend = "stable"
        else:
            recent = scored[-1]["score"] if scored else 0.5
            trend = "stable"
        
        return {
            "company": company_name,
            "current_score": round(recent, 3),
            "trend": trend,
            "trajectory": scored,
            "num_articles": len(scored),
        }


# ─────────────────────────────────────────────
# 6. PEER BENCHMARKING & COHORT ANALYSIS
# ─────────────────────────────────────────────

class CompetitiveAnalyzer:
    """
    Peer Benchmarking: Compare a company vs category peers.
    Cohort Analysis:   Group companies by founding year / stage.
    """
    
    def benchmark(self, company_id, all_companies_df, top_n=5):
        """
        Returns how the company ranks vs peers on key metrics.
        company_id: str
        all_companies_df: DataFrame with columns matching NUMERIC_FEATURES
        """
        if company_id not in all_companies_df.index:
            return {"error": "Company not found"}
        
        company = all_companies_df.loc[company_id]
        
        metrics = ["revenue_cagr", "capital_efficiency", "sentiment_score",
                   "market_share", "user_growth_mom", "investor_quality_score"]
        
        rankings = {}
        for m in metrics:
            if m not in all_companies_df.columns:
                continue
            sorted_df = all_companies_df[m].sort_values(ascending=False)
            rank = sorted_df.index.get_loc(company_id) + 1
            pct = round((1 - rank / len(sorted_df)) * 100, 1)
            rankings[m] = {
                "value": round(float(company[m]), 4),
                "rank": rank,
                "percentile": pct,
                "category_avg": round(float(all_companies_df[m].mean()), 4),
            }
        
        # Top peers by similarity
        from sklearn.metrics.pairwise import cosine_similarity
        feat_matrix = StandardScaler().fit_transform(all_companies_df[metrics].fillna(0))
        company_vec = feat_matrix[all_companies_df.index.get_loc(company_id)]
        sims = cosine_similarity([company_vec], feat_matrix)[0]
        
        # Exclude self
        sim_scores = [(all_companies_df.index[i], sims[i]) 
                      for i in range(len(sims)) 
                      if all_companies_df.index[i] != company_id]
        top_peers = sorted(sim_scores, key=lambda x: x[1], reverse=True)[:top_n]
        
        return {
            "company_id": company_id,
            "rankings": rankings,
            "top_peers": [{"id": p[0], "similarity": round(p[1], 3)} for p in top_peers],
        }
    
    def cohort_analysis(self, all_companies_df, cohort_by="founding_year"):
        """
        Groups companies into cohorts and computes aggregate metrics.
        cohort_by: 'founding_year' | 'stage' | 'category'
        """
        if cohort_by not in all_companies_df.columns:
            return {"error": f"Column '{cohort_by}' not found"}
        
        metrics = ["revenue_cagr", "capital_efficiency", "success_score",
                   "sentiment_score", "market_share"]
        available = [m for m in metrics if m in all_companies_df.columns]
        
        cohorts = {}
        for cohort_val, group in all_companies_df.groupby(cohort_by):
            cohorts[str(cohort_val)] = {
                "count": len(group),
                "avg_metrics": {m: round(float(group[m].mean()), 4) for m in available},
                "top_company": group["success_score"].idxmax() if "success_score" in group else None,
            }
        
        return {"cohort_by": cohort_by, "cohorts": cohorts}


# ─────────────────────────────────────────────
# 7. INVESTMENT RECOMMENDATION ENGINE
# ─────────────────────────────────────────────

class InvestmentRecommender:
    """
    Personalized investment guide.
    Filters companies by user preferences, risk appetite, conditions.
    """
    
    RISK_PROFILES = {
        "conservative": {
            "min_success_score": 70,
            "max_regulatory_risk": 30,
            "min_funding_probability": 0.6,
            "preferred_stages": ["series_c", "series_d", "pre_ipo"],
        },
        "moderate": {
            "min_success_score": 55,
            "max_regulatory_risk": 50,
            "min_funding_probability": 0.45,
            "preferred_stages": ["series_b", "series_c", "series_d"],
        },
        "aggressive": {
            "min_success_score": 40,
            "max_regulatory_risk": 70,
            "min_funding_probability": 0.30,
            "preferred_stages": ["seed", "series_a", "series_b"],
        },
    }
    
    def recommend(
        self,
        companies,           # list of company dicts with ml/derived fields
        risk_appetite="moderate",  # conservative | moderate | aggressive
        preferred_categories=None, # ["payments", "lending", "wealthtech"]
        investment_horizon="medium",  # short (1-2y) | medium (3-5y) | long (5y+)
        top_n=5,
    ):
        """
        Returns ranked investment recommendations.
        """
        profile = self.RISK_PROFILES.get(risk_appetite, self.RISK_PROFILES["moderate"])
        
        # Horizon adjustment
        horizon_multiplier = {"short": 0.8, "medium": 1.0, "long": 1.2}.get(investment_horizon, 1.0)
        
        candidates = []
        for c in companies:
            # Basic filters
            success_score = c.get("ml", {}).get("successScore", 0)
            reg_risk = c.get("derived", {}).get("regulatoryRiskScore", 100)
            fund_prob = c.get("ml", {}).get("fundingSuccessProbability", 0) or 0
            category = c.get("category", "")
            
            if success_score < profile["min_success_score"]:
                continue
            if reg_risk > profile["max_regulatory_risk"]:
                continue
            if fund_prob < profile["min_funding_probability"] and fund_prob != 0:
                continue
            if preferred_categories and category not in preferred_categories:
                continue
            
            # Composite recommendation score
            rec_score = (
                0.35 * (success_score / 100) +
                0.20 * fund_prob +
                0.15 * (1 - reg_risk / 100) +
                0.15 * c.get("derived", {}).get("investorQualityScore", 50) / 100 +
                0.10 * c.get("metrics", {}).get("sentimentScore", 0.5) +
                0.05 * c.get("derived", {}).get("founderRetention", 0.7)
            ) * horizon_multiplier * 100
            
            candidates.append({
                "id": c.get("id"),
                "name": c.get("name"),
                "category": category,
                "success_score": success_score,
                "funding_probability": round(fund_prob, 2),
                "regulatory_risk": reg_risk,
                "sentiment_trend": c.get("ml", {}).get("sentimentTrend", "stable"),
                "recommendation_score": round(rec_score, 1),
                "highlights": c.get("investmentHighlights", []),
                "risks": c.get("riskFactors", []),
            })
        
        # Sort by recommendation score
        candidates.sort(key=lambda x: x["recommendation_score"], reverse=True)
        
        return {
            "risk_appetite": risk_appetite,
            "investment_horizon": investment_horizon,
            "preferred_categories": preferred_categories,
            "recommendations": candidates[:top_n],
            "total_matches": len(candidates),
        }


# ─────────────────────────────────────────────
# 8. MAIN — TRAIN & SAVE ALL MODELS
# ─────────────────────────────────────────────

def train_all():
    print("=" * 60)
    print("FIIP ML Pipeline — Training All Models")
    print("=" * 60)
    
    # Generate training data
    print("\n[1/5] Generating synthetic training data (n=2000)...")
    df = generate_training_data(2000)
    print(f"  Dataset shape: {df.shape}")
    
    # Prepare features
    print("\n[2/5] Preparing features...")
    X, le_cat, le_stage = prepare_features(df)
    
    # ── Model 1: Funding Success Predictor ──────────────
    print("\n[3/5] Training FundingSuccessPredictor...")
    fsp = FundingSuccessPredictor()
    fsp.train(X, df["funding_success"])
    fsp.save()
    print(f"  Top features: {list(fsp.top_features(5).keys())}")
    
    # ── Model 2: Valuation Forecaster ───────────────────
    print("\n[4/5] Training ValuationForecaster...")
    vf = ValuationForecaster()
    vf.train(X, df["valuation_next"])
    vf.save()
    
    # ── Model 3: Success Score Calculator ───────────────
    print("\n[5/5] Training SuccessScoreCalculator...")
    ssc = SuccessScoreCalculator()
    feature_cols = [c for c in list(ssc.WEIGHTS.keys()) if c in df.columns]
    ssc.train(df[feature_cols], df["success_score"])
    ssc.save()
    
    # ── Model 4: Sentiment Analyzer (no training needed) ─
    print("\n[Bonus] Initializing SentimentTrendAnalyzer...")
    sta = SentimentTrendAnalyzer(use_finbert=False)
    test_result = sta.analyze("TestCo", [
        {"title": "Company raises $100M Series C", "date": "2024-01", "sentiment": "positive"},
        {"title": "Company faces RBI scrutiny", "date": "2024-06", "sentiment": "negative"},
        {"title": "Company hits 10M users milestone", "date": "2024-09", "sentiment": "positive"},
    ])
    print(f"  Test sentiment: {test_result}")
    
    print("\n" + "=" * 60)
    print("All models trained and saved to ./models/")
    print("=" * 60)
    
    return fsp, vf, ssc, sta


def demo_inference():
    """Demo: Run inference on a sample company."""
    print("\n" + "=" * 60)
    print("DEMO: Running inference on sample company (PhonePe)")
    print("=" * 60)
    
    phonepe_metrics = {
        "age_years": 9,
        "total_funding_usd": 3_500_000_000,
        "num_rounds": 6,
        "revenue": 2_900_000_000,
        "users": 500_000_000,
        "gmv": 8_000_000_000_000,
        "capital_efficiency": 2.285,
        "funding_efficiency": 0.828,
        "revenue_cagr": 0.74,
        "user_growth_mom": 0.05,
        "sentiment_score": 0.78,
        "hiring_velocity": 120,
        "investor_quality_score": 92,
        "regulatory_risk_score": 22,
        "founder_retention": 0.67,
        "news_momentum_score": 1.45,
        "competitive_pressure_index": 65,
        "market_share": 0.47,
        "app_rating": 4.4,
        "category": "payments",
        "stage": "pre_ipo",
    }
    
    # Load models
    try:
        fsp = FundingSuccessPredictor.load()
        vf  = ValuationForecaster.load()
        ssc = SuccessScoreCalculator.load()
        
        X_demo, _, _ = prepare_features(pd.DataFrame([phonepe_metrics]))
        
        fund_prob = fsp.predict_proba(X_demo)[0]
        predicted_val = vf.predict(X_demo)[0]
        
        score_input = {k: phonepe_metrics.get(k, 0.5) for k in ssc.WEIGHTS.keys()}
        success_score = ssc.predict(score_input)
        breakdown = ssc.score_breakdown(score_input)
        
        print(f"\n  Funding Success Probability:  {fund_prob:.1%}")
        print(f"  Predicted Next Valuation:     ${predicted_val/1e9:.1f}B")
        print(f"  Success Score (0-100):         {success_score}")
        print(f"\n  Score Breakdown:")
        for k, v in breakdown.items():
            print(f"    {k:<25} {v:.1f} pts")
            
    except FileNotFoundError:
        print("  Models not found. Run train_all() first.")


if __name__ == "__main__":
    models = train_all()
    demo_inference()
