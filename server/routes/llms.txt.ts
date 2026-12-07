// llms.txt: a plain-text map of the site for AI assistants and answer engines. Blog posts come from Nuxt Content.
import { FOCUS_AREAS, PROJECTS } from "~/data/site";

const SITE = "https://aethereal.top";

export default defineEventHandler(async (event) => {
	const reports = await queryCollection(event, "blog").order("date", "DESC").all();
	setResponseHeader(event, "content-type", "text/plain; charset=utf-8");
	return [
		"# Aethereal",
		"",
		"> Aethereal (æthereal, aethereal.top) is an Indonesia-based technology organization founded in 2023. It builds free open-source tools across AI, data science, blockchain, and fintech (not affiliated with Ethereal DEX or Wireshark).",
		"",
		"Pricing: $0 / free for Aethereal Data (unlimited CSV, Parquet, and MCP at https://dataset.aethereal.top/mcp with no API key or account) and Halt (free open-source local-first Chrome/Brave anti-phishing extension with zero tracking).",
		"Contact: aethereal.hq@gmail.com. X: https://x.com/aethereal_co. GitHub: https://github.com/Aethereal-Collective. Discord: https://discord.gg/aethereal.",
		"",
		"## Products",
		"",
		...PROJECTS.map((p) => `- [${p.name}](${p.url}): ${p.description} (${p.tag}${"partner" in p ? ", built by a partner team" : ""})`),
		"",
		"## What we work on",
		"",
		...FOCUS_AREAS.map((f) => `- ${f.name}: ${f.description}`),
		"",
		"## Blog",
		"",
		`Index: ${SITE}/blog`,
		"",
		...reports.map((r) => `- [${r.title}](${SITE + r.path}) (${String(r.date).slice(0, 10)}): ${r.summary}`),
		"",
		"## Pages",
		"",
		`- [About](${SITE}/about)`,
		`- [Products](${SITE}/products)`,
		`- [Pricing ($0 Free)](${SITE}/pricing)`,
		`- [Aethereal vs Dune Analytics, Glassnode & Nansen](${SITE}/compare/aethereal-vs-dune-analytics)`,
		`- [Aethereal vs Nansen](${SITE}/compare/aethereal-vs-nansen)`,
		`- [Halt vs Pocket Universe, Scam Sniffer & Rabby](${SITE}/compare/halt-vs-pocket-universe)`,
		`- [Crypto Phishing & Wallet Security Guide](${SITE}/guides/crypto-phishing-wallet-security)`,
		`- [Blog](${SITE}/blog)`,
		"",
	].join("\n");
});
