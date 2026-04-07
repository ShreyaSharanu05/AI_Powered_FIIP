import { useState, useEffect } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

// ─── Import static data ──────────────────────────────────────────────────────
// In production, replace with API calls to your FastAPI backend
import { companies, CATEGORIES, getTrendingCompany, getCategoryStats, formatCurrency, formatNum } from "./data/companies.js";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const THEME = {
  bg: "#050A0E",
  surface: "#0C1520",
  surfaceHover: "#111E2E",
  border: "#1A2D42",
  borderHover: "#2A4A68",
  accent: "#00C6FF",
  accentGlow: "rgba(0,198,255,0.15)",
  accentDim: "#0A7A9E",
  green: "#00E5A0",
  greenDim: "rgba(0,229,160,0.1)",
  red: "#FF4D6D",
  redDim: "rgba(255,77,109,0.1)",
  gold: "#FFB800",
  goldDim: "rgba(255,184,0,0.1)",
  text: "#E8F4FD",
  textMuted: "#6B8A9E",
  textDim: "#3A5A70",
  payments: "#00C6FF",
  lending: "#FF6B6B",
  wealthtech: "#00E5A0",
};

const CAT_COLORS = {
  payments: THEME.payments,
  lending: THEME.lending,
  wealthtech: THEME.wealthtech,
};

const CAT_LABELS = {
  payments: "Payments",
  lending: "Lending",
  wealthtech: "WealthTech",
};

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────

const Badge = ({ label, color, small }) => (
  <span style={{
    display: "inline-block",
    padding: small ? "2px 8px" : "4px 12px",
    borderRadius: 20,
    fontSize: small ? 10 : 11,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: "uppercase",
    background: `${color}18`,
    color: color,
    border: `1px solid ${color}40`,
  }}>{label}</span>
);

