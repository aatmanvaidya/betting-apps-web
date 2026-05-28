// Prerender as a static asset
export const prerender = true;

export async function load() {
	const paths = import.meta.glob('../content/*.mdx', { eager: true });
	const path = Object.keys(paths)[0];
	const content = paths[path];

	return {
		content: content.default,
		metadata: content.metadata
	};
}
