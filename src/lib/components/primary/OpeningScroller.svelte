<script>
	import Scroller from '@sveltejs/svelte-scroller';
	import Crowd from '../charts/Crowd.svelte';
	import { smScreen } from 'svelte-ux';
	import { onMount } from 'svelte';
	import { Loader2 } from 'lucide-svelte';

	// Ad / story images used as scrolly backgrounds
	import casino from '$assets/ads/03-casino-games-slot-machine.png';
	import deepfakeCelebrity from '$assets/ads/07-prediction-game-deepfake-celebrity.png';
	import aiNews from '$assets/ads/05-ai-gen.png';
	import crypto from '$assets/ads/04-crypto-trading.png';
	import testimonial from '$assets/ads/08-stake-real-testimonal.png';
	import deepfake2 from '$assets/ads/06-predection-deepfake.png';

	let index, offset, progress;
	let height;
	let isVisible = false;

	const steps = {
		1: '<center>It is an ordinary evening in India. You open Instagram and start scrolling.</center>',
		2: 'A reel slides past. <span class="harm">₹20,000 daily bonus</span>. Spinning coins, a jackpot screen, a man in a blazer telling you that this is the easiest money you will ever make.',
		3: 'A familiar face appears next. <span class="harm">Virat Kohli</span> seems to be telling you about an app called Aviator, an &ldquo;earning game&rdquo;. Except he never said that — the clip is a <span class="fake">deepfake</span>.',
		4: 'You scroll again. A <span class="fake">CNN-style news clip</span>, slick graphics, breathless voice-over: &ldquo;a new trading bot is making people ₹19,002 a day.&rdquo; The presenter is AI-generated. The bot is a casino.',
		5: 'You start to notice. Every fourth or fifth post is one of these. Some look like sports tips. Some look like crypto. Some look like games. They all funnel to the same kind of app.',
		6: 'In 2025 alone, Meta&rsquo;s Ad Library carried roughly <span class="stat">300,000</span> ads of this kind targeting Indian users. We collected <span class="stat">29,772</span> betting-related ones after filtering.',
		7: '<center>Multiplied across an electorate of phones, this is what the recruitment funnel looks like at scale.</center>',
		8: 'Eventually, you tap install. The promise on the surface is simple: easy money, low risk, a quick withdrawal. The reality is written in <span class="stat">329,501</span> one-star reviews.',
		9: '<blockquote class="!border-0 !pl-0"><p class="!italic !text-[var(--color-gray-50)]">&ldquo;This game sucks the life out of you. It triggers depression because they up your betting levels even if you dont win&hellip; they will leave you with nothing.&rdquo;</p></blockquote>',
		10: 'This is the ecosystem we set out to measure — from the ad that catches your eye to the review left after the money is gone.'
	};

	onMount(() => {
		setTimeout(() => {
			isVisible = true;
		}, 200);
	});
</script>

<svelte:window bind:innerHeight={height} />

