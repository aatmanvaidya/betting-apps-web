<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		title?: string;
		description?: string;
		keywords?: string;
		author?: string;
		canonicalUrl?: string;
		ogImage?: string;
		twitterHandle?: string;
		twitterCardType?: 'summary' | 'summary_large_image';
	}

	export let title = 'Quantifying the Illicit Ecosystem of Betting Apps in India';
	export let description =
		'How betting and gambling apps are advertised, spread and harm users in India — a mixed-method, multi-source study.';
	export let keywords =
		'betting apps, gambling, India, meta ads, instagram, deepfake, financial harm, research';
	export let author = 'Aatman Vaidya, Kiran Garimella';
	export let canonicalUrl = '';
	export let twitterHandle = '@aatmanvaidya';
	export let twitterCardType = 'summary_large_image';

	let currentUrl = '';

	onMount(() => {
		currentUrl = window.location.href;
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="keywords" content={keywords} />
	<meta name="author" content={author} />
	<meta name="robots" content="index, follow" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />

	<link rel="canonical" href={canonicalUrl || currentUrl} />

	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl || currentUrl} />
	<meta property="og:type" content="website" />

	<meta name="twitter:card" content={twitterCardType} />
	<meta name="twitter:site" content={twitterHandle} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	<meta name="language" content="English" />
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
</svelte:head>
