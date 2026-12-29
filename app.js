/* ============================================================================
   MITHUN MONDAL — Interactive Data Analyst Portfolio Logic
   Verified resume metrics + live CODEWITHM83 GitHub repositories
   ============================================================================ */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // REAL PROJECTS (Resume + Verified GitHub: CODEWITHM83)
  // --------------------------------------------------------------------------
  const PROJECTS = [
    {
      id: "eic",
      title: "EIC Motor Insurance Financial Analysis",
      subtitle: "5-year underwriting & solvency risk audit (2014–2018)",
      year: "Oct 2024",
      category: "POWER BI · FINANCE",
      filters: ["powerbi", "finance"],
      chip: "130K+ Policies",
      repo: "https://github.com/CODEWITHM83/EIC-Insurance-Analysis",
      desc: "End-to-end 5-year financial analysis across 130K+ motor insurance policies quantifying loss-driving segments and pricing gaps ahead of EIC’s 2019 closure.",
      tools: ["Power BI", "Excel", "Google Sheets", "Heatmaps", "Treemaps"],
      metrics: [
        { val: "39.3%", lbl: "Premium-to-Claim Ratio" },
        { val: "2.5×", lbl: "Claims vs. Premium Gap" },
        { val: "-35%", lbl: "Underwriting Decision Time" },
      ],
      findings: [
        "Quantified $1B in premiums against $2.7B in claims (2014–2018), exposing the 39.3% ratio behind EIC’s collapse.",
        "Pinpointed high-risk cohorts where average claims ($20K) outpaced average premiums ($8K) by 2.5×.",
        "Used heatmaps, scatter plots, and treemaps to cut underwriting decision time by an estimated 35%.",
      ],
      chart: "eic",
    },
    {
      id: "pizza",
      title: "Pizza Sales Performance Analysis",
      subtitle: "Customer ordering behavior, peak demand & revenue drivers",
      year: "Mar 2025",
      category: "POWER BI · SQL",
      filters: ["powerbi", "sql"],
      chip: "Fri +15% Peak",
      repo: "https://github.com/CODEWITHM83/pizza-sales-analysis-powerbi-Sql",
      desc: "Interactive Power BI & SQL sales dashboard tracking revenue trends, average order value, busy windows, and top-performing sizes/categories.",
      tools: ["SQL", "DAX", "Power BI", "Data Modeling"],
      metrics: [
        { val: "+15%", lbl: "Friday Above-Avg Orders" },
        { val: "70%", lbl: "Afternoon/Evening Peak" },
        { val: "-12%", lbl: "Year-End Decline Found" },
      ],
      findings: [
        "Built SQL queries and DAX KPIs (Total Revenue, AOV, Total Orders, Total Pizzas Sold).",
        "Identified Fridays as 15% above average in order volume and Large pizzas as the #1 revenue driver.",
        "Uncovered a 12% year-end dip and 70% peak demand in afternoon/evening windows to guide promos & inventory.",
      ],
      chart: "pizza",
    },
    {
      id: "hr",
      title: "HR Analytics Dashboard",
      subtitle: "Workforce attendance, WFH vs. Office & sick leave patterns",
      year: "Aug 2024",
      category: "POWER BI · HR",
      filters: ["powerbi", "finance"],
      chip: "-100% Ad-Hoc",
      repo: "https://github.com/CODEWITHM83/HR-Analysis-PowerBI",
      desc: "Self-service workforce intelligence dashboard empowering managers to track weekday attendance, WFH trends, and departmental sick leave.",
      tools: ["Power BI", "Excel", "Google Sheets", "DAX"],
      metrics: [
        { val: "-20%", lbl: "Reactive HR Decisions" },
        { val: "4+", lbl: "Dynamic Filters" },
        { val: "-100%", lbl: "Ad-Hoc Requests Cut" },
      ],
      findings: [
        "Tracked WFH vs. Office attendance across all 5 weekdays and visualized sick leave % by department.",
        "Delivered 4+ dynamic slicers (Employee ID, Department, Job Role, Location) for instant self-service.",
        "Eliminated 100% of recurring ad-hoc workforce requests for covered manager use cases.",
      ],
      chart: "hr",
    },
    {
      id: "meta",
      title: "Meta Ads + Shopify Performance",
      subtitle: "Unified paid-acquisition to store conversion dashboard",
      year: "Dec 2026",
      category: "LIVE WEB BI",
      filters: ["webbi"],
      chip: "ROAS & Funnel",
      repo: "https://github.com/CODEWITHM83/ecommerce-ads-dashboard1",
      desc: "Interactive one-page web dashboard uniting 14 days of Meta Ads spend with Shopify orders, sessions, conversion rate, and period-over-period comparisons.",
      tools: ["Python", "HTML/CSS/JS", "CSV ETL", "Funnel Analytics"],
      metrics: [
        { val: "14-Day", lbl: "Aligned Daily Window" },
        { val: "WoW", lbl: "7-Day Delta Tracking" },
        { val: "3-Stage", lbl: "Traffic → Cart → Sale" },
      ],
      findings: [
        "Tracks spend, CTR, CPC, CPM, landing page views, checkouts, ROAS, AOV, and sales/ad-spend ratio.",
        "Aligns daily Meta Ads & Shopify data (handling zero-delivery days cleanly) for accurate WoW deltas.",
        "Highlights top-performing products alongside channel efficiency (synthetic demo data included).",
      ],
      chart: "meta",
    },
    {
      id: "crm",
      title: "CRM Email → Live Lead Dashboard",
      subtitle: "Automated pipeline from scheduled Excel email to web BI",
      year: "Dec 2026",
      category: "LIVE WEB BI · ETL",
      filters: ["webbi", "sql"],
      chip: "Automated ETL",
      repo: "https://github.com/CODEWITHM83/-Lead-Status-Dashboard-CRM-email-to-live-dashboard-",
      desc: "Zero-manual-touch reporting pipeline turning daily CRM email Excel attachments into a live lead-quality and follow-up status dashboard.",
      tools: ["Apps Script", "Google Sheets", "Drive API v3", "Python", "HTML BI"],
      metrics: [
        { val: "Daily", lbl: "Auto Trigger Import" },
        { val: "7 Cols", lbl: "Cleaned Schema" },
        { val: "1×", lbl: "Deduplicated Emails" },
      ],
      findings: [
        "Parses CRM report emails automatically, strips title rows, and extracts exact report dates.",
        "Pushes cleaned lead records into Google Sheets daily via Apps Script & Drive API v3 (no duplicates).",
        "Feeds an interactive HTML dashboard tracking campaign, ad group, status, and follow-up remarks.",
      ],
      chart: "crm",
    },
    {
      id: "sql",
      title: "SQL Server Portfolio (T-SQL)",
      subtitle: "Structured query engineering & analytics pattern library",
      year: "Dec 2026",
      category: "SQL & ETL",
      filters: ["sql"],
      chip: "15+ Modules",
      repo: "https://github.com/CODEWITHM83/sql-portfolio",
      desc: "Organized T-SQL repository progressing from schema constraints and joins to recursive CTEs, window functions, funnel analysis, PIVOT, and stored procedures.",
      tools: ["SQL Server", "T-SQL", "SSMS", "CTEs", "Window Functions"],
      metrics: [
        { val: "6", lbl: "Skill Topic Folders" },
        { val: "15+", lbl: "Annotated SQL Scripts" },
        { val: "Adv.", lbl: "LAG/LEAD & Gaps-Islands" },
      ],
      findings: [
        "Covers DDL, PK/FK/CHECK constraints, inner/outer joins, set ops, and correlated subqueries.",
        "Implements ROW_NUMBER, RANK, DENSE_RANK, NTILE, rolling windows, and recursive CTE patterns.",
        "Includes funnel conversion queries, dynamic CASE/PIVOT transforms, and stored procedure basics.",
      ],
      chart: "sql",
    },
    {
      id: "stock",
      title: "Stock Market Analysis Dashboard",
      subtitle: "Price movements, volatility & trading volume across tech stocks",
      year: "Jun 2026",
      category: "POWER BI · FINANCE",
      filters: ["powerbi", "finance", "sql"],
      chip: "NFLX · AAPL",
      repo: "https://github.com/CODEWITHM83/stock-market-analysis-powerbi",
      desc: "Financial analytics dashboard comparing maximum/average closing prices, volatility %, and monthly trading volume distribution for major equities.",
      tools: ["Power BI", "SQL", "DAX", "Financial Analytics"],
      metrics: [
        { val: "NFLX", lbl: "Highest Close & Volatility" },
        { val: "AAPL", lbl: "Top Trading Volume" },
        { val: "2 Slicers", lbl: "Ticker & Year" },
      ],
      findings: [
        "Built interactive KPI cards for Max Close, Avg Close, Total Trading Volume, and Volatility %.",
        "Identified Netflix (NFLX) with peak closing price & volatility and Apple (AAPL) leading volume.",
        "Visualized monthly volume swings and average close trends with clean ticker/year slicing.",
      ],
      chart: "stock",
    },
    {
      id: "superstore",
      title: "Superstore Sales & Profit Analysis",
      subtitle: "Regional revenue, margin %, customer segments & shipping",
      year: "May 2026",
      category: "POWER BI",
      filters: ["powerbi"],
      chip: "YoY Growth %",
      repo: "https://github.com/CODEWITHM83/superstore-sales-analysis-powerbi",
      desc: "Executive retail BI dashboard analyzing multi-region Superstore performance, product profitability, quarterly sales trends, and shipping mode share.",
      tools: ["Power BI", "DAX", "Retail KPIs", "Data Visualization"],
      metrics: [
        { val: "5 KPIs", lbl: "Sales · Profit · Margin" },
        { val: "6+", lbl: "Interactive Filters" },
        { val: "Q1–Q4", lbl: "Quarterly Trend Views" },
      ],
      findings: [
        "Tracks Total Sales, Profit, Transactions, YoY Sales Growth %, and Gross Margin %.",
        "Provides product/customer search alongside Region, Segment, Date Range, and Ship Mode slicers.",
        "Pinpoints top revenue categories, profitable regions, and dominant fulfillment methods.",
      ],
      chart: "superstore",
    },
  ];

  // --------------------------------------------------------------------------
  // CRISP SVG MINI-VISUALS FOR EACH PROJECT CARD & MODAL
  // --------------------------------------------------------------------------
  function getProjectSVG(type) {
    if (type === "eic") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">PREMIUMS ($B) VS CLAIMS ($B) · 2014–2018</text>
        <g stroke="rgba(148,163,184,.12)" stroke-width="1">
          <line x1="12" y1="45" x2="348" y2="45"/><line x1="12" y1="82" x2="348" y2="82"/><line x1="12" y1="120" x2="348" y2="120"/>
        </g>
        <rect x="44" y="84" width="68" height="36" rx="6" fill="url(#gCyan)" />
        <text x="78" y="76" text-anchor="middle" fill="#67e8f9" font-family="JetBrains Mono" font-size="11" font-weight="600">$1.0B</text>
        <text x="78" y="136" text-anchor="middle" fill="rgba(203,213,225,.75)" font-family="Inter" font-size="10">Premiums</text>

        <rect x="146" y="34" width="68" height="86" rx="6" fill="url(#gRose)" />
        <text x="180" y="28" text-anchor="middle" fill="#fda4af" font-family="JetBrains Mono" font-size="11" font-weight="600">$2.7B</text>
        <text x="180" y="136" text-anchor="middle" fill="rgba(203,213,225,.75)" font-family="Inter" font-size="10">Claims</text>

        <rect x="248" y="54" width="84" height="66" rx="10" fill="rgba(15,23,42,.85)" stroke="rgba(251,113,133,.45)"/>
        <text x="290" y="82" text-anchor="middle" fill="#fda4af" font-family="Space Grotesk" font-size="19" font-weight="700">39.3%</text>
        <text x="290" y="100" text-anchor="middle" fill="rgba(203,213,225,.75)" font-family="JetBrains Mono" font-size="8.5">COVERAGE RATIO</text>
        <text x="290" y="112" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono" font-size="8.5">2.5× RISK GAP</text>
        <defs>
          <linearGradient id="gCyan" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#0284c7" stop-opacity=".4"/></linearGradient>
          <linearGradient id="gRose" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#e11d48" stop-opacity=".4"/></linearGradient>
        </defs>
      </svg>`;
    }
    if (type === "pizza") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">WEEKDAY ORDER DEMAND &amp; SIZE REVENUE SHARE</text>
        <path d="M22 104 C58 96, 82 88, 114 90 C146 92, 168 48, 200 42 C222 38, 232 76, 246 86" stroke="#22d3ee" stroke-width="2.5" fill="none"/>
        <path d="M22 104 C58 96, 82 88, 114 90 C146 92, 168 48, 200 42 C222 38, 232 76, 246 86 L246 118 L22 118 Z" fill="url(#pFill)"/>
        <circle cx="200" cy="42" r="5" fill="#10b981" stroke="#fff" stroke-width="1.5"/>
        <text x="200" y="32" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono" font-size="9.5" font-weight="600">FRI +15%</text>
        <text x="28" y="134" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">MON</text>
        <text x="108" y="134" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">WED</text>
        <text x="190" y="134" fill="#6ee7b7" font-family="JetBrains Mono" font-size="9">FRI</text>
        <text x="234" y="134" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">SUN</text>
        <circle cx="300" cy="76" r="30" stroke="rgba(148,163,184,.18)" stroke-width="9"/>
        <circle cx="300" cy="76" r="30" stroke="#6366f1" stroke-width="9" stroke-dasharray="102 188" stroke-linecap="round" transform="rotate(-90 300 76)"/>
        <text x="300" y="74" text-anchor="middle" fill="#fff" font-family="Space Grotesk" font-size="11" font-weight="700">70%</text>
        <text x="300" y="86" text-anchor="middle" fill="rgba(203,213,225,.7)" font-family="JetBrains Mono" font-size="7.5">PM PEAK</text>
        <text x="300" y="128" text-anchor="middle" fill="#a5b4fc" font-family="JetBrains Mono" font-size="8.5">#1 LARGE</text>
        <defs><linearGradient id="pFill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#22d3ee" stop-opacity=".35"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></linearGradient></defs>
      </svg>`;
    }
    if (type === "hr") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">WEEKDAY ATTENDANCE · OFFICE VS WFH</text>
        ${["MON","TUE","WED","THU","FRI"].map((d, i) => {
          const x = 34 + i * 48;
          const off = [52, 60, 62, 54, 38][i];
          const wfh = [32, 24, 22, 30, 46][i];
          return `<rect x="${x}" y="${118-off}" width="16" height="${off}" rx="4" fill="#6366f1"/>
                  <rect x="${x+19}" y="${118-wfh}" width="16" height="${wfh}" rx="4" fill="#22d3ee"/>
                  <text x="${x+17}" y="135" text-anchor="middle" fill="rgba(148,163,184,.75)" font-family="JetBrains Mono" font-size="8.5">${d}</text>`;
        }).join("")}
        <rect x="276" y="44" width="72" height="72" rx="10" fill="rgba(16,185,129,.1)" stroke="rgba(16,185,129,.4)"/>
        <text x="312" y="75" text-anchor="middle" fill="#34d399" font-family="Space Grotesk" font-size="18" font-weight="700">-100%</text>
        <text x="312" y="92" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono" font-size="8">AD-HOC</text>
        <text x="312" y="103" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono" font-size="8">CUT</text>
      </svg>`;
    }
    if (type === "meta") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">META ADS → SHOPIFY CONVERSION FUNNEL</text>
        ${[
          { y: 40, w: 300, lbl: "Clicks / LPV", c: "#22d3ee" },
          { y: 70, w: 210, lbl: "Add to Cart", c: "#6366f1" },
          { y: 100, w: 122, lbl: "Shopify Orders · ROAS", c: "#10b981" },
        ].map(r => `<rect x="24" y="${r.y}" width="${r.w}" height="20" rx="6" fill="${r.c}" fill-opacity=".28" stroke="${r.c}"/>
                    <text x="34" y="${r.y+13.5}" fill="#fff" font-family="JetBrains Mono" font-size="9.5">${r.lbl}</text>`).join("")}
        <circle cx="318" cy="110" r="14" fill="rgba(16,185,129,.16)" stroke="#10b981"/>
        <text x="318" y="113" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono" font-size="8">WoW</text>
      </svg>`;
    }
    if (type === "crm") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">AUTOMATED DAILY CRM EMAIL → LIVE WEB BI PIPELINE</text>
        ${[
          { x: 14, t: "CRM Email", s: ".xlsx report", c: "#f59e0b" },
          { x: 102, t: "Apps Script", s: "clean + date", c: "#a855f7" },
          { x: 190, t: "Google Sheet", s: "deduped store", c: "#10b981" },
          { x: 278, t: "Live BI", s: "web dashboard", c: "#22d3ee" },
        ].map((n, i) => `
          <rect x="${n.x}" y="52" width="70" height="58" rx="10" fill="rgba(15,23,42,.9)" stroke="${n.c}" stroke-opacity=".65"/>
          <text x="${n.x+35}" y="78" text-anchor="middle" fill="#fff" font-family="Inter" font-size="9.5" font-weight="600">${n.t}</text>
          <text x="${n.x+35}" y="94" text-anchor="middle" fill="rgba(203,213,225,.7)" font-family="JetBrains Mono" font-size="7.5">${n.s}</text>
          ${i < 3 ? `<path d="M${n.x+72} 81 L${n.x+86} 81" stroke="#67e8f9" stroke-width="1.8" stroke-linecap="round"/><path d="M${n.x+82} 77 L${n.x+87} 81 L${n.x+82} 85" stroke="#67e8f9" stroke-width="1.5" fill="none"/>` : ""}
        `).join("")}
        <text x="180" y="132" text-anchor="middle" fill="rgba(16,185,129,.85)" font-family="JetBrains Mono" font-size="8.5">● ZERO MANUAL COPY-PASTE · DAILY TRIGGER</text>
      </svg>`;
    }
    if (type === "sql") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <rect x="14" y="18" width="332" height="114" rx="10" fill="rgba(2,6,23,.85)" stroke="rgba(99,102,241,.4)"/>
        <text x="28" y="42" fill="#818cf8" font-family="JetBrains Mono" font-size="10">WITH</text>
        <text x="60" y="42" fill="#e2e8f0" font-family="JetBrains Mono" font-size="10">ranked_sales AS (</text>
        <text x="38" y="62" fill="#22d3ee" font-family="JetBrains Mono" font-size="10">SELECT</text>
        <text x="84" y="62" fill="#cbd5e1" font-family="JetBrains Mono" font-size="10">region, revenue,</text>
        <text x="48" y="82" fill="#a78bfa" font-family="JetBrains Mono" font-size="10">LAG(revenue)</text>
        <text x="132" y="82" fill="#cbd5e1" font-family="JetBrains Mono" font-size="10">OVER (ORDER BY month) AS prev_m,</text>
        <text x="48" y="102" fill="#34d399" font-family="JetBrains Mono" font-size="10">DENSE_RANK()</text>
        <text x="132" y="102" fill="#cbd5e1" font-family="JetBrains Mono" font-size="10">OVER (ORDER BY revenue DESC) rnk</text>
        <text x="28" y="120" fill="#e2e8f0" font-family="JetBrains Mono" font-size="10">) SELECT * FROM ranked_sales;</text>
      </svg>`;
    }
    if (type === "stock") {
      return `<svg viewBox="0 0 360 150" fill="none">
        <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">EQUITY TREND &amp; VOLATILITY SNAPSHOT</text>
        <path d="M18 106 L62 92 L106 98 L150 66 L194 74 L238 44 L282 56 L336 32" stroke="#22d3ee" stroke-width="2.4" fill="none"/>
        <path d="M18 112 L62 108 L106 90 L150 96 L194 84 L238 88 L282 70 L336 64" stroke="#a855f7" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
        ${[40,68,96,124,152,180,208,236,264,292,320].map((x,i) => {
          const h = 10 + ((i*17)%22);
          return `<rect x="${x-5}" y="${132-h}" width="10" height="${h}" rx="2" fill="rgba(16,185,129,.28)"/>`;
        }).join("")}
        <text x="336" y="24" text-anchor="end" fill="#67e8f9" font-family="JetBrains Mono" font-size="9">NFLX ↑</text>
        <text x="336" y="57" text-anchor="end" fill="#d8b4fe" font-family="JetBrains Mono" font-size="9">AAPL VOL</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 360 150" fill="none">
      <text x="12" y="20" fill="rgba(148,163,184,.7)" font-family="JetBrains Mono" font-size="9">SUPERSTORE REGIONAL REVENUE &amp; MARGIN</text>
      ${[
        { l: "West", w: 230, c: "#22d3ee" },
        { l: "East", w: 196, c: "#6366f1" },
        { l: "Central", w: 152, c: "#a855f7" },
        { l: "South", w: 120, c: "#10b981" },
      ].map((r, i) => `
        <text x="16" y="${54 + i*24}" fill="rgba(226,232,240,.85)" font-family="JetBrains Mono" font-size="9.5">${r.l}</text>
        <rect x="78" y="${42 + i*24}" width="${r.w}" height="15" rx="5" fill="${r.c}" fill-opacity=".72"/>
      `).join("")}
    </svg>`;
  }

  // --------------------------------------------------------------------------
  // FEATURE DETECTION & 3D TILT HELPER (declared before initial render)
  // --------------------------------------------------------------------------
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function bindTilt3D(el) {
    if (!isFinePointer || !el) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * 9;
      const rotX = (0.5 - py) * 7;
      el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  }

  // --------------------------------------------------------------------------
  // RENDER PROJECT CARDS + FILTERING
  // --------------------------------------------------------------------------
  const grid = document.getElementById("projects-grid");
  let activeFilter = "all";

  function renderProjects(filter = "all") {
    activeFilter = filter;
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filters.includes(filter));
    grid.innerHTML = items
      .map(
        (p) => `
      <article class="project-card spotlight tilt-3d" data-pid="${p.id}" data-cursor="VIEW" tabindex="0" role="button" aria-label="Open ${p.title} case study">
        <div class="p-visual">
          ${getProjectSVG(p.chart)}
          <div class="p-glare"></div>
          <span class="p-badge">${p.category}</span>
          <span class="p-metric-chip">${p.chip}</span>
        </div>
        <div class="p-content">
          <div class="p-head">
            <h3>${p.title}</h3>
            <span class="p-year">${p.year}</span>
          </div>
          <p class="p-desc">${p.desc}</p>
          <div class="p-tags">${p.tools.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="p-footer">
            <a href="${p.repo}" target="_blank" rel="noopener" class="stop-prop" data-cursor="GITHUB">GitHub Repo ↗</a>
            <span class="p-detail-cta">Case study →</span>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      bindSpotlight(card);
      bindTilt3D(card);
      card.addEventListener("click", (e) => {
        if (e.target.closest(".stop-prop")) return;
        openModal(card.dataset.pid);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card.dataset.pid);
        }
      });
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects("all");

  // --------------------------------------------------------------------------
  // HERO INTERACTIVE TELEMETRY PANEL & CANVAS CHART
  // --------------------------------------------------------------------------
  const HERO_SETS = {
    impact: {
      title: "Marko & Brando — Measured Efficiency Gains (%)",
      source: "Source: Verified Resume · Jul 2025 – Present",
      kpis: [
        { val: "-25%", lbl: "Manual Reporting Time", cls: "cyan" },
        { val: "+30%", lbl: "SQL / ETL Data Accuracy", cls: "emerald" },
        { val: "+40%", lbl: "Data Quality Consistency", cls: "indigo" },
        { val: "-35%", lbl: "Ad-Hoc Report Requests", cls: "amber" },
      ],
      labels: ["Reporting\nSaved", "Data\nAccuracy", "Quality\nConsist.", "Ad-Hoc\nCut"],
      values: [25, 30, 40, 35],
      colors: ["#22d3ee", "#10b981", "#6366f1", "#f59e0b"],
      suffix: "%",
    },
    eic: {
      title: "EIC Insurance — Premiums vs. Claims ($ Billions)",
      source: "Source: EIC-Insurance-Analysis · 130K+ Policies",
      kpis: [
        { val: "$1.0B", lbl: "Total Premiums (5 yrs)", cls: "cyan" },
        { val: "$2.7B", lbl: "Total Claims (5 yrs)", cls: "amber" },
        { val: "39.3%", lbl: "Premium-to-Claim Ratio", cls: "indigo" },
        { val: "-35%", lbl: "Underwriting Time Cut", cls: "emerald" },
      ],
      labels: ["Premiums\n($B)", "Claims\n($B)", "Avg Prem\n($K)", "Avg Claim\n($K)"],
      values: [1.0, 2.7, 8, 20],
      colors: ["#22d3ee", "#fb7185", "#6366f1", "#f59e0b"],
      suffix: "",
    },
    pizza: {
      title: "Pizza Sales — Demand Insights (% Highlights)",
      source: "Source: pizza-sales-analysis-powerbi-Sql",
      kpis: [
        { val: "+15%", lbl: "Friday Above-Avg Orders", cls: "emerald" },
        { val: "70%", lbl: "PM Peak Order Share", cls: "cyan" },
        { val: "-12%", lbl: "Year-End Sales Decline", cls: "amber" },
        { val: "#1", lbl: "Large Pizza Rev Driver", cls: "indigo" },
      ],
      labels: ["Fri Lift\n(+%)", "PM Peak\nShare", "Year-End\nDrop", "Target\nFocus"],
      values: [15, 70, 12, 85],
      colors: ["#10b981", "#22d3ee", "#fb7185", "#6366f1"],
      suffix: "%",
    },
  };

  const heroKpisEl = document.getElementById("hero-kpis");
  const heroChartTitle = document.getElementById("hero-chart-title");
  const heroSourceLabel = document.getElementById("hero-source-label");
  const heroCanvas = document.getElementById("hero-chart-canvas");
  const heroCtx = heroCanvas ? heroCanvas.getContext("2d") : null;
  let currentHeroSet = "impact";
  let chartAnimId = null;

  function renderHeroTab(key) {
    currentHeroSet = key;
    const data = HERO_SETS[key];
    heroChartTitle.textContent = data.title;
    heroSourceLabel.textContent = data.source;
    heroKpisEl.innerHTML = data.kpis
      .map(
        (k) => `<div class="tkpi"><div class="tkpi-val ${k.cls}">${k.val}</div><div class="tkpi-lbl">${k.lbl}</div></div>`
      )
      .join("");
    drawHeroCanvas(data);
  }

  function drawHeroCanvas(data) {
    if (!heroCanvas || !heroCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = heroCanvas.getBoundingClientRect();
    const w = Math.max(rect.width, 280);
    const h = 168;
    heroCanvas.width = w * dpr;
    heroCanvas.height = h * dpr;
    heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const maxVal = Math.max(...data.values) * 1.18;
    const padL = 16, padR = 16, padT = 22, padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const step = plotW / data.values.length;
    const barW = Math.min(54, step * 0.56);

    if (chartAnimId) cancelAnimationFrame(chartAnimId);
    const start = performance.now();

    function frame(now) {
      const p = Math.min((now - start) / 620, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      heroCtx.clearRect(0, 0, w, h);

      // Grid lines
      heroCtx.strokeStyle = "rgba(148,163,184,0.12)";
      heroCtx.lineWidth = 1;
      for (let i = 0; i <= 3; i++) {
        const y = padT + (plotH / 3) * i;
        heroCtx.beginPath();
        heroCtx.moveTo(padL, y);
        heroCtx.lineTo(w - padR, y);
        heroCtx.stroke();
      }

      data.values.forEach((v, i) => {
        const bh = (v / maxVal) * plotH * ease;
        const x = padL + step * i + (step - barW) / 2;
        const y = padT + plotH - bh;

        const g = heroCtx.createLinearGradient(0, y, 0, padT + plotH);
        g.addColorStop(0, data.colors[i]);
        g.addColorStop(1, "rgba(15,23,42,0.25)");
        heroCtx.fillStyle = g;
        roundRect(heroCtx, x, y, barW, Math.max(bh, 4), 7);
        heroCtx.fill();

        // Top value
        heroCtx.fillStyle = "#f1f5ff";
        heroCtx.font = "600 11px 'JetBrains Mono', monospace";
        heroCtx.textAlign = "center";
        heroCtx.fillText(`${v}${data.suffix}`, x + barW / 2, y - 6);

        // Axis label
        heroCtx.fillStyle = "rgba(148,163,184,0.8)";
        heroCtx.font = "10px Inter, sans-serif";
        const parts = data.labels[i].split("\n");
        parts.forEach((ln, li) => {
          heroCtx.fillText(ln, x + barW / 2, padT + plotH + 15 + li * 12);
        });
      });

      if (p < 1) chartAnimId = requestAnimationFrame(frame);
    }
    chartAnimId = requestAnimationFrame(frame);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  document.querySelectorAll("[data-hero-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hero-tab]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderHeroTab(btn.dataset.heroTab);
    });
  });

  renderHeroTab("impact");
  window.addEventListener("resize", () => drawHeroCanvas(HERO_SETS[currentHeroSet]));

  // --------------------------------------------------------------------------
  // INTERACTIVE INSIGHTS LAB
  // --------------------------------------------------------------------------
  const LAB_DATA = {
    eic: {
      badge: "2014–2018 FINANCIAL AUDIT",
      title: "Premiums vs. Claims Breakdown",
      bigStat: "39.3%",
      caption: "Premium-to-claim ratio ($1B premiums vs. $2.7B claims)",
      repo: "https://github.com/CODEWITHM83/EIC-Insurance-Analysis",
      bars: [
        { label: "Total Claims (2014–2018)", val: "$2.7B", pct: 100, color: "linear-gradient(90deg, #f43f5e, #fb7185)", note: "Exceeded collected premiums by $1.7B over 5 years." },
        { label: "Total Premiums (2014–2018)", val: "$1.0B", pct: 37, color: "linear-gradient(90deg, #06b6d4, #22d3ee)", note: "Only covered 39.3% of total claims paid." },
        { label: "High-Risk Avg Claim", val: "$20K", pct: 80, color: "linear-gradient(90deg, #f59e0b, #fbbf24)", note: "2.5× higher than avg segment premium ($8K)." },
        { label: "High-Risk Avg Premium", val: "$8K", pct: 32, color: "linear-gradient(90deg, #6366f1, #818cf8)", note: "Severe underpricing highlighted via heatmaps." },
      ],
      bullets: [
        "Analyzed 130K+ motor insurance policies across 5 years in Power BI & Excel.",
        "Visualized loss hotspots using heatmaps, scatter plots, and treemaps.",
        "Reduced underwriting decision time by an estimated 35%.",
      ],
    },
    pizza: {
      badge: "SQL + DAX + POWER BI",
      title: "Demand & Revenue Highlights",
      bigStat: "70%",
      caption: "Orders peaking during afternoon & evening hours",
      repo: "https://github.com/CODEWITHM83/pizza-sales-analysis-powerbi-Sql",
      bars: [
        { label: "Afternoon / Evening Order Share", val: "70%", pct: 70, color: "linear-gradient(90deg, #06b6d4, #6366f1)", note: "Peak staffing & inventory readiness window." },
        { label: "Friday Lift Above Average", val: "+15%", pct: 45, color: "linear-gradient(90deg, #10b981, #34d399)", note: "Strongest weekday order surge detected via SQL." },
        { label: "Year-End Sales Decline", val: "-12%", pct: 32, color: "linear-gradient(90deg, #f43f5e, #fb7185)", note: "Seasonal dip flagged for targeted promos." },
        { label: "Top Size: Large Pizza", val: "#1 Rev", pct: 92, color: "linear-gradient(90deg, #6366f1, #a855f7)", note: "Dominant driver across total revenue & orders." },
      ],
      bullets: [
        "Built reusable SQL queries and DAX measures (Revenue, AOV, Orders, Pizzas Sold).",
        "Added monthly & daily filters for rapid promotional comparison.",
        "Translated raw POS records into inventory & staffing recommendations.",
      ],
    },
    hr: {
      badge: "POWER BI · EXCEL · SHEETS",
      title: "Workforce BI Efficiency Impact",
      bigStat: "-100%",
      caption: "Ad-hoc analytics requests eliminated for covered manager views",
      repo: "https://github.com/CODEWITHM83/HR-Analysis-PowerBI",
      bars: [
        { label: "Ad-Hoc Requests Eliminated", val: "100%", pct: 100, color: "linear-gradient(90deg, #10b981, #22d3ee)", note: "Managers self-serve via 4+ dynamic slicers." },
        { label: "Weekday Attendance Coverage", val: "5 Days", pct: 80, color: "linear-gradient(90deg, #6366f1, #818cf8)", note: "Full WFH vs. Office split Monday through Friday." },
        { label: "Reactive HR Decisions Reduced", val: "-20%", pct: 48, color: "linear-gradient(90deg, #a855f7, #c084fc)", note: "Earlier visibility into departmental sick leave %." },
        { label: "Dynamic Filter Dimensions", val: "4+", pct: 56, color: "linear-gradient(90deg, #f59e0b, #fbbf24)", note: "Employee ID, Department, Job Role & Location." },
      ],
      bullets: [
        "Combined Excel & Google Sheets sources into a clean Power BI model.",
        "Surfaced sick leave spikes by department before staffing bottlenecks.",
        "Empowered non-technical leaders with instant zero-code filtering.",
      ],
    },
  };

  function renderLab(key) {
    const d = LAB_DATA[key];
    document.getElementById("lab-badge").textContent = d.badge;
    document.getElementById("lab-chart-title").textContent = d.title;
    document.getElementById("lab-big-stat").textContent = d.bigStat;
    document.getElementById("lab-big-caption").textContent = d.caption;
    document.getElementById("lab-repo-link").href = d.repo;
    document.getElementById("lab-readout").textContent = "Hover any bar to inspect";
    document.getElementById("lab-bullets").innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join("");

    const barsWrap = document.getElementById("lab-bars");
    barsWrap.innerHTML = d.bars
      .map(
        (b) => `
      <div class="bar-row" data-note="${b.note}">
        <div class="bar-row-top"><span>${b.label}</span><span>${b.val}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:0%; background:${b.color}" data-pct="${b.pct}"></div></div>
      </div>`
      )
      .join("");

    requestAnimationFrame(() => {
      barsWrap.querySelectorAll(".bar-fill").forEach((fill) => {
        fill.style.width = `${fill.dataset.pct}%`;
      });
    });

    const readout = document.getElementById("lab-readout");
    barsWrap.querySelectorAll(".bar-row").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        readout.textContent = row.dataset.note;
      });
      row.addEventListener("mouseleave", () => {
        readout.textContent = "Hover any bar to inspect";
      });
    });
  }

  document.querySelectorAll(".lab-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lab-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderLab(btn.dataset.lab);
    });
  });

  renderLab("eic");

  // --------------------------------------------------------------------------
  // PROJECT CASE STUDY MODAL
  // --------------------------------------------------------------------------
  const pModal = document.getElementById("project-modal");
  let activePid = null;

  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    activePid = id;
    document.getElementById("pm-svg-wrap").innerHTML = getProjectSVG(p.chart);
    document.getElementById("pm-cat").textContent = p.category;
    document.getElementById("pm-title").textContent = p.title;
    document.getElementById("pm-sub").textContent = p.subtitle;
    document.getElementById("pm-year").textContent = p.year;
    document.getElementById("pm-desc").textContent = p.desc;
    document.getElementById("pm-github").href = p.repo;
    document.getElementById("pm-metrics").innerHTML = p.metrics
      .map((m) => `<div class="pm-metric"><strong>${m.val}</strong><span>${m.lbl}</span></div>`)
      .join("");
    document.getElementById("pm-findings").innerHTML = p.findings.map((f) => `<li>${f}</li>`).join("");
    document.getElementById("pm-tools").innerHTML = p.tools.map((t) => `<span>${t}</span>`).join("");

    pModal.classList.add("open");
    pModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closePModal() {
    pModal.classList.remove("open");
    pModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.getElementById("pm-close").addEventListener("click", closePModal);
  pModal.addEventListener("click", (e) => { if (e.target === pModal) closePModal(); });
  document.getElementById("pm-next").addEventListener("click", () => {
    const idx = PROJECTS.findIndex((x) => x.id === activePid);
    openModal(PROJECTS[(idx + 1) % PROJECTS.length].id);
  });

  // --------------------------------------------------------------------------
  // CONTACT MODAL
  // --------------------------------------------------------------------------
  const cModal = document.getElementById("contact-modal");
  const cForm = document.getElementById("contact-form");
  const cOk = document.getElementById("cm-success");
  const cErr = document.getElementById("cf-err");

  function openCModal() {
    cModal.classList.add("open");
    cModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }
  function closeCModal() {
    cModal.classList.remove("open");
    cModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.getElementById("open-contact-header").addEventListener("click", openCModal);
  document.getElementById("open-contact-bottom").addEventListener("click", openCModal);
  document.getElementById("cm-close").addEventListener("click", closeCModal);
  cModal.addEventListener("click", (e) => { if (e.target === cModal) closeCModal(); });

  cForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const msg = document.getElementById("cf-msg").value.trim();
    if (!name || !email.includes("@") || !msg) {
      cErr.textContent = "Please enter your name, a valid email, and a message.";
      return;
    }
    cErr.textContent = "";
    document.getElementById("cm-ok-name").textContent = name;
    const subj = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Mithun,\n\n${msg}\n\n— ${name} (${email})`);
    document.getElementById("cm-mailto").href = `mailto:mithunju850@gmail.com?subject=${subj}&body=${body}`;
    cForm.hidden = true;
    cOk.hidden = false;
  });

  document.getElementById("cm-reset").addEventListener("click", () => {
    cForm.reset();
    cForm.hidden = false;
    cOk.hidden = true;
    closeCModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closePModal(); closeCModal(); }
  });

  // --------------------------------------------------------------------------
  // CONTRIBUTION-STYLE VISUAL ACTIVITY GRID
  // --------------------------------------------------------------------------
  const contribGrid = document.getElementById("contrib-grid");
  if (contribGrid) {
    const levels = ["", "l1", "l2", "l3", "l4"];
    let html = "";
    for (let i = 0; i < 80; i++) {
      const seed = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const lvl = seed < 0.2 ? "" : seed < 0.45 ? "l1" : seed < 0.72 ? "l2" : seed < 0.9 ? "l3" : "l4";
      html += `<span class="c-cell ${lvl}"></span>`;
    }
    contribGrid.innerHTML = html;
  }

  // --------------------------------------------------------------------------
  // SPOTLIGHT, SCROLL PROGRESS, REVEALS, COUNTERS, COPY & CLOCK
  // --------------------------------------------------------------------------
  function bindSpotlight(el) {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }
  document.querySelectorAll(".spotlight").forEach(bindSpotlight);

  const header = document.getElementById("header");
  const progressBar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 24);
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    progressBar.style.width = `${(y / max) * 100}%`;
  }, { passive: true });

  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => revObs.observe(el));

  const cntObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      const start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / 1000, 1);
        el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      cntObs.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".counter").forEach((el) => cntObs.observe(el));

  // Toast & Copy
  const toast = document.getElementById("toast");
  let tTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(tTimer);
    tTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      showToast(`Copied: ${val}`);
    });
  });

  // Mobile Menu
  const mToggle = document.getElementById("menu-toggle");
  const mMenu = document.getElementById("mobile-menu");
  mToggle.addEventListener("click", () => {
    const open = !mMenu.classList.contains("open");
    mToggle.classList.toggle("open", open);
    mToggle.setAttribute("aria-expanded", String(open));
    mMenu.classList.toggle("open", open);
    mMenu.setAttribute("aria-hidden", String(!open));
  });
  mMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mToggle.classList.remove("open");
    mMenu.classList.remove("open");
  }));

  // Live Kolkata IST Clock
  const clockEl = document.getElementById("footer-clock");
  function updateClock() {
    try {
      const s = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `KOLKATA · IST ${s}`;
    } catch {
      clockEl.textContent = `IST ${new Date().toTimeString().slice(0, 8)}`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // --------------------------------------------------------------------------
  // 3D SPATIAL ENGINE, PRELOADER, MARQUEE, MAGNETIC CURSOR, TILT & SFX
  // --------------------------------------------------------------------------
  const Sound = {
    enabled: false,
    ctx: null,
    ensure() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    },
    blip(freq = 520, dur = 0.085, gainAmt = 0.025) {
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainAmt, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },
  };

  // Preloader counter 00 -> 100
  const preloader = document.getElementById("preloader");
  const preFill = document.getElementById("preloader-bar-fill");
  const preCount = document.getElementById("preloader-count");
  const preStart = performance.now();
  (function preTick(now) {
    const p = Math.min((now - preStart) / 720, 1);
    const val = Math.round((1 - Math.pow(1 - p, 3)) * 100);
    if (preFill) preFill.style.width = `${val}%`;
    if (preCount) preCount.textContent = String(val).padStart(2, "0");
    if (p < 1) {
      requestAnimationFrame(preTick);
    } else {
      setTimeout(() => {
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
        if (preloader) preloader.classList.add("is-done");
      }, 90);
    }
  })(preStart);

  // Initialize Real-Time WebGL 3D Spatial Scene
  const glCanvas = document.getElementById("webgl-canvas");
  const scene = window.SpatialScene && glCanvas ? new window.SpatialScene(glCanvas) : null;
  const hudFps = document.getElementById("hud-fps");
  if (scene && hudFps) {
    scene.onFps((fps) => { hudFps.textContent = `${fps} FPS`; });
  }

  const presetBtns = Array.from(document.querySelectorAll("[data-preset]"));
  function syncPresetUI(idx) {
    presetBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.preset) === idx));
  }
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.preset);
      if (scene) scene.setPreset(idx);
      syncPresetUI(idx);
      Sound.blip(420 + idx * 95, 0.1, 0.028);
    });
  });

  // Audio SFX toggle
  const audioToggle = document.getElementById("audio-toggle");
  const audioLabel = document.getElementById("audio-label");
  if (audioToggle && audioLabel) {
    audioToggle.addEventListener("click", () => {
      Sound.enabled = !Sound.enabled;
      audioToggle.setAttribute("aria-pressed", String(Sound.enabled));
      audioLabel.textContent = Sound.enabled ? "SFX On" : "SFX Off";
      if (Sound.enabled) {
        Sound.blip(580, 0.14, 0.03);
        showToast("Spatial Micro-SFX Enabled");
      }
    });
  }
  document.addEventListener("pointerenter", (e) => {
    if (!Sound.enabled) return;
    if (e.target && e.target.closest && e.target.closest("button, .project-card")) {
      Sound.blip(340 + Math.random() * 140, 0.045, 0.011);
    }
  }, true);

  // Scroll velocity loop -> morphs 3D sculpture + drives kinetic marquee
  const marqueeTrack = document.getElementById("marquee-track");
  let lastY = window.scrollY;
  let smoothVel = 0;
  let marqueeX = 0;
  (function motionLoop() {
    const y = window.scrollY;
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const prog = Math.min(Math.max(y / max, 0), 1);
    smoothVel += ((y - lastY) - smoothVel) * 0.12;
    lastY = y;

    if (scene) {
      scene.setScroll(prog, smoothVel);
      if (scene.state.manualPreset === null) syncPresetUI(scene.state.activePreset);
    }
    if (marqueeTrack) {
      const speed = 0.55 + Math.min(Math.abs(smoothVel) * 0.16, 4.4);
      marqueeX -= speed;
      const half = marqueeTrack.scrollWidth / 2;
      if (half > 0 && Math.abs(marqueeX) >= half) marqueeX += half;
      const skew = Math.max(-8, Math.min(8, smoothVel * 0.16));
      marqueeTrack.style.transform = `translate3d(${marqueeX}px, 0, 0) skewX(${-skew}deg)`;
    }
    requestAnimationFrame(motionLoop);
  })();

  // 3D Perspective Tilt on static hero/feature elements
  document.querySelectorAll(".tilt-3d").forEach((el) => {
    if (!el.classList.contains("project-card")) bindTilt3D(el);
  });

  // Custom Magnetic Cursor
  const cDot = document.getElementById("cursor-dot");
  const cRing = document.getElementById("cursor-ring");
  const cLabel = document.getElementById("cursor-label");
  if (isFinePointer && cDot && cRing && cLabel) {
    let mx = -100, my = -100, rx = -100, ry = -100, started = false;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (!started) {
        started = true;
        document.body.classList.add("custom-cursor-active");
      }
      cDot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }, { passive: true });
    window.addEventListener("pointerleave", () => document.body.classList.remove("custom-cursor-active"));
    window.addEventListener("pointerenter", () => { if (started) document.body.classList.add("custom-cursor-active"); });
    (function curLoop() {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      cRing.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(curLoop);
    })();
    const hSel = "a, button, [role='button'], [data-cursor]";
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest(hSel);
      if (!t) return;
      const txt = t.getAttribute("data-cursor");
      if (txt) {
        cLabel.textContent = txt;
        cRing.classList.add("is-label");
        cRing.classList.remove("is-hover");
      } else {
        cRing.classList.add("is-hover");
        cRing.classList.remove("is-label");
      }
    });
    document.addEventListener("pointerout", (e) => {
      const t = e.target.closest(hSel);
      if (!t) return;
      if (!e.relatedTarget || !t.contains(e.relatedTarget)) cRing.classList.remove("is-hover", "is-label");
    });
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.22}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }
})();