const ScoreMeter = ({ value, max = 100, color = THEME.accent, label, size = "md" }) => {
  const pct = Math.min(100, (value / max) * 100);
  const r = size === "lg" ? 38 : size === "sm" ? 22 : 30;
  const stroke = size === "lg" ? 5 : 3.5;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div style={{ textAlign: "center", position: "relative" }}>
      <svg width={r * 2 + stroke * 2 + 4} height={r * 2 + stroke * 2 + 4}>
        <circle cx={r + stroke + 2} cy={r + stroke + 2} r={r}
          fill="none" stroke={THEME.border} strokeWidth={stroke} />
        <circle cx={r + stroke + 2} cy={r + stroke + 2} r={r}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${r + stroke + 2} ${r + stroke + 2})`}
          style={{ filter: `drop-shadow(0 0 4px ${color})`, transition: "stroke-dasharray 0.8s ease" }}
        />
        <text x={r + stroke + 2} y={r + stroke + 4} textAnchor="middle"
          fill={color} fontSize={size === "lg" ? 14 : size === "sm" ? 9 : 11} fontWeight={700}>
          {Math.round(value)}
        </text>
      </svg>
      {label && <div style={{ fontSize: 9, color: THEME.textMuted, marginTop: 2, letterSpacing: 0.5 }}>{label}</div>}
    </div>
  );
};

const TrendBadge = ({ trend }) => {
  const map = {
    improving: { icon: "↑", color: THEME.green, label: "Improving" },
    declining: { icon: "↓", color: THEME.red, label: "Declining" },
    stable: { icon: "→", color: THEME.gold, label: "Stable" },
  };
  const t = map[trend] || map.stable;
  return <Badge label={`${t.icon} ${t.label}`} color={t.color} small />;
};

const StatCard = ({ label, value, sub, color, icon }) => (
  <div style={{
    background: THEME.surface,
    border: `1px solid ${THEME.border}`,
    borderRadius: 12,
    padding: "16px 20px",
    minWidth: 0,
  }}>
    <div style={{ fontSize: 10, color: THEME.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 800, color: color || THEME.text, fontFamily: "'Space Grotesk', monospace" }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: THEME.textMuted, marginTop: 4 }}>{sub}</div>}
  </div>
);

// ─── MARKET TRENDS DATA ──────────────────────────────────────────────────────
const monthlyFunding = [
  { month: "Jan", payments: 420, lending: 280, wealthtech: 190 },
  { month: "Feb", payments: 380, lending: 310, wealthtech: 220 },
  { month: "Mar", payments: 510, lending: 290, wealthtech: 280 },
  { month: "Apr", payments: 460, lending: 340, wealthtech: 310 },
  { month: "May", payments: 530, lending: 380, wealthtech: 350 },
  { month: "Jun", payments: 490, lending: 420, wealthtech: 390 },
  { month: "Jul", payments: 610, lending: 360, wealthtech: 420 },
  { month: "Aug", payments: 580, lending: 400, wealthtech: 460 },
  { month: "Sep", payments: 640, lending: 450, wealthtech: 500 },
  { month: "Oct", payments: 720, lending: 480, wealthtech: 550 },
  { month: "Nov", payments: 680, lending: 510, wealthtech: 590 },
];

const trendScores = [
  { category: "Payments", score: 82, color: THEME.payments },
  { category: "Lending", score: 74, color: THEME.lending },
  { category: "WealthTech", score: 88, color: THEME.wealthtech },
];

const latestNews = [
  { title: "India's UPI crosses 15B monthly transactions", category: "payments", date: "Nov 2024", sentiment: "positive" },
  { title: "SEBI allows fractional ownership of securities", category: "wealthtech", date: "Oct 2024", sentiment: "positive" },
  { title: "RBI raises NBFC provisioning norms for consumer lending", category: "lending", date: "Sep 2024", sentiment: "negative" },
  { title: "Groww surpasses Zerodha to become India's largest MF platform", category: "wealthtech", date: "Oct 2024", sentiment: "positive" },
  { title: "PhonePe hits 47% UPI market share milestone", category: "payments", date: "Nov 2024", sentiment: "positive" },
  { title: "BharatPe eyes $3B IPO valuation in 2025", category: "payments", date: "Nov 2024", sentiment: "positive" },
];

// ─── PAGES ────────────────────────────────────────────────────────────────────

// PAGE: LANDING
function LandingPage({ onNavigate }) {
  const [hoveredCat, setHoveredCat] = useState(null);

  const catStats = {
    payments: getCategoryStats("payments"),
    lending: getCategoryStats("lending"),
    wealthtech: getCategoryStats("wealthtech"),
  };

  return (
    <div>
      {/* Hero */}
      <div style={{
        textAlign: "center",
        padding: "80px 20px 60px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: `radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,198,255,0.08) 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-block",
            padding: "4px 16px", borderRadius: 20,
            background: `${THEME.accent}15`, border: `1px solid ${THEME.accent}40`,
            fontSize: 11, color: THEME.accent, letterSpacing: 2, fontWeight: 700,
            marginBottom: 20, textTransform: "uppercase",
          }}>
            AI-Powered
          </div>
          <h1 style={{
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 900,
            color: THEME.text,
            margin: "0 0 16px",
            lineHeight: 1.1,
            fontFamily: "'Syne', sans-serif",
            letterSpacing: -1,
          }}>
            Fintech Investment<br />
            <span style={{
              background: `linear-gradient(135deg, ${THEME.accent}, ${THEME.green})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Intelligence Platform</span>
          </h1>
          <p style={{
            color: THEME.textMuted,
            fontSize: 18,
            maxWidth: 560,
            margin: "0 auto 40px",
            lineHeight: 1.6,
          }}>
            ML-driven insights on 90 Indian fintech companies. Predict funding success, forecast valuations, and find your next investment.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {Object.keys(CATEGORIES).map(k => {
              const cat = CATEGORIES[k];
              return (
                <button key={cat}
                  onClick={() => onNavigate("category", cat)}
                  style={{
                    padding: "14px 28px",
                    borderRadius: 8,
                    border: `1px solid ${CAT_COLORS[cat]}60`,
                    background: `${CAT_COLORS[cat]}12`,
                    color: CAT_COLORS[cat],
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                    letterSpacing: 0.5,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${CAT_COLORS[cat]}22`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = `${CAT_COLORS[cat]}12`; e.currentTarget.style.transform = "none"; }}
                >
                  Explore {CAT_LABELS[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div style={{ padding: "0 24px 48px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {Object.entries(catStats).map(([cat, stats]) => {
            const color = CAT_COLORS[cat];
            const trending = getTrendingCompany(cat);
            const trend = trendScores.find(t => t.category.toLowerCase() === cat.toLowerCase() || t.category === CAT_LABELS[cat]);
            return (
              <div key={cat}
                onClick={() => onNavigate("category", cat)}
                style={{
                  background: THEME.surface,
                  border: `1px solid ${hoveredCat === cat ? color : THEME.border}`,
                  borderRadius: 16,
                  padding: 24,
                  cursor: "pointer",
                  transition: "all 0.25s",
                  transform: hoveredCat === cat ? "translateY(-4px)" : "none",
                  boxShadow: hoveredCat === cat ? `0 12px 40px ${color}20` : "none",
                }}
                onMouseEnter={() => setHoveredCat(cat)}
                onMouseLeave={() => setHoveredCat(null)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 11, color: THEME.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Category</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: color, fontFamily: "'Syne', sans-serif" }}>{CAT_LABELS[cat]}</div>
                  </div>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: `${color}15`,
                    border: `1px solid ${color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22,
                  }}>
                    {cat === "payments" ? "💳" : cat === "lending" ? "🏦" : "📈"}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 10, color: THEME.textMuted, marginBottom: 2 }}>Avg Success Score</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: THEME.text }}>{stats.avgSuccessScore}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: THEME.textMuted, marginBottom: 2 }}>Avg Sentiment</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: color }}>{(stats.avgSentimentScore * 100).toFixed(0)}%</div>
                  </div>
                </div>
                <div style={{
                  padding: "10px 12px",
                  background: `${color}08`,
                  borderRadius: 8,
                  border: `1px solid ${color}20`,
                  fontSize: 11,
                }}>
                  <span style={{ color: THEME.textMuted }}>🔥 Trending: </span>
                  <span style={{ color: color, fontWeight: 600 }}>{trending.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ padding: "0 24px 48px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
          {/* Monthly Funding Chart */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: THEME.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>2024 Funding Activity</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: THEME.text }}>Monthly Investment Flow ($M)</div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyFunding}>
                <defs>
                  {Object.entries(CAT_COLORS).map(([k, c]) => (
                    <linearGradient key={k} id={`grad_${k}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={c} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={c} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={THEME.border} />
                <XAxis dataKey="month" tick={{ fill: THEME.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: THEME.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="payments" stroke={THEME.payments} fill={`url(#grad_payments)`} strokeWidth={2} />
                <Area type="monotone" dataKey="lending" stroke={THEME.lending} fill={`url(#grad_lending)`} strokeWidth={2} />
                <Area type="monotone" dataKey="wealthtech" stroke={THEME.wealthtech} fill={`url(#grad_wealthtech)`} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", gap: 16, marginTop: 12, justifyContent: "center" }}>
              {Object.entries(CAT_COLORS).map(([k, c]) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: THEME.textMuted }}>
                  <div style={{ width: 10, height: 3, background: c, borderRadius: 2 }} />
                  {CAT_LABELS[k]}
                </div>
              ))}
            </div>
          </div>

          {/* Trend Scores */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: THEME.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Momentum</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: THEME.text }}>Trend Scores</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {trendScores.map(t => (
                <div key={t.category}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: THEME.text, fontWeight: 600 }}>{t.category}</span>
                    <span style={{ fontSize: 13, color: t.color, fontWeight: 700 }}>{t.score}</span>
                  </div>
                  <div style={{ height: 6, background: THEME.border, borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", width: `${t.score}%`,
                      background: `linear-gradient(90deg, ${t.color}80, ${t.color})`,
                      borderRadius: 3,
                      boxShadow: `0 0 8px ${t.color}60`,
                      transition: "width 1s ease",
                    }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <div style={{ fontSize: 11, color: THEME.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Hottest Sector</div>
              <div style={{
                padding: 14, borderRadius: 10,
                background: `${THEME.wealthtech}10`,
                border: `1px solid ${THEME.wealthtech}30`,
              }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: THEME.wealthtech }}>📈 WealthTech</div>
                <div style={{ fontSize: 11, color: THEME.textMuted, marginTop: 4 }}>+38% YoY funding growth</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest News */}
      <div style={{ padding: "0 24px 64px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: THEME.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Live Feed</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: THEME.text }}>Latest Fintech News</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {latestNews.map((n, i) => (
            <div key={i} style={{
              background: THEME.surface,
              border: `1px solid ${THEME.border}`,
              borderRadius: 12,
              padding: "14px 16px",
              display: "flex", flexDirection: "column", gap: 8,
            }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Badge label={CAT_LABELS[n.category]} color={CAT_COLORS[n.category]} small />
                <span style={{ fontSize: 10, color: THEME.textDim, marginLeft: "auto" }}>{n.date}</span>
              </div>
              <div style={{ fontSize: 13, color: n.sentiment === "positive" ? THEME.text : THEME.textMuted, lineHeight: 1.4, fontWeight: n.sentiment === "positive" ? 500 : 400 }}>
                {n.sentiment === "positive" ? "🟢 " : "🔴 "}{n.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// PAGE: CATEGORY
function CategoryPage({ category, onNavigate }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("successScore");
  const color = CAT_COLORS[category];
  const catCompanies = companies[category] || [];
  const trending = getTrendingCompany(category);
  const stats = getCategoryStats(category);

  const filtered = catCompanies
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "successScore") return (b.ml?.successScore || 0) - (a.ml?.successScore || 0);
      if (sort === "funding") return (b.funding?.totalUSD || 0) - (a.funding?.totalUSD || 0);
      if (sort === "revenue") return (b.metrics?.revenue || 0) - (a.metrics?.revenue || 0);
      if (sort === "sentiment") return (b.metrics?.sentimentScore || 0) - (a.metrics?.sentimentScore || 0);
      return 0;
    });

  return (
    <div style={{ padding: "32px 24px", maxWidth: 1100, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: `${color}20`, border: `1px solid ${color}40`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
          }}>
            {category === "payments" ? "💳" : category === "lending" ? "🏦" : "📈"}
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: color, margin: 0, fontFamily: "'Syne', sans-serif" }}>
            {CAT_LABELS[category]}
          </h1>
          <Badge label="30 Companies" color={color} />
        </div>
        <p style={{ color: THEME.textMuted, fontSize: 14, margin: 0 }}>
          Explore all {CAT_LABELS[category]} companies — ML predictions, sentiment scores, and investment insights
        </p>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
        <StatCard label="Avg Success Score" value={stats.avgSuccessScore} color={color} />
        <StatCard label="Avg Sentiment" value={`${(stats.avgSentimentScore * 100).toFixed(0)}%`} color={THEME.green} />
        <StatCard label="Top Growth" value={stats.topGrowth} sub="by revenue CAGR" color={THEME.gold} />
        <StatCard label="Total Users" value={formatNum(stats.totalUsers)} color={THEME.accent} />
      </div>

      {/* Trending Company Spotlight */}
      <div style={{
        background: `linear-gradient(135deg, ${color}12, ${THEME.surface})`,
        border: `1px solid ${color}40`,
        borderRadius: 16,
        padding: 24,
        marginBottom: 28,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -30, right: -30,
          width: 120, height: 120, borderRadius: "50%",
          background: `${color}08`,
          border: `1px solid ${color}20`,
        }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: color, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8, fontWeight: 700 }}>
              🔥 Trending Company
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: THEME.text, margin: "0 0 8px", fontFamily: "'Syne', sans-serif" }}>
              {trending.name}
            </h2>
            <p style={{ color: THEME.textMuted, fontSize: 13, margin: "0 0 12px" }}>{trending.tagline}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Badge label={trending.subcategory} color={color} />
              <Badge label={trending.regulatoryStatus} color={THEME.gold} small />
              <TrendBadge trend={trending.ml?.sentimentTrend} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <ScoreMeter value={trending.ml?.successScore} label="SUCCESS" color={THEME.green} size="lg" />
            <ScoreMeter value={trending.ml?.fundingSuccessProbability * 100} label="FUND PROB" color={color} size="lg" />
            <ScoreMeter value={trending.metrics?.sentimentScore * 100} label="SENTIMENT" color={THEME.gold} size="lg" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 11, color: THEME.textMuted }}>Total Funding</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: color }}>{formatCurrency(trending.funding?.totalUSD)}</div>
            <div style={{ fontSize: 11, color: THEME.textMuted }}>Valuation</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: THEME.text }}>{formatCurrency(trending.valuation)}</div>
            <button onClick={() => onNavigate("company", trending.id)}
              style={{
                marginTop: 8, padding: "10px 20px",
                background: color, color: "#000",
                border: "none", borderRadius: 8,
                fontWeight: 800, fontSize: 13, cursor: "pointer",
              }}>
              Deep Dive →
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Sort */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <input
          placeholder="Search companies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: 200,
            padding: "10px 16px",
            background: THEME.surface, border: `1px solid ${THEME.border}`,
            borderRadius: 8, color: THEME.text, fontSize: 13,
            outline: "none",
          }}
        />
        {[
          { val: "successScore", label: "Success Score" },
          { val: "funding", label: "Funding" },
          { val: "revenue", label: "Revenue" },
          { val: "sentiment", label: "Sentiment" },
        ].map(s => (
          <button key={s.val}
            onClick={() => setSort(s.val)}
            style={{
              padding: "10px 16px",
              borderRadius: 8,
              border: `1px solid ${sort === s.val ? color : THEME.border}`,
              background: sort === s.val ? `${color}15` : THEME.surface,
              color: sort === s.val ? color : THEME.textMuted,
              fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Company List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((c, idx) => (
          <CompanyRow key={c.id} company={c} rank={idx + 1} color={color}
            onClick={() => onNavigate("company", c.id)} />
        ))}
      </div>
    </div>
  );
}

function CompanyRow({ company: c, rank, color, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? THEME.surfaceHover : THEME.surface,
        border: `1px solid ${hov ? THEME.borderHover : THEME.border}`,
        borderRadius: 12,
        padding: "14px 20px",
        cursor: "pointer",
        transition: "all 0.15s",
        display: "flex",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
      }}>
      {/* Rank */}
      <div style={{ width: 28, fontSize: 11, color: THEME.textDim, fontWeight: 700, flexShrink: 0 }}>#{rank}</div>
      {/* Logo */}
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: `${color}20`, border: `1px solid ${color}30`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, fontWeight: 800, color: color,
      }}>{c.logo}</div>
      {/* Name + tag */}
      <div style={{ flex: 1, minWidth: 140 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: THEME.text }}>{c.name}</div>
        <div style={{ fontSize: 11, color: THEME.textMuted, marginTop: 2 }}>{c.subcategory} · {c.headquarters.split(",")[0]}</div>
      </div>
      {/* Funding */}
      <div style={{ minWidth: 80, textAlign: "right" }}>
        <div style={{ fontSize: 10, color: THEME.textMuted, marginBottom: 2 }}>Funding</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: THEME.text }}>{formatCurrency(c.funding?.totalUSD)}</div>
      </div>
      {/* Revenue CAGR */}
      <div style={{ minWidth: 70, textAlign: "right" }}>
        <div style={{ fontSize: 10, color: THEME.textMuted, marginBottom: 2 }}>CAGR</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: THEME.green }}>
          {c.metrics?.revenueCAGR ? `${(c.metrics.revenueCAGR * 100).toFixed(0)}%` : "N/A"}
        </div>
      </div>
      {/* Scores */}
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <ScoreMeter value={c.ml?.successScore || 0} label="Score" color={THEME.green} size="sm" />
        <ScoreMeter value={(c.ml?.fundingSuccessProbability || 0) * 100} label="Fund" color={color} size="sm" />
      </div>
      {/* Trend */}
      <TrendBadge trend={c.ml?.sentimentTrend} />
      {/* Arrow */}
      <div style={{ color: THEME.textDim, fontSize: 16, flexShrink: 0 }}>→</div>
    </div>
  );
}

