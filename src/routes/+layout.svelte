<script>
	import '../lib/styles/app.css';
</script>

<div class="relative pb-10 mx-auto overflow-x-hidden app">
	<main class="mx-auto space-y-4">
		<slot />
		<footer class="mt-12 mx-auto max-w-[40rem] text-center text-sm text-gray-700 font-asap-italic">
			<hr />
			A research story by Aatman Vaidya &amp; Kiran Garimella. <br />
			Built with SvelteKit. Page design adapted from
			<a href="https://diagramchasing.fun/2024/votes-in-a-name" target="_blank" rel="noreferrer"
				>Votes in a Name</a
			>.
		</footer>
	</main>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		width: 100%;
	}

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
		width: 100%;
		margin: 0 auto;
		box-sizing: border-box;
	}
</style>
