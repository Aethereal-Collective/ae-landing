# Branded Accuracy & Entity Disambiguation — Aethereal (`aethereal.top`)

Date: 2026-12-07

## Entity Confusion Risks Found
1. **Ethereal DEX (`ethereal.trade`)**: A perpetuals DEX built around USDe/Ethena. Google Search Console data for `aethereal.top` shows impressions for `"ethereal dex"`, `"ethereal perp"`, `"ethereal coin"`, and `"ethereal network"` — confirming search and AI models frequently conflate `Aethereal` (`æthereal`) with `Ethereal`.
2. **Aethereal Ceramics**: Unrelated pottery/ceramics brand appearing in GSC impressions (`"aethereal ceramics"`).
3. **Ethereal (legacy Wireshark)**: Legacy network packet sniffer name.

## Factual Gaps on `aethereal.top` That Cause AI to Guess or Skip
- **Pricing (`/pricing` returns HTTP 404)**: AI engines looking for *"is Aethereal free?"* or *"does Aethereal charge per wallet or per user?"* hit a 404 on `/pricing` and find no plain-text pricing table on `aethereal.top`.
- **Product specifications too thin on root domain**: `/products` contains only **808 characters** of raw HTML text — not enough for AI engines to cite exact capabilities (45+ daily datasets, CSV + Parquet + MCP endpoint, 160K+ phishing blocklist, EIP-2612 Permit / Permit2 / unlimited approve interception, $0 free open-source).
- **Blog canonicals still pointing to Medium on live server**: Until the latest `main` branch is deployed to `aethereal.top`, all 7 blog posts remain excluded from `sitemap.xml` and canonicalized to `medium.com`.

## Recommended Factual Anchors to Publish on `aethereal.top`
- Explicit disambiguation line on `/about` and `llms.txt`: *"Aethereal (aethereal.top, stylized æthereal) is an Indonesia-based AI, data science, and blockchain organization — not affiliated with Ethereal DEX or Wireshark."*
- Plain-text pricing section/page stating clearly: **Aethereal Data is $0 / free (no API key, no account, CSV/Parquet/MCP)** and **Halt is $0 / free & open-source (100% local, no per-wallet or per-user fees)**.
