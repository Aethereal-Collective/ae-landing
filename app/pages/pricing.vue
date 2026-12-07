<template>
	<div class="bg-white text-neutral-950">
		<LandingNav />
		<main id="main-content" class="mx-auto w-full max-w-4xl px-4 pb-24 pt-32 md:pt-40">
			<nav class="text-sm text-neutral-400" aria-label="Breadcrumb">
				<NuxtLink to="/" class="hover:text-neutral-950">Home</NuxtLink>
				<span class="mx-2" aria-hidden="true">/</span>
				<span aria-current="page">Pricing</span>
			</nav>

			<header class="mt-6 flex flex-col gap-4">
				<h1 class="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl">Pricing: Free, Open-Source Onchain Data &amp; Wallet Security</h1>
				<p class="text-lg leading-relaxed text-neutral-600">
					Every core product built by Aethereal (Aethereal Data and Halt) costs $0 and is completely free to use. There are no per-wallet fees, no per-user seats, no API keys, and no account signups required.
				</p>
			</header>

			<section class="mt-12">
				<h2 class="text-2xl font-extrabold tracking-tight">Plans and Limits</h2>
				<div class="mt-4 overflow-x-auto rounded-2xl border border-neutral-200">
					<table class="w-full text-left text-sm">
						<thead class="bg-neutral-50 text-neutral-600">
							<tr>
								<th scope="col" class="px-4 py-3 font-semibold">Product</th>
								<th scope="col" class="px-4 py-3 font-semibold">Price</th>
								<th scope="col" class="px-4 py-3 font-semibold">Account / API Key</th>
								<th scope="col" class="px-4 py-3 font-semibold">What Is Included</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-neutral-200">
							<tr>
								<td class="px-4 py-3 font-semibold"><a href="https://dataset.aethereal.top" target="_blank" rel="noopener noreferrer" class="underline">Aethereal Data</a></td>
								<td class="px-4 py-3 font-semibold">$0 / month (Free)</td>
								<td class="px-4 py-3">Not required</td>
								<td class="px-4 py-3 text-neutral-600">Unlimited CSV and Parquet downloads for 45+ daily datasets (crypto, DeFi, Bitcoin, S&amp;P 500, IDX/IHSG, FX, US macro) plus free public MCP server at <code>dataset.aethereal.top/mcp</code>.</td>
							</tr>
							<tr>
								<td class="px-4 py-3 font-semibold"><a href="https://halt.aethereal.top/en" target="_blank" rel="noopener noreferrer" class="underline">Halt</a></td>
								<td class="px-4 py-3 font-semibold">$0 / month (Free)</td>
								<td class="px-4 py-3">Not required</td>
								<td class="px-4 py-3 text-neutral-600">Unlimited websites and EVM wallets (MetaMask, Rabby, OKX). 160,000+ phishing domain blocklist, local lookalike detector, and Permit/Permit2/unlimited approve guard running 100% locally.</td>
							</tr>
							<tr>
								<td class="px-4 py-3 font-semibold"><a href="https://app.evmshaker.io/app" target="_blank" rel="noopener noreferrer" class="underline">EVM Shaker</a> (Partner)</td>
								<td class="px-4 py-3">Free personal access</td>
								<td class="px-4 py-3">Wallet connect only</td>
								<td class="px-4 py-3 text-neutral-600">Multichain DeFi liquidity workspace for tracking LP positions, value over time, and unclaimed fees across EVM chains. Built and operated by our partner team.</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>

			<section class="mt-14">
				<h2 class="text-2xl font-extrabold tracking-tight">Frequently Asked Questions</h2>
				<div class="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
					<div v-for="item in faq" :key="item.q" class="py-5">
						<h3 class="text-lg font-semibold">{{ item.q }}</h3>
						<p class="mt-2 leading-relaxed text-neutral-600">{{ item.a }}</p>
					</div>
				</div>
			</section>

			<section class="mt-12 flex flex-wrap gap-3">
				<NuxtLink to="/compare/aethereal-vs-dune-analytics" class="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white">Compare Aethereal vs Dune, Nansen &amp; Glassnode</NuxtLink>
				<NuxtLink to="/guides/crypto-phishing-wallet-security" class="rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-50">Crypto Wallet Security Guide</NuxtLink>
			</section>
		</main>
		<LandingFooter />
	</div>
</template>

<script setup lang="ts">
const title = "Pricing: Free Onchain Data & Crypto Security | Aethereal";
const description = "Aethereal Data and Halt cost $0 with no per-wallet fees, no per-user seats, no API keys, and no account required. Free CSV, Parquet, MCP, and local anti-phishing.";

const faq = [
	{ q: "Does Aethereal charge per wallet or per user?", a: "No. Both Aethereal Data and Halt are completely free ($0) with no per-wallet or per-user fees. You can track unlimited sites with Halt and download unlimited CSV or Parquet files from Aethereal Data." },
	{ q: "Is there a free tier for personal investors and data scientists?", a: "Yes. All 45+ datasets on Aethereal Data (including S&P 500, IDX, crypto prices, Bitcoin onchain metrics, DeFi TVL, and US macro) and the public MCP endpoint are 100% free with no signup or API key." },
	{ q: "What license do Aethereal datasets use?", a: "Enriched datasets built by Aethereal are licensed under CC BY 4.0 with attribution. Other datasets are CC0 public domain or free for research and education, listed on each dataset page." },
];

useSeoMeta({ title, ogTitle: title, twitterTitle: title, description, ogDescription: description, twitterDescription: description });
useHead({
	link: [{ rel: "canonical", href: "https://aethereal.top/pricing" }],
	script: [
		{
			type: "application/ld+json",
			innerHTML: JSON.stringify([
				{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
				{
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "Home", item: "https://aethereal.top/" },
						{ "@type": "ListItem", position: 2, name: "Pricing", item: "https://aethereal.top/pricing" },
					],
				},
			]),
		},
	],
});
</script>
