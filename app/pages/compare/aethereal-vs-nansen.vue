<template>
	<div class="bg-white text-neutral-950">
		<LandingNav />
		<main id="main-content" class="mx-auto w-full max-w-4xl px-4 pb-24 pt-32 md:pt-40">
			<nav class="text-sm text-neutral-400" aria-label="Breadcrumb">
				<NuxtLink to="/" class="hover:text-neutral-950">Home</NuxtLink>
				<span class="mx-2" aria-hidden="true">/</span>
				<NuxtLink to="/products" class="hover:text-neutral-950">Products</NuxtLink>
				<span class="mx-2" aria-hidden="true">/</span>
				<span aria-current="page">Aethereal vs Nansen</span>
			</nav>

			<header class="mt-6 flex flex-col gap-4">
				<p class="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">Updated December 2026</p>
				<h1 class="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-5xl">Aethereal vs Nansen: Free Onchain Data, Security &amp; Multi-Chain Tools</h1>
				<p class="text-lg leading-relaxed text-neutral-600">
					Pick <strong>Aethereal</strong> (<a href="https://aethereal.top/products" class="underline">Aethereal Data</a> + <a href="https://halt.aethereal.top/en" target="_blank" rel="noopener noreferrer" class="underline">Halt</a> + partner tool <a href="https://app.evmshaker.io/app" target="_blank" rel="noopener noreferrer" class="underline">EVM Shaker</a>) if you want $0 free daily onchain/financial CSV &amp; Parquet datasets, a free MCP server for Claude/Cursor, and 100% local wallet phishing protection without paid subscriptions. Pick <strong>Nansen</strong> if you need real-time "Smart Money" wallet labeling across 500M+ addresses and institutional token-flow alerts.
				</p>
			</header>

			<section class="mt-12">
				<h2 class="text-2xl font-extrabold tracking-tight">Side-by-Side Comparison</h2>
				<div class="mt-4 overflow-x-auto rounded-2xl border border-neutral-200">
					<table class="w-full text-left text-sm">
						<thead class="bg-neutral-50 text-neutral-600">
							<tr>
								<th scope="col" class="px-4 py-3 font-semibold">Criteria</th>
								<th scope="col" class="px-4 py-3 font-semibold">Aethereal Ecosystem</th>
								<th scope="col" class="px-4 py-3 font-semibold">Nansen</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-neutral-200">
							<tr>
								<td class="px-4 py-3 font-semibold">Pricing</td>
								<td class="px-4 py-3"><strong>$0 (Free &amp; Open-Source)</strong>, no per-wallet or per-user fees</td>
								<td class="px-4 py-3 text-neutral-600">Freemium with limited queries; full wallet labels &amp; smart-money plans are paid</td>
							</tr>
							<tr>
								<td class="px-4 py-3 font-semibold">Onchain &amp; Market Data Export</td>
								<td class="px-4 py-3"><strong>Unlimited CSV &amp; Parquet</strong> (45+ daily tables: crypto, DeFi, Bitcoin, L2s, S&amp;P 500, IDX, macro)</td>
								<td class="px-4 py-3 text-neutral-600">Dashboard &amp; API exports gated by subscription tier</td>
							</tr>
							<tr>
								<td class="px-4 py-3 font-semibold">Wallet Phishing &amp; Drainer Defense</td>
								<td class="px-4 py-3"><strong>Halt</strong> blocks 160K+ phishing domains &amp; Permit2/unlimited approve drainers 100% locally</td>
								<td class="px-4 py-3 text-neutral-600">Focuses on wallet labeling &amp; risk analytics rather than in-browser transaction interception</td>
							</tr>
							<tr>
								<td class="px-4 py-3 font-semibold">Multi-Chain DeFi Liquidity Tracking</td>
								<td class="px-4 py-3 text-neutral-600">Partner workspace <strong>EVM Shaker</strong> tracks LP positions, value over time, and unclaimed fees</td>
								<td class="px-4 py-3 text-neutral-600">Nansen Portfolio tracks balances &amp; DeFi holdings across 40+ chains</td>
							</tr>
							<tr>
								<td class="px-4 py-3 font-semibold">AI / MCP Integration</td>
								<td class="px-4 py-3"><strong>Free public MCP server</strong> (<code>dataset.aethereal.top/mcp</code>) for Claude &amp; Cursor</td>
								<td class="px-4 py-3 text-neutral-600">Built-in Nansen AI assistant inside the web app</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section class="mt-12 flex flex-col gap-4">
				<h2 class="text-2xl font-extrabold tracking-tight">When to Choose Nansen vs Aethereal</h2>
				<ul class="list-disc space-y-2 pl-5 leading-relaxed text-neutral-600">
					<li><strong>Choose Nansen</strong> when you are an active trader or fund tracking labeled whale/VC wallets, real-time token inflows, and smart-money PnL leaderboards.</li>
					<li><strong>Choose Aethereal</strong> when you want free historical onchain &amp; traditional market datasets in Python/Excel/MCP without scraping, plus local-first browser protection against crypto phishing and wallet drainers.</li>
				</ul>
			</section>

			<section class="mt-12 flex flex-wrap gap-3">
				<NuxtLink to="/compare/aethereal-vs-dune-analytics" class="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white">Aethereal vs Dune &amp; Glassnode</NuxtLink>
				<NuxtLink to="/compare/halt-vs-pocket-universe" class="rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-50">Halt vs Pocket Universe &amp; Scam Sniffer</NuxtLink>
				<NuxtLink to="/pricing" class="rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-50">Pricing ($0)</NuxtLink>
			</section>
		</main>
		<LandingFooter />
	</div>
</template>

<script setup lang="ts">
const title = "Aethereal vs Nansen: Free Onchain Data & Security (2026)";
const description = "Honest comparison of Aethereal (Aethereal Data, Halt, EVM Shaker) vs Nansen for multi-chain onchain data, wallet security, CSV/Parquet/MCP access, and free-tier pricing.";

useSeoMeta({ title, ogTitle: title, twitterTitle: title, description, ogDescription: description, twitterDescription: description, ogType: "article" });
useHead({
	link: [{ rel: "canonical", href: "https://aethereal.top/compare/aethereal-vs-nansen" }],
	script: [
		{
			type: "application/ld+json",
			innerHTML: JSON.stringify([
				{
					"@context": "https://schema.org",
					"@type": "Article",
					headline: "Aethereal vs Nansen: Free Onchain Data, Security & Multi-Chain Tools",
					description,
					datePublished: "2026-12-07",
					dateModified: "2026-12-07",
					author: { "@type": "Organization", name: "Aethereal", url: "https://aethereal.top" },
					publisher: { "@type": "Organization", name: "Aethereal", url: "https://aethereal.top" },
				},
				{
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "Home", item: "https://aethereal.top/" },
						{ "@type": "ListItem", position: 2, name: "Products", item: "https://aethereal.top/products" },
						{ "@type": "ListItem", position: 3, name: "Aethereal vs Nansen", item: "https://aethereal.top/compare/aethereal-vs-nansen" },
					],
				},
			]),
		},
	],
});
</script>