<div class="relative scrolly-section">
	{#if !isVisible}
		<div class="absolute transform translate-x-1/2 -translate-y-1/2 top-[4%] z-[100] left-1/2">
			<Loader2 class="w-8 h-8 text-[var(--color-accent)] animate-spin" />
		</div>
	{/if}
	<Scroller top={0.2} bottom={1} bind:index bind:offset bind:progress>
		<div
			slot="background"
			class="relative -mt-32 h-[100dvh] background transition-opacity duration-500"
			class:opacity-0={!isVisible}
			class:opacity-100={isVisible}
		>
			<div class="background-stack">
				<!-- Step 1: gradient introduction with floating crowd -->
				<div class="background-layer" style="opacity: {index === 0 ? 1 : 0}">
					<div class="h-[100dvh] relative bg-gradient-to-b from-[#1a1a2a] via-[#2a1a1a] to-[#3a1a14]">
						<div class="absolute inset-0 opacity-20 mix-blend-screen phone-grid"></div>
						<div class="absolute inset-x-0 bottom-0 h-[60%]">
							<Crowd
								numberOfPeople={$smScreen ? 80 : 160}
								{height}
								layout="auto"
								trigger={index === 0}
								bottomOffset={0.9}
								rowSpacing={70}
							/>
						</div>
					</div>
				</div>

				<!-- Step 2: casino ad -->
				<div class="background-layer" style="opacity: {index === 1 ? 1 : 0}">
					<div class="h-[100dvh] relative ad-bg">
						<img loading="eager" class="ad-image" src={casino} alt="Casino slot ad" />
					</div>
				</div>

				<!-- Step 3: deepfake celebrity -->
				<div class="background-layer" style="opacity: {index === 2 ? 1 : 0}">
					<div class="h-[100dvh] relative ad-bg">
						<img
							loading="eager"
							class="ad-image"
							src={deepfakeCelebrity}
							alt="Deepfake celebrity ad"
						/>
					</div>
				</div>

				<!-- Step 4: AI generated news -->
				<div class="background-layer" style="opacity: {index === 3 ? 1 : 0}">
					<div class="h-[100dvh] relative ad-bg">
						<img loading="eager" class="ad-image" src={aiNews} alt="AI generated news ad" />
					</div>
				</div>

				<!-- Step 5: stack of multiple ads -->
				<div class="background-layer" style="opacity: {index === 4 ? 1 : 0}">
					<div class="h-[100dvh] relative bg-[#1a1a1a] overflow-hidden">
						<div class="ad-mosaic">
							<img src={casino} alt="" />
							<img src={crypto} alt="" />
							<img src={deepfakeCelebrity} alt="" />
							<img src={aiNews} alt="" />
							<img src={deepfake2} alt="" />
							<img src={testimonial} alt="" />
							<img src={casino} alt="" />
							<img src={crypto} alt="" />
							<img src={aiNews} alt="" />
						</div>
						<div class="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70"></div>
					</div>
				</div>

				<!-- Step 6: 300k stat with mosaic -->
				<div class="background-layer" style="opacity: {index === 5 ? 1 : 0}">
					<div class="h-[100dvh] relative bg-[#0a0a0a] overflow-hidden">
						<div class="ad-mosaic dense">
							{#each Array(40) as _, i}
								<img
									src={[casino, crypto, deepfakeCelebrity, aiNews, deepfake2, testimonial][i % 6]}
									alt=""
								/>
							{/each}
						</div>
						<div class="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/80"></div>
					</div>
				</div>

				<!-- Step 7: massive crowd showing scale -->
				<div class="background-layer" style="opacity: {index === 6 ? 1 : 0}">
					<div class="h-[100dvh] bg-gradient-to-b from-[#3a1a14] via-[#5c2418] to-[#1a1a1a]">
						<Crowd
							numberOfPeople={$smScreen ? 1500 : 1040}
							rowSpacing={$smScreen ? 22 : 26}
							{height}
							layout="auto"
							trigger={index === 6}
							bottomOffset={0.92}
						/>
					</div>
				</div>

				<!-- Step 8: install / testimonial -->
				<div class="background-layer" style="opacity: {index === 7 ? 1 : 0}">
					<div class="h-[100dvh] relative ad-bg">
						<img loading="eager" class="ad-image" src={testimonial} alt="App testimonial" />
					</div>
				</div>

				<!-- Step 9: review quote backdrop -->
				<div class="background-layer" style="opacity: {index === 8 ? 1 : 0}">
					<div class="h-[100dvh] bg-[#0a0a0a] relative">
						<div
							class="absolute inset-0 bg-gradient-to-br from-[#3a1a14] via-[#0a0a0a] to-[#0a0a0a]"
						></div>
						<div class="absolute inset-0 opacity-10 mix-blend-screen phone-grid"></div>
					</div>
				</div>

				<!-- Step 10: closing -->
				<div class="background-layer" style="opacity: {index >= 9 ? 1 : 0}">
					<div class="h-[100dvh] bg-gradient-to-b from-[#1a1a1a] via-[#2a1a14] to-[var(--color-accent)]"></div>
				</div>
			</div>
		</div>

		<div slot="foreground" class="section-container max-w-52">
			<div class="steps-container">
				{#each Object.keys(steps) as step}
					<section class="step">
						<div class="step-content">
							<p>{@html steps[step]}</p>
						</div>
					</section>
				{/each}
			</div>
		</div>
	</Scroller>
</div>

<style>
	.background-stack {
		position: relative;
		height: 100%;
		width: 100%;
	}

	.background-layer {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		transition: opacity 0.55s ease;
	}

	.section-container {
		margin-top: 10em;
		display: flex;
	}

	.steps-container {
		flex: 1 1 100%;
		z-index: 10;
	}

	.step:not(:last-child) {
		min-height: 150vh;
		display: flex;
		place-items: center;
		justify-content: center;
		padding: 2rem 0;
	}

	.step:last-child {
		min-height: 100dvh;
		display: flex;
		place-items: center;
		justify-content: center;
		padding: 2rem 0;
	}

	.step-content {
		background: rgba(255, 250, 244, 0.96);
		padding: 1.5rem;
		border-radius: 8px;
		margin: auto;
		max-width: 640px;
		border: 1px solid rgba(33, 22, 16, 0.6);
		box-shadow:
			rgba(95, 50, 30, 0.12) 0px -10px 0px 0px inset,
			rgba(60, 24, 12, 0.55) 0px 5px 0px 0px;
	}

	.ad-bg {
		background: #111;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.ad-image {
		height: 100%;
		width: auto;
		max-width: none;
		object-fit: contain;
		filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.5));
	}

	.ad-mosaic {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		padding: 8px;
	}

	.ad-mosaic.dense {
		grid-template-columns: repeat(6, 1fr);
		gap: 4px;
		padding: 4px;
	}

	.ad-mosaic img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0.85;
		border-radius: 4px;
	}

	.phone-grid {
		background-image:
			radial-gradient(circle at 20% 30%, rgba(255, 200, 100, 0.3) 0%, transparent 40%),
			radial-gradient(circle at 80% 70%, rgba(255, 100, 100, 0.3) 0%, transparent 40%),
			radial-gradient(circle at 50% 50%, rgba(100, 100, 255, 0.2) 0%, transparent 50%);
	}

	@media screen and (min-width: 768px) {
		.step-content {
			position: relative;
			width: 100%;
			margin: 0;
		}
		.ad-mosaic {
			grid-template-columns: repeat(5, 1fr);
		}
		.ad-mosaic.dense {
			grid-template-columns: repeat(10, 1fr);
		}
	}

	@media screen and (max-width: 768px) {
		.section-container {
			flex-direction: column;
		}

		.step-content {
			width: 90%;
			margin: auto;
			padding: 1.25rem;
		}

		.step-content p {
			font-size: 1rem;
		}

		.step {
			height: auto;
			min-height: 100dvh;
		}

		p {
			font-size: 1rem;
		}

		.ad-image {
			height: auto;
			width: 100%;
			max-height: 100%;
		}
	}

	:global(.svelte-scroller-foreground) {
		pointer-events: none;
	}

	:global(.svelte-scroller-foreground > *) {
		pointer-events: all;
	}

	p {
		line-height: 1.6;
	}
</style>
