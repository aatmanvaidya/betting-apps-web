# Quantifying the Illicit Ecosystem of Betting Apps in India — companion site

A scrollytelling web page that summarises the research paper _Quantifying the Illicit Ecosystem of Betting Apps in India_ (Vaidya & Garimella).

The page is a SvelteKit app with an MDX content file. Design, scrolly framework and the `Crowd` sprite component are adapted from [Diagram Chasing — Votes in a Name](https://diagramchasing.fun/2024/votes-in-a-name) (CC-BY-SA).

## Stack

- **SvelteKit** (static adapter) with **Svelte 5**
- **mdsvex** for `.mdx` content
- **TailwindCSS** for utility classes; custom CSS for typography
- **@sveltejs/svelte-scroller** for the opening scrollytelling section
- **d3** + canvas for the `Crowd` sprite visualisation
- Fonts: `@fontsource-variable/asap` (body) and `@fontsource-variable/alkatra` (Devanagari)

## Project layout

```
betting-apps-web/
├── src/
│   ├── app.html
│   ├── routes/
│   │   ├── +layout.svelte
│   │   ├── +page.js
│   │   └── +page.svelte
│   ├── content/
│   │   └── content.mdx          ← all editorial content lives here
│   └── lib/
│       ├── styles/app.css
│       ├── components/
│       │   ├── primary/         ← Header, OpeningScroller, SectionBreak, Scroller, SEO…
│       │   └── charts/Crowd.svelte
│       └── assets/
│           ├── ads/             ← Meta-ad / Instagram screenshots used as scrolly backgrounds
│           └── crowd/           ← person sprite WEBPs (CC-BY-SA, from Votes-in-a-Name)
├── static/                       ← favicon and any public static files
├── package.json
├── svelte.config.js
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Run it locally

You need **Node.js ≥ 18** and **pnpm**.

```bash
# from inside this directory
pnpm install      # one-time, installs all deps
pnpm dev          # starts the dev server (Vite) with hot reload
```

The dev server prints a local URL — typically `http://localhost:5173`. Open it in a browser. The `--host` flag is on by default so you can also reach it from another device on the same network.

### Build a static site

The project uses `@sveltejs/adapter-static`, so the output is a fully static bundle you can deploy on Netlify, Cloudflare Pages, GitHub Pages, etc.

```bash
pnpm build        # writes the static site to ./build
pnpm preview      # serves ./build locally for a final smoke test
```

## Editing the content

The entire editorial content lives in **`src/content/content.mdx`**. You can mix Markdown and Svelte components freely there — that file is what the page renders.

Useful inline classes (defined in `src/lib/styles/app.css`):

| Class           | Effect                                        |
| --------------- | --------------------------------------------- |
| `<span class="stat">…</span>` | accent-coloured bold number             |
| `<span class="harm">…</span>` | inline pill highlighting a harm phrase  |
| `<span class="fake">…</span>` | inline pill marking deepfake / synthetic content |

Adding more sections is just more Markdown plus, optionally, more `<SectionBreak …/>` or `<BreakoutContent>` blocks. The imports at the top of `content.mdx` show how to bring in images.

### The opening scrollytelling

The opening 10-step scrolly is in `src/lib/components/primary/OpeningScroller.svelte`. To edit text, change the `steps` object. To swap an image, change the corresponding `import` and the `background-layer` block. Each step occupies ~150vh of scroll height — the scroll-position determines which background layer is visible.

### Adding more ad screenshots

Drop the file into `src/lib/assets/ads/`, import it in either `content.mdx` (for inline use) or `OpeningScroller.svelte` (for a scrolly background), and reference it.

## Credits

- Research paper: Aatman Vaidya (Tattle Civic Tech) & Kiran Garimella (Rutgers University).
- Scrollytelling layout & `Crowd` sprite component adapted from Aman Bhargava & Reechik Banerjee&apos;s [Votes in a Name](https://diagramchasing.fun/2024/votes-in-a-name) (CC-BY-SA 4.0).
- Ad screenshots reproduced from Meta&apos;s public Ad Library and public Instagram posts for research and reporting purposes.

## License

Code is offered under the MIT License. Crowd artwork from Votes-in-a-Name remains under CC-BY-SA 4.0.
