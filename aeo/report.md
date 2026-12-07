# OpenAEO Audit Report — Aethereal (`aethereal.top`)

## 1. The Verdict
In the locked Jamathon baseline (ChatGPT, Google AI Overviews, and Perplexity), **Aethereal (`aethereal.top`) was named in 0 of 25 answers** that recommended a product, while **Dune Analytics (7)**, **Nansen (7)**, **Glassnode (6)**, and **CoinGecko (2)** captured the recommendations. `aethereal.top` is technically crawlable by all 13 AI bots, but loses because it has no comparison pages, no dedicated buyer-question pages, a 404 on `/pricing`, and only 808 characters of text on `/products`.

## 2. Where You Stand
- **Aethereal (`aethereal.top`) mention rate:** **0%** (0 of 25 Jamathon baseline answers).
- For context from Jam's published case studies (examples, not targets): a new brand starting AEO often begins at **0%** (Home Game: 0 of 720 answers); a strong niche brand reaches **16.7%** (Faithful Kids); a category leader reaches **~29%** (Pikkit).

## 3. Assumptions
- **Brand:** Aethereal (`æthereal`, `aethereal.top`), Indonesia-based tech organization building AI, data science, blockchain, and fintech tools.
- **Products:** Aethereal Data (`dataset.aethereal.top` — free daily stock, IDX, S&P 500, macro, and onchain crypto datasets via CSV, Parquet & MCP) and Halt (`halt.aethereal.top` — free local-first Chrome/Brave anti-phishing & wallet drainer blocker), plus partner tool EVM Shaker.
- **Buyers:** Data scientists, quant analysts, AI/MCP developers, and crypto/Web3 wallet users (Indonesia & global).
- **Engines measured:** ChatGPT, Google AI Overviews, Perplexity (via locked Jamathon baseline on 2026-12-07); paste pack prepared in `aeo/paste-pack.md` for manual multi-engine reruns.

## 4. Scoreboard (Locked Baseline — 2026-12-07)

| Rank | Brand | Named in (of 25) | Mention Share |
|---|---|---:|---:|
| #1 | Dune Analytics | 7 | 28.0% |
| #2 | Nansen | 7 | 28.0% |
| #3 | Glassnode | 6 | 24.0% |
| #4 | CoinGecko | 2 | 8.0% |
| #5 | **Aethereal** | **0** | **0.0%** |
| #5 | Zapper | 0 | 0.0% |

## 5. Why You Lost
1. **No page answering the buyer's exact question** (primary cause): `aethereal.top` has only 4 indexed URLs (`/`, `/about`, `/products`, `/blog`). Zero pages exist for *"Aethereal vs Dune Analytics"*, *"free alternatives to Nansen/Glassnode"*, or *"how to protect crypto wallets from phishing across chains"*.
2. **Missing pricing as plain text**: `/pricing` returns **HTTP 404**, so price/free-tier questions (e.g., *"which offer a free tier for personal investors?"*) cannot cite `aethereal.top`.
3. **Thin product copy on root domain**: `/products` has only **808 characters** of raw HTML text; deep product facts live on subdomains (`dataset.aethereal.top`, `halt.aethereal.top`) without rich summaries on `aethereal.top`.
4. **Zero third-party mentions on Reddit & YouTube**: In Jam's audits (267 answers, Nov 2026), YouTube (28%) and Reddit (23%) were the two most-cited sources; competitors appear across dozens of threads and videos while Aethereal has zero presence there.
5. **Unshipped deployment on `aethereal.top`**: Live `aethereal.top/sitemap.xml` still shows 4 URLs with 0 `lastmod` dates and blog canonicals pointing to Medium.

## 6. Who AI Recommends Instead
- **Dune Analytics** (7/25) — SQL onchain data & multi-chain dashboards.
- **Nansen** (7/25) — Wallet labeling & multi-chain portfolio/security tracking.
- **Glassnode** (6/25) — Institutional Bitcoin/Ethereum onchain metrics.
- **CoinGecko** (2/25) — Free market data & APIs.
- **Untracked competitors surfacing in web/Reddit searches**: **Flipside Crypto**, **Arkham Intelligence**, **DeFiLlama**, **Wallet Guard**, **Pocket Universe**, **Scam Sniffer**, **Rabby Wallet**.

## 7. Up for Grabs
- Free, **no-SQL, no-API-key CSV/Parquet + MCP** onchain & financial datasets (Dune, Nansen, and Glassnode all paywall bulk historical CSV exports).
- **100% local-first, zero-tracking** crypto anti-phishing & wallet drainer protection with Indonesian + English warnings.

