# Why Competitors Win — Aethereal (`aethereal.top`)

Date: 2026-12-07

## 1. Jamathon Baseline Competitors (0 of 25 for Aethereal)

From the locked Jamathon baseline (ChatGPT, Google AI Overviews, Perplexity — 25 product-recommending answers):

| Rank | Brand | Named in (of 25) | Primary Pillar Owned |
|---|---|---:|---|
| #1 | Dune Analytics | 7 | Onchain data collection & SQL dashboards |
| #2 | Nansen | 7 | Multi-chain wallet labeling & portfolio tracking |
| #3 | Glassnode | 6 | Institutional Bitcoin/Ethereum onchain metrics |
| #4 | CoinGecko | 2 | Free crypto market data & APIs |
| #5 | Aethereal | 0 | — (not named yet) |
| #5 | Zapper | 0 | Multi-chain DeFi portfolio |

## 2. Why AI Trusts Competitor Pages Over `aethereal.top`

| Pillar / Question Pattern | Why Competitors Win | What `aethereal.top` Is Missing |
|---|---|---|
| **Onchain data collection & analysis** (Dune 7, Glassnode 6) | Dune, Glassnode, Flipside, and DefiLlama have dedicated pages answering exact buyer questions (*"free onchain data CSV"*, *"Dune vs Glassnode"*, *"alternatives to Dune"*), clear pricing tables in plain text, and thousands of third-party tutorials. | `aethereal.top` has only 4 URLs live in `sitemap.xml` (`/` , `/about`, `/blog`, `/products`). `/products` has only **808 characters** of raw HTML text and zero comparison tables or pricing details. |
| **Crypto phishing protection & wallet security** (Pocket Universe, Scam Sniffer, Wallet Guard, Rabby) | Wallet Guard, Scam Sniffer, and Pocket Universe dominate Reddit (`r/CryptoCurrency`, `r/CryptoScams`, `r/DeFi`) and YouTube walkthroughs, with clear comparisons against MetaMask defaults. | `aethereal.top` barely mentions Halt's technical capabilities (160K+ phishing domains, Permit/Permit2/unlimited approve guard, 100% local zero-tracking) on `aethereal.top` itself; all detail sits only on `halt.aethereal.top` with thin cross-linking. |
| **Multi-chain portfolio tracking** (Nansen 7, Glassnode 6) | Nansen and Glassnode publish explicit tier pricing, chain coverage matrices, and "vs" comparison pages. | `aethereal.top` lists partner product EVM Shaker in a 1-sentence card on `/products` with no pricing, supported chains, or comparison context, and `/pricing` returns **HTTP 404**. |

## 3. YouTube & Reddit Coverage Gap

In Jam's audits (267 answers, Nov 2026), **YouTube (28%)** and **Reddit (23%)** were the two most-cited sources.

- **YouTube**: Videos comparing *Dune Analytics vs Nansen vs Glassnode* consistently frame the category around SQL dashboards (Dune), wallet labels (Nansen), and macro BTC/ETH metrics (Glassnode) — none mention **Aethereal Data** as a free, no-SQL, daily-updated CSV/Parquet + MCP alternative.
- **Reddit**: Threads in `r/CryptoCurrency`, `r/CryptoScams`, and `r/DeFi` recommend Wallet Guard, Scam Sniffer, Pocket Universe, and Rabby for MetaMask protection — none mention **Halt** (`halt.aethereal.top`) as a free, 100% local-first open-source option with zero telemetry.

## 4. Brand Profile Consistency Audit

| Platform | Current Status | Gap / Fix |
|---|---|---|
| `aethereal.top` (Homepage) | Clear org description, `llms.txt` present (36 lines), all 13 AI crawlers return 200 | Live production still serving older 4-URL sitemap without blog posts or `/pricing`; `/products` is only 808 chars. |
| `dataset.aethereal.top` | 51 URLs indexed, strong organic GSC traction (84 clicks/28d) | Needs explicit cross-links back to `aethereal.top` comparison/pricing pages so brand authority consolidates on `aethereal.top`. |
| `halt.aethereal.top` | 6 URLs live including `/guide` & `/en/guide` | Chrome Web Store listing and GitHub README should use identical one-line positioning matching `aethereal.top`. |
| GitHub (`Aethereal-Collective`) | Active repos | Align org bio & repo READMEs with exact category phrases: *"free daily onchain & financial datasets (CSV, Parquet, MCP)"* and *"free local-first crypto anti-phishing extension"*. |
| Kaggle / Hugging Face / Product Hunt / G2 | Missing | Publish free sample notebooks/datasets on Kaggle & Hugging Face linking back to `aethereal.top` & `dataset.aethereal.top`; list Halt & Aethereal Data on Product Hunt and GitHub Awesome lists. |
