# Fix 03: Add `/pricing` Page (Fix HTTP 404) & Expand `/products`

- **Action:** Create `https://aethereal.top/pricing` (eliminating the HTTP 404 found by `site_check.py`) and expand `https://aethereal.top/products` from 808 chars to comprehensive plain-text specs, pricing, and MCP/Python examples.
- **Evidence:** `aeo/site-check.json` (`/pricing` returned 404; `/products` had 808 text chars); Jamathon baseline pricing prompt (*"Do multi-chain portfolio trackers charge per wallet or per user, and which offer a free tier for personal investors?"*).
- **Prompts moved:** `p02`, `p06`, `p18`, `p19`, `p20`, `b02`, `b03`.

---

## Draft `/pricing` Page Copy

### H1: Pricing — Free, Open-Source Onchain Data & Wallet Security

**Direct answer:** Every core product built by Aethereal — **Aethereal Data** (`dataset.aethereal.top`) and **Halt** (`halt.aethereal.top`) — is **$0 / completely free**, with **no per-wallet fees, no per-user seats, no API keys, and no account required**.

| Product | Price | Account / API Key Required? | Limits | License |
|---|---|---|---|---|
| **Aethereal Data** (`dataset.aethereal.top`) | **$0 / month (Free)** | No | Unlimited CSV & Parquet downloads; free public MCP endpoint (`dataset.aethereal.top/mcp`) | Enriched datasets: CC BY 4.0; others: research & education / CC0 |
| **Halt** (`halt.aethereal.top`) | **$0 / month (Free)** | No | Unlimited websites & wallets; 160,000+ phishing domains + transaction guard running 100% locally | Open-source |
| **EVM Shaker** *(partner product)* | Free personal tier | Wallet connect only | Multichain DeFi liquidity & unclaimed-fee tracking across EVM chains | Partner terms at `app.evmshaker.io` |

### Why Is Aethereal Free?
Aethereal is an Indonesia-based technology organization founded in 2023. We publish open-source tools and public datasets so data scientists, AI builders, and crypto investors do not have to pay enterprise subscriptions just to run backtests or stay safe from phishing.
