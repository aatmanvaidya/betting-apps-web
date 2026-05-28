<script>
	export let title = 'Quantifying the Illicit Ecosystem of Online Betting Apps';
	export let subtitle =
		'A mixed-method, multi-source study that links betting-app promotion on social media to the downstream harms users report after they install.';
	export let authors = [
		{ name: 'Aatman Vaidya', affiliation: 'Tattle Civic Tech' },
		{ name: 'Kiran Garimella', affiliation: 'Rutgers University' }
	];
</script>

<div class="flex flex-col items-center">
	<span class="text-xs tracking-[0.25em] uppercase text-gray-700 mt-6 mb-2 font-asap">
		A research story
	</span>
</div>
<header class="p-2 max-w-[44rem] bg-[#e8a08f] rounded-xl container">
	<div class="bg-[#a83a2e] text-center rounded-lg p-6 md:p-8 space-y-4 @container">
		<h1 class="text-center header-text">{title}</h1>
		<p class="md:w-3/4 subtitle text-balance">{subtitle}</p>
	</div>
</header>
<p class="mb-2 mt-4 text-sm text-center text-black font-asap-italic">
	{#each authors as a, i}
		<span>{a.name}<sup>{i + 1}</sup></span>{#if i < authors.length - 1}<span>, </span>{/if}
	{/each}
	<br />
	<span class="text-xs text-gray-700">
		{#each authors as a, i}<sup>{i + 1}</sup>{a.affiliation}{#if i < authors.length - 1}<span
				>&nbsp;&nbsp;</span
			>{/if}{/each}
	</span>
</p>

<style>
	.header-text {
		font-weight: bold;
		color: var(--color-gray-200);
		text-shadow:
			1px 1px 0 var(--color-gray-100),
			3px 3px 0 var(--color-black),
			5px 5px 0 var(--color-black),
			7px 7px 0 var(--color-black);
		letter-spacing: 1px;
		font-size: clamp(1.8rem, 5vw + 0.5rem, 3.6rem);
		line-height: 1;
		text-transform: uppercase;
	}

	.hindi-version {
		display: block;
		color: var(--color-gray-200);
		font-size: clamp(0.875rem, 1.5cqi, 1.4rem);
		line-height: 1.4;
	}

	.subtitle {
		font-weight: 500;
		font-size: clamp(0.95rem, 1.6cqi, 1.2rem);
		font-family: 'Asap Variable', sans-serif;
		color: var(--color-gray-200);
		line-height: 1.45;
		letter-spacing: 0.3px;
	}

	@container (min-width: 640px) {
		.header-text {
			text-shadow:
				3px 3px 0 var(--color-gray-100),
				6px 6px 0 var(--color-black),
				9px 9px 0 var(--color-black),
				11px 11px 0 var(--color-black);
		}
	}
</style>