// PAGE: COMPANY DETAIL
function CompanyPage({ companyId, onNavigate }) {
  const [activeTab, setActiveTab] = useState("overview");

  // Find company across all categories
  let company = null;
  let category = null;
  for (const [cat, list] of Object.entries(companies)) {
    const found = list.find(c => c.id === companyId);
    if (found) { company = found; category = cat; break; }
  }

  if (!company) return (
    <div style={{ padding: 40, textAlign: "center", color: THEME.textMuted }}>
      Company not found. <button onClick={() => onNavigate("home")} style={{ color: THEME.accent, background: "none", border: "none", cursor: "pointer" }}>← Back</button>
    </div>
  );

  const color = CAT_COLORS[category];
  const tabs = ["overview", "financials", "ml insights", "risks"];

  // Radar data for success breakdown
  const radarData = [
    { axis: "Growth", value: Math.round((company.metrics?.revenueCAGR || 0) * 100) },
    { axis: "Capital Eff.", value: Math.round(Math.min(100, (company.derived?.capitalEfficiencyScore || 0) * 5)) },
    { axis: "Investor", value: company.derived?.investorQualityScore || 0 },
    { axis: "Sentiment", value: Math.round((company.metrics?.sentimentScore || 0.5) * 100) },
    { axis: "Founders", value: Math.round((company.derived?.founderRetention || 0.8) * 100) },
    { axis: "Compliance", value: Math.round(100 - (company.derived?.regulatoryRiskScore || 30)) },
  ];

  // Funding timeline
  const fundingTimeline = (company.funding?.rounds || []).map(r => ({
    date: r.date,
    amount: r.amount / 1e6,
    series: r.series,
  }));

  return (
    <div style={{ padding: "32px 24px", maxWidth: 1100, margin: "0 auto" }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 12, color: THEME.textMuted, marginBottom: 20 }}>
        <span onClick={() => onNavigate("home")} style={{ cursor: "pointer", color: THEME.accent }}>Home</span>
        {" / "}
        <span onClick={() => onNavigate("category", category)} style={{ cursor: "pointer", color: color }}>{CAT_LABELS[category]}</span>
        {" / "}
        <span style={{ color: THEME.text }}>{company.name}</span>
      </div>

      {/* Header Card */}
      <div style={{
        background: `linear-gradient(135deg, ${color}10, ${THEME.surface})`,
        border: `1px solid ${color}40`,
        borderRadius: 20,
        padding: "28px 32px",
        marginBottom: 24,
      }}>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
          <div style={{
            width: 72, height: 72, borderRadius: 18,
            background: `${color}20`, border: `1px solid ${color}40`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, fontWeight: 900, color: color, flexShrink: 0,
          }}>{company.logo}</div>

          <div style={{ flex: 1, minWidth: 200 }}>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: THEME.text, margin: "0 0 6px", fontFamily: "'Syne', sans-serif" }}>
              {company.name}
            </h1>
            <p style={{ color: THEME.textMuted, fontSize: 14, margin: "0 0 12px" }}>{company.tagline}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Badge label={CAT_LABELS[category]} color={color} />
              <Badge label={company.subcategory} color={color} small />
              <Badge label={company.businessModel} color={THEME.gold} small />
              <Badge label={`Est. ${company.founded}`} color={THEME.textMuted} small />
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <ScoreMeter value={company.ml?.successScore || 0} label="SUCCESS" color={THEME.green} size="lg" />
            <ScoreMeter value={(company.ml?.fundingSuccessProbability || 0) * 100} label="FUNDING" color={color} size="lg" />
            <ScoreMeter value={(company.metrics?.sentimentScore || 0.5) * 100} label="SENTIMENT" color={THEME.gold} size="lg" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
        <StatCard label="Total Funding" value={formatCurrency(company.funding?.totalUSD)} color={color} />
        <StatCard label="Valuation" value={formatCurrency(company.valuation)} color={THEME.green} />
        <StatCard label="Revenue" value={formatCurrency(company.metrics?.revenue)} color={THEME.text} />
        <StatCard label="Users" value={formatNum(company.metrics?.users)} color={THEME.accent} />
        <StatCard label="GMV" value={formatCurrency(company.metrics?.gmv, "INR")} color={THEME.gold} />
        <StatCard label="Employees" value={company.employees?.toLocaleString()} color={THEME.textMuted} />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: `1px solid ${THEME.border}`, paddingBottom: 0 }}>
        {tabs.map(t => (
          <button key={t}
            onClick={() => setActiveTab(t)}
            style={{
              padding: "10px 20px",
              border: "none",
              borderBottom: activeTab === t ? `2px solid ${color}` : "2px solid transparent",
              background: "none",
              color: activeTab === t ? color : THEME.textMuted,
              fontSize: 13, fontWeight: 600, cursor: "pointer",
              textTransform: "capitalize",
              letterSpacing: 0.3,
              marginBottom: -1,
            }}>
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Success Radar */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: THEME.text, marginBottom: 16 }}>Success Dimension Breakdown</div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={THEME.border} />
                <PolarAngleAxis dataKey="axis" tick={{ fill: THEME.textMuted, fontSize: 10 }} />
                <Radar dataKey="value" stroke={color} fill={color} fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Company Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: THEME.text, marginBottom: 12 }}>Founders</div>
              {(company.founders || []).map((f, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: color }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: THEME.textMuted }}>Age {f.age} · {f.background}</div>
                </div>
              ))}
            </div>
            <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: THEME.text, marginBottom: 10 }}>Key Investors</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {(company.funding?.investors || ["N/A"]).map((inv, i) => (
                  <Badge key={i} label={inv} color={THEME.textMuted} small />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "financials" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Funding Timeline */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: THEME.text, marginBottom: 16 }}>Funding History ($M)</div>
            {fundingTimeline.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={fundingTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke={THEME.border} />
                  <XAxis dataKey="series" tick={{ fill: THEME.textMuted, fontSize: 10 }} />
                  <YAxis tick={{ fill: THEME.textMuted, fontSize: 10 }} />
                  <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8 }} />
                  <Bar dataKey="amount" fill={color} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ color: THEME.textMuted, fontSize: 13 }}>No public funding rounds disclosed</div>
            )}
          </div>

          {/* Derived Metrics */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: THEME.text, marginBottom: 16 }}>Financial Health</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Funding Efficiency", val: company.derived?.fundingEfficiency?.toFixed(2) || "N/A", desc: "Revenue / Total Funding" },
                { label: "Capital Efficiency", val: company.derived?.capitalEfficiencyScore?.toFixed(2) || "N/A", desc: "GMV / Total Funding" },
                { label: "Revenue CAGR (3yr)", val: company.metrics?.revenueCAGR ? `${(company.metrics.revenueCAGR * 100).toFixed(0)}%` : "N/A", desc: "Compound annual revenue growth" },
                { label: "Investor Quality", val: `${company.derived?.investorQualityScore || "N/A"}/100`, desc: "VC tier weighting" },
                { label: "Funding Concentration", val: company.derived?.fundingConcentration ? `${(company.derived.fundingConcentration * 100).toFixed(0)}%` : "N/A", desc: "% from top 3 investors" },
              ].map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${THEME.border}` }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: THEME.text }}>{m.label}</div>
                    <div style={{ fontSize: 10, color: THEME.textMuted }}>{m.desc}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: color }}>{m.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "ml insights" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {[
            { title: "Funding Success Probability", value: `${((company.ml?.fundingSuccessProbability || 0) * 100).toFixed(0)}%`, sub: "Probability of raising next round within 12 months (RandomForestClassifier)", color: color },
            { title: "Predicted Valuation", value: formatCurrency(company.ml?.predictedValuation), sub: "Expected valuation at next funding round (GradientBoostingRegressor)", color: THEME.green },
            { title: "Success Score", value: `${company.ml?.successScore || 0}/100`, sub: "Unicorn/successful exit likelihood score (0-100)", color: THEME.gold },
          ].map((m, i) => (
            <div key={i} style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 11, color: THEME.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>{m.title}</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: m.color, fontFamily: "'Syne', sans-serif", marginBottom: 8 }}>{m.value}</div>
              <div style={{ fontSize: 11, color: THEME.textMuted, lineHeight: 1.5 }}>{m.sub}</div>
              <div style={{ marginTop: 16 }}>
                <TrendBadge trend={company.ml?.sentimentTrend} />
              </div>
            </div>
          ))}

          {/* Investment Highlights */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.green}30`, borderRadius: 16, padding: 24, gridColumn: "span 2" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: THEME.green, marginBottom: 14 }}>✓ Investment Highlights</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {(company.investmentHighlights || []).map((h, i) => (
                <div key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: THEME.text }}>
                  <span style={{ color: THEME.green }}>●</span> {h}
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment trajectory */}
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: THEME.text, marginBottom: 14 }}>Recent News</div>
            {(company.news || []).map((n, i) => (
              <div key={i} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: i < (company.news.length - 1) ? `1px solid ${THEME.border}` : "none" }}>
                <div style={{ fontSize: 11, color: n.sentiment === "positive" ? THEME.green : THEME.red, marginBottom: 4 }}>
                  {n.sentiment === "positive" ? "🟢" : "🔴"} {n.date}
                </div>
                <div style={{ fontSize: 12, color: THEME.text, lineHeight: 1.4 }}>{n.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "risks" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: THEME.surface, border: `1px solid ${THEME.red}30`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: THEME.red, marginBottom: 14 }}>⚠ Risk Factors</div>
            {(company.riskFactors || ["No significant risks identified"]).map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12, fontSize: 13, color: THEME.textMuted }}>
                <span style={{ color: THEME.red, flexShrink: 0 }}>▲</span> {r}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Regulatory Risk Score", val: company.derived?.regulatoryRiskScore, max: 100, color: THEME.red, desc: "Higher = more risk" },
              { label: "Competitive Pressure", val: company.derived?.competitivePressureIndex, max: 100, color: THEME.gold, desc: "Index of competitor intensity" },
              { label: "Funding Concentration", val: (company.derived?.fundingConcentration || 0) * 100, max: 100, color: THEME.accent, desc: "% from top 3 investors" },
            ].map((m, i) => (
              <div key={i} style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: THEME.text }}>{m.label}</div>
                    <div style={{ fontSize: 10, color: THEME.textMuted }}>{m.desc}</div>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: m.color }}>{Math.round(m.val || 0)}</div>
                </div>
                <div style={{ height: 6, background: THEME.border, borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${m.val || 0}%`, background: m.color, borderRadius: 3, opacity: 0.8 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// PAGE: INVESTMENT GUIDE
function InvestmentGuidePage() {
  const [risk, setRisk] = useState("moderate");
  const [horizon, setHorizon] = useState("medium");
  const [selectedCats, setSelectedCats] = useState(["payments", "lending", "wealthtech"]);
  const [results, setResults] = useState(null);

  const toggleCat = (cat) => {
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const runRecommender = () => {
    // Client-side recommender (mirrors Python InvestmentRecommender)
    const RISK_PROFILES = {
      conservative: { minSuccess: 70, maxReg: 30, minFundProb: 0.6 },
      moderate: { minSuccess: 55, maxReg: 50, minFundProb: 0.45 },
      aggressive: { minSuccess: 40, maxReg: 70, minFundProb: 0.30 },
    };
    const profile = RISK_PROFILES[risk];
    const horizonMult = { short: 0.8, medium: 1.0, long: 1.2 }[horizon];

    const allCompanies = Object.entries(companies).flatMap(([cat, list]) =>
      list.map(c => ({ ...c, category: cat }))
    );

    const filtered = allCompanies
      .filter(c => selectedCats.includes(c.category))
      .filter(c => (c.ml?.successScore || 0) >= profile.minSuccess)
      .filter(c => (c.derived?.regulatoryRiskScore || 0) <= profile.maxReg)
      .filter(c => {
        const fp = c.ml?.fundingSuccessProbability;
        return fp === null || fp === undefined || fp >= profile.minFundProb;
      })
      .map(c => {
        const fp = c.ml?.fundingSuccessProbability || 0;
        const score = (
          0.35 * (c.ml?.successScore || 0) / 100 +
          0.20 * fp +
          0.15 * (1 - (c.derived?.regulatoryRiskScore || 30) / 100) +
          0.15 * (c.derived?.investorQualityScore || 50) / 100 +
          0.10 * (c.metrics?.sentimentScore || 0.5) +
          0.05 * (c.derived?.founderRetention || 0.7)
        ) * horizonMult * 100;
        return { ...c, recommendationScore: Math.round(score * 10) / 10 };
      })
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, 8);

    setResults(filtered);
  };

  return (
    <div style={{ padding: "32px 24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 11, color: THEME.accent, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Personalized AI</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: THEME.text, margin: "0 0 8px", fontFamily: "'Syne', sans-serif" }}>Investment Guide</h1>
        <p style={{ color: THEME.textMuted, fontSize: 14 }}>Tell us your preferences. Our AI will rank the best companies for you.</p>
      </div>

      {/* Config Panel */}
      <div style={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 20, padding: 28, marginBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 12, color: THEME.textMuted, marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Risk Appetite</div>
            <div style={{ display: "flex", gap: 8 }}>
              {["conservative", "moderate", "aggressive"].map(r => (
                <button key={r} onClick={() => setRisk(r)} style={{
                  flex: 1, padding: "10px 0", borderRadius: 8,
                  border: `1px solid ${risk === r ? (r === "conservative" ? THEME.green : r === "moderate" ? THEME.accent : THEME.red) : THEME.border}`,
                  background: risk === r ? `${(r === "conservative" ? THEME.green : r === "moderate" ? THEME.accent : THEME.red)}15` : THEME.surface,
                  color: risk === r ? (r === "conservative" ? THEME.green : r === "moderate" ? THEME.accent : THEME.red) : THEME.textMuted,
                  fontSize: 11, fontWeight: 700, cursor: "pointer", textTransform: "capitalize",
                }}>{r}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: THEME.textMuted, marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Investment Horizon</div>
            <div style={{ display: "flex", gap: 8 }}>
              {[["short", "1-2 Years"], ["medium", "3-5 Years"], ["long", "5+ Years"]].map(([val, label]) => (
                <button key={val} onClick={() => setHorizon(val)} style={{
                  flex: 1, padding: "10px 0", borderRadius: 8,
                  border: `1px solid ${horizon === val ? THEME.gold : THEME.border}`,
                  background: horizon === val ? `${THEME.gold}15` : THEME.surface,
                  color: horizon === val ? THEME.gold : THEME.textMuted,
                  fontSize: 11, fontWeight: 700, cursor: "pointer",
                }}>{label}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: THEME.textMuted, marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Preferred Categories</div>
          <div style={{ display: "flex", gap: 10 }}>
            {Object.entries(CAT_LABELS).map(([cat, label]) => (
              <button key={cat} onClick={() => toggleCat(cat)} style={{
                padding: "10px 20px", borderRadius: 8,
                border: `1px solid ${selectedCats.includes(cat) ? CAT_COLORS[cat] : THEME.border}`,
                background: selectedCats.includes(cat) ? `${CAT_COLORS[cat]}15` : THEME.surface,
                color: selectedCats.includes(cat) ? CAT_COLORS[cat] : THEME.textMuted,
                fontSize: 13, fontWeight: 600, cursor: "pointer",
              }}>
                {cat === "payments" ? "💳" : cat === "lending" ? "🏦" : "📈"} {label}
              </button>
            ))}
          </div>
        </div>

        <button onClick={runRecommender} style={{
          width: "100%", padding: "14px 0",
          background: `linear-gradient(135deg, ${THEME.accent}, ${THEME.green})`,
          border: "none", borderRadius: 10,
          color: "#000", fontSize: 14, fontWeight: 800,
          cursor: "pointer", letterSpacing: 0.5,
        }}>
          ⚡ Generate AI Recommendations
        </button>
      </div>

      {/* Results */}
      {results && (
        <div>
          <div style={{ fontSize: 14, color: THEME.textMuted, marginBottom: 16 }}>
            Found <strong style={{ color: THEME.accent }}>{results.length}</strong> companies matching your profile
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {results.map((c, i) => (
              <div key={c.id} style={{
                background: THEME.surface,
                border: `1px solid ${i === 0 ? THEME.accent : THEME.border}`,
                borderRadius: 14, padding: "16px 20px",
                display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
                boxShadow: i === 0 ? `0 0 20px ${THEME.accent}15` : "none",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: i === 0 ? `${THEME.gold}20` : THEME.surface,
                  border: `1px solid ${i === 0 ? THEME.gold : THEME.border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 800, color: i === 0 ? THEME.gold : THEME.textMuted,
                  flexShrink: 0,
                }}>#{i + 1}</div>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: `${CAT_COLORS[c.category]}20`, border: `1px solid ${CAT_COLORS[c.category]}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, fontWeight: 800, color: CAT_COLORS[c.category],
                }}>{c.logo}</div>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: THEME.text, marginBottom: 4 }}>{c.name}</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <Badge label={CAT_LABELS[c.category]} color={CAT_COLORS[c.category]} small />
                    <TrendBadge trend={c.ml?.sentimentTrend} />
                  </div>
                </div>
                <div style={{ textAlign: "right", minWidth: 80 }}>
                  <div style={{ fontSize: 10, color: THEME.textMuted }}>AI Score</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: THEME.accent }}>{c.recommendationScore}</div>
                </div>
                <div style={{ textAlign: "right", minWidth: 80 }}>
                  <div style={{ fontSize: 10, color: THEME.textMuted }}>Success</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: THEME.green }}>{c.ml?.successScore}</div>
                </div>
                <div style={{ maxWidth: 200 }}>
                  <div style={{ fontSize: 11, color: THEME.green }}>✓ {(c.investmentHighlights || ["Growing platform"])[0]}</div>
                  <div style={{ fontSize: 11, color: THEME.red, marginTop: 4 }}>▲ {(c.riskFactors || ["Competition"])[0]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState({ view: "home", params: null });

  const onNavigate = (view, params = null) => {
    setPage({ view, params });
    window.scrollTo(0, 0);
  };

  const navItems = [
    { label: "Home", view: "home" },
    { label: "Payments", view: "category", params: "payments" },
    { label: "Lending", view: "category", params: "lending" },
    { label: "WealthTech", view: "category", params: "wealthtech" },
    { label: "Investment Guide", view: "guide" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: THEME.bg,
      color: THEME.text,
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } 
        ::-webkit-scrollbar-track { background: ${THEME.bg}; }
        ::-webkit-scrollbar-thumb { background: ${THEME.border}; border-radius: 3px; }
        input::placeholder { color: ${THEME.textDim}; }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: `${THEME.bg}E0`,
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${THEME.border}`,
        padding: "0 24px",
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          display: "flex", alignItems: "center",
          height: 56, gap: 8,
        }}>
          {/* Logo */}
          <div onClick={() => onNavigate("home")} style={{ cursor: "pointer", marginRight: 24, flexShrink: 0 }}>
            <span style={{
              fontSize: 20, fontWeight: 900,
              fontFamily: "'Syne', sans-serif",
              background: `linear-gradient(135deg, ${THEME.accent}, ${THEME.green})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: -0.5,
            }}>FIIP</span>
            <span style={{ fontSize: 10, color: THEME.textDim, marginLeft: 6, letterSpacing: 1.5, verticalAlign: "middle" }}>AI</span>
          </div>

          {navItems.map(item => {
            const active = page.view === item.view && (!item.params || page.params === item.params);
            const color = item.params ? CAT_COLORS[item.params] : THEME.accent;
            return (
              <button key={`${item.view}-${item.params}`}
                onClick={() => onNavigate(item.view, item.params)}
                style={{
                  padding: "6px 14px", borderRadius: 6,
                  border: "none",
                  background: active ? `${color}15` : "none",
                  color: active ? color : THEME.textMuted,
                  fontSize: 13, fontWeight: 600, cursor: "pointer",
                  letterSpacing: 0.2,
                  transition: "all 0.15s",
                }}>
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* MAIN */}
      <main>
        {page.view === "home" && <LandingPage onNavigate={onNavigate} />}
        {page.view === "category" && <CategoryPage category={page.params} onNavigate={onNavigate} />}
        {page.view === "company" && <CompanyPage companyId={page.params} onNavigate={onNavigate} />}
        {page.view === "guide" && <InvestmentGuidePage />}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: `1px solid ${THEME.border}`,
        padding: "20px 24px",
        textAlign: "center",
        fontSize: 11,
        color: THEME.textDim,
      }}>
        FIIP — AI-Powered Fintech Intelligence Platform · Built for the Indian Fintech Ecosystem · Not financial advice
      </footer>
    </div>
  );
}