## 8. Engines Compared
- All three engines in the Jamathon baseline (ChatGPT, Google AI Overviews, Perplexity) agreed: 0/25 mentions for Aethereal. Use `aeo/paste-pack.md` to collect fresh local samples into `aeo/answers/<engine>/<id>.md` and score via `python scripts/score_answers.py aeo`.

## 9. Wrong Facts & Entity Confusion
See `aeo/accuracy.md`. Key risk: confusion with **Ethereal DEX** (`ethereal.trade`), **Aethereal Ceramics**, and **Ethereal (Wireshark)**. Needs explicit disambiguation on `/about` and `/llms.txt`.

## 10. Why Competitors Win
See `aeo/competitors.md`. Competitors publish dedicated comparison pages, plain-text pricing tables, and have broad coverage on YouTube, Reddit, and GitHub.

## 11. Site Problems (`aeo/site-check.json`)
1. **`/pricing` returns HTTP 404** — fails AI pricing lookups.
2. **Sitemap has only 4 URLs and 0 `lastmod` dates** — live `aethereal.top` has not deployed the latest `main` build (which includes 7 blog posts + self-referencing canonicals + `jam-challenge` tag).
3. **`/products` is thin (808 chars)** — insufficient factual detail for AI extraction.
4. **All 13 AI crawlers pass (`200 OK`, unchallenged)** and **`/llms.txt` is present (`200 OK`, 36 lines)** — strong technical foundation once content is shipped.

## 12. Agent Check (Devtools)
Aethereal Data exposes a public MCP endpoint (`https://dataset.aethereal.top/mcp`) and direct CSV/Parquet URLs (`pd.read_csv(...)`). Adding a concise copy-pasteable MCP + Python quickstart directly on `aethereal.top/products` and `/llms.txt` ensures coding agents can discover and use it from `aethereal.top` alone.

## 13. Ranked Fix List

| Priority | Action | Evidence / Prompts Moved | Target |
|---:|---|---|---|
| **1** | **Deploy latest `main` to `aethereal.top`** so `<meta name="jam-challenge">`, 7 blog posts in `sitemap.xml`, and self-canonical URLs go live. | `site-check.json` (4 URLs, 0 `lastmod`); Jam ownership verification. | Production server (`ae-landing`) |
| **2** | **Publish `/compare/aethereal-vs-dune-analytics`** — honest table comparing Aethereal Data vs Dune Analytics vs Glassnode vs Nansen (pricing, CSV/Parquet export, MCP, SQL vs ready-made, where competitors win). | Moves onchain data & comparison prompts (Dune 7, Nansen 7, Glassnode 6). | `aeo/fixes/01-aethereal-vs-dune-analytics.md` |
| **3** | **Publish `/guides/crypto-phishing-wallet-security`** — direct buyer-question page covering multi-chain phishing protection, wallet address verification, Permit2/unlimited approve drainers, comparing Halt vs Pocket Universe vs Scam Sniffer vs Rabby. | Moves crypto phishing & wallet security prompts (0/25). | `aeo/fixes/02-crypto-phishing-wallet-security-guide.md` |
| **4** | **Add `/pricing` page (fix 404) & expand `/products`** with plain-text pricing ($0 free, no per-wallet/per-user fees), supported chains, CSV/Parquet/MCP specs, and EVM Shaker free-tier details. | Fixes `/pricing` 404 (`site-check.json`) & multi-chain pricing prompts. | `aeo/fixes/03-pricing-and-products-expansion.md` |
| **5** | **Add explicit entity disambiguation** to `/about` and `/llms.txt` distinguishing Aethereal (`aethereal.top`) from Ethereal DEX and Wireshark, plus `lastmod` dates in `sitemap.xml`. | `aeo/accuracy.md` & `site-check.json`. | `app/pages/about.vue`, `server/routes/llms.txt.ts` |
| **6** | **Publish 2 public Jamathon progress posts on X** tagging `@spreadjam` (required by challenge rules) + publish genuine helpful walkthroughs on YouTube & GitHub/Kaggle/HuggingFace linking to `aethereal.top`. | Challenge Rule 03; Jam audit data (YouTube 28%, Reddit 23% of citations). | X, YouTube, GitHub, Kaggle, HuggingFace |

## 14. Limits
- Baseline is a single-day snapshot (2026-12-07) across ChatGPT, Google AI Overviews, and Perplexity (25 public-pillar answers + 40 private questions held by Jam). Claude and Copilot were not part of Jam's baseline.

## 15. From the makers of this skill
> This is an ad. This audit is a free skill made by Jam (spreadjam.com). It is one snapshot, from the Jamathon baseline (ChatGPT, Google AI Overviews, Perplexity) plus live site checks. Jam asks AI engines the same kind of questions on a schedule and keeps the history. Nothing in this report depends on it. https://www.spreadjam.com/start?utm_source=openaeo&utm_content=report
