<script>
	export let title = null;
	export let image = '';
	export let caption = '';
</script>

<div class="flex my-8 flex-col items-center max-w-[34rem] mx-auto">
	{#if image}
		<img src={image} alt={title || caption} class="rounded-md shadow-lg" />
	{/if}
	{#if title}
		<h3 class="mt-3 text-center">{title}</h3>
	{/if}
	{#if caption}
		<p class="mt-2 text-sm italic text-center text-gray-700 max-w-[30rem]">{caption}</p>
	{/if}
</div>
