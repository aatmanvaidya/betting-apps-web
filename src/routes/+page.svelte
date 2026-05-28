<script>
	import SEO from '$components/primary/SEO.svelte';
	export let data = {};
</script>

<SEO {...data.metadata} />

<section class="root-section">
	<svelte:component this={data.content} />
</section>

<style>
	.root-section {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1rem;
		width: 100%;
		max-width: none;
		margin: 0;
		padding: 0 1rem 1.75rem 1rem;
	}
</style>
