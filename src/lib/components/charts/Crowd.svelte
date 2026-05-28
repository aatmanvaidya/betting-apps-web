<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	import person1 from '$assets/crowd/1.webp';
	import person2 from '$assets/crowd/2.webp';
	import person3 from '$assets/crowd/3.webp';
	import person4 from '$assets/crowd/4.webp';
	import person5 from '$assets/crowd/5.webp';
	import person6 from '$assets/crowd/6.webp';
	import person7 from '$assets/crowd/7.webp';
	import person8 from '$assets/crowd/8.webp';
	import person9 from '$assets/crowd/9.webp';
	import person10 from '$assets/crowd/10.webp';
	import person11 from '$assets/crowd/11.webp';

	const SPRITES = [
		person1,
		person2,
		person3,
		person4,
		person5,
		person6,
		person7,
		person8,
		person9,
		person10,
		person11
	];

	type Position = {
		x: number;
		y: number;
		scale: number;
		index: number;
		startY: number;
		targetY: number;
		groupDelay: number;
		opacity: number;
		sprite?: HTMLImageElement;
		flip: boolean;
	};

	const ANIMATION_CONFIG = {
		duration: 600,
		staggerDelay: 50,
		groupCount: 10,
		elasticStrength: 0.7,
		fadeStartDelay: 0.1
	};

	export let width = 1000;
	export let height = 600;
	export let numberOfPeople = 100;

	type Layout = 'auto' | 'single' | 'double' | 'full';
	export let layout: Layout = 'full';
	export let rowSpacing = 80;
	export let baseScale = 1;
	export let scaleVariation = 0.02;
	export let mobileBreakpoint = 768;
	export let mobileScale = 0.5;
	export let spriteSize: number | undefined = undefined;
	export let bottomOffset = 0.92;
	export let trigger = true;

	let canvas: HTMLCanvasElement;
	let ctx: CanvasRenderingContext2D;
	let isMobile = false;
	let currentScale = baseScale;

	let positions: Position[] = [];
	let animationFrame: number;

	let startTime: number | null = null;

	function elasticOut(t: number): number {
		return (
			(Math.sin((-13.0 * (t + 1.0) * Math.PI) / 2) * Math.pow(2.0, -10.0 * t) + 1.0) *
				ANIMATION_CONFIG.elasticStrength +
			(1 - ANIMATION_CONFIG.elasticStrength)
		);
	}

	function easeOutQuart(x: number): number {
		return 1 - Math.pow(1 - x, 4);
	}

	function generatePositions(loadedSprites: HTMLImageElement[]) {
		positions = [];
		const centerX = width / 2;
		const maxWidth = width * (isMobile ? 0.95 : 0.9);
		const baseY = height * bottomOffset;

		let totalRows: number;
		let peoplePerRow: number;

		switch (layout) {
			case 'single':
				totalRows = 1;
				peoplePerRow = numberOfPeople;
				break;
			case 'double':
				totalRows = 2;
				peoplePerRow = Math.ceil(numberOfPeople / 2);
				break;
			case 'auto':
			case 'full':
			default:
				if (isMobile) {
					totalRows = Math.ceil(Math.sqrt(numberOfPeople / (maxWidth / height)) * 1.5);
					peoplePerRow = Math.ceil((numberOfPeople / totalRows) * 0.8);
				} else {
					totalRows = Math.ceil(Math.sqrt(numberOfPeople / (maxWidth / height)));
					peoplePerRow = Math.ceil(numberOfPeople / totalRows);
				}
				break;
		}

		for (let row = 0; row < totalRows; row++) {
			const invertedRow = totalRows - row - 1;
			const rowScale = baseScale + invertedRow * scaleVariation;
			const rowWidthFactor = layout === 'single' ? 0.9 : 0.8 + (invertedRow / totalRows) * 0.2;
			const rowWidth = maxWidth * rowWidthFactor;
			const rowY = baseY - row * rowSpacing;

			const actualPeopleInRow =
				layout === 'single' ? numberOfPeople : Math.floor(peoplePerRow * (1 + invertedRow * 0.1));

			const baseSpacing = rowWidth / actualPeopleInRow;

			for (let i = 0; i < actualPeopleInRow && positions.length < numberOfPeople; i++) {
				const baseX = centerX - rowWidth / 2 + i * baseSpacing;
				const jitterX = Math.random() * baseSpacing * 0.5 - baseSpacing * 0.25;
				const jitterY = Math.random() * baseSpacing * 0.2 - baseSpacing * 0.1;

				positions.push({
					x: baseX + jitterX,
					y: rowY + jitterY,
					targetY: rowY + jitterY,
					startY: rowY + jitterY - 200,
					scale: rowScale * (0.9 + Math.random() * 0.2),
					index: Math.floor(Math.random() * loadedSprites.length),
					sprite: loadedSprites[Math.floor(Math.random() * loadedSprites.length)],
					groupDelay: Math.random() * ANIMATION_CONFIG.staggerDelay * ANIMATION_CONFIG.groupCount,
					opacity: 0,
					flip: false
				});
			}
		}

		positions.sort((a, b) => a.y - b.y);
	}

	function initCanvas() {
		if (!canvas) return false;
		const dpr = window.devicePixelRatio || 1;
		ctx = canvas.getContext('2d')!;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		ctx.scale(dpr, dpr);
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = 'high';
		isMobile = width <= mobileBreakpoint;
		currentScale = isMobile ? baseScale * mobileScale : baseScale;
		return true;
	}

	function drawFrame(timestamp: number) {
		if (!ctx) return;
		if (!startTime) startTime = timestamp;
		const elapsed = timestamp - startTime;

		ctx.clearRect(0, 0, canvas.width, canvas.height);

		positions.forEach((pos) => {
			if (!pos.sprite) return;
			const adjustedElapsed = Math.max(0, elapsed - pos.groupDelay);
			const progress = Math.min(1, adjustedElapsed / ANIMATION_CONFIG.duration);
			const positionProgress = elasticOut(progress);
			pos.y = pos.startY + (pos.targetY - pos.startY) * positionProgress;

			const fadeProgress =
				progress < ANIMATION_CONFIG.fadeStartDelay
					? 0
					: easeOutQuart(
							(progress - ANIMATION_CONFIG.fadeStartDelay) / (1 - ANIMATION_CONFIG.fadeStartDelay)
						);
			pos.opacity = fadeProgress;
			const currentScaleAnimation = pos.scale * (0.5 + 0.5 * positionProgress);
			const baseSpriteSize = spriteSize || 190;
			const drawWidth = baseSpriteSize * currentScale * currentScaleAnimation;
			const drawHeight = baseSpriteSize * currentScale * currentScaleAnimation;

			ctx.save();
			ctx.globalAlpha = pos.opacity;
			ctx.drawImage(
				pos.sprite,
				Math.round(pos.x - drawWidth / 2),
				Math.round(pos.y - drawHeight),
				drawWidth,
				drawHeight
			);
			ctx.restore();
		});

		if (
			elapsed <
			ANIMATION_CONFIG.duration + ANIMATION_CONFIG.staggerDelay * ANIMATION_CONFIG.groupCount
		) {
			animationFrame = requestAnimationFrame(drawFrame);
		}
	}

	async function loadSprites() {
		return await Promise.all(
			SPRITES.map(
				(src) =>
					new Promise<HTMLImageElement>((resolve, reject) => {
						const img = new Image();
						img.onload = () => resolve(img);
						img.onerror = reject;
						img.src = src;
					})
			)
		);
	}

	onMount(async () => {
		try {
			const loadedSprites = await loadSprites();
			if (initCanvas()) {
				generatePositions(loadedSprites);
				if (trigger) {
					startTime = null;
					animationFrame = requestAnimationFrame(drawFrame);
				}
			}
		} catch (error) {
			console.error('Crowd setup failed:', error);
		}
	});

	onDestroy(() => {
		if (animationFrame) cancelAnimationFrame(animationFrame);
	});

	let previousTriggerState = false;
	$: if (trigger !== previousTriggerState) {
		previousTriggerState = trigger;
		if (trigger && ctx) {
			if (animationFrame) cancelAnimationFrame(animationFrame);
			if (positions.length > 0) {
				positions.forEach((pos) => {
					pos.y = pos.startY;
					pos.opacity = 0;
				});
			}
			startTime = null;
			animationFrame = requestAnimationFrame(drawFrame);
		}
	}
</script>

<div class="crowd-container ignore-w-100" bind:clientWidth={width}>
	<canvas bind:this={canvas} style="background: transparent;"></canvas>
</div>

<style>
	.crowd-container {
		position: relative;
		margin: 20px auto;
		width: 100% !important;
		max-width: none !important;
	}

	canvas {
		display: block;
		width: 100%;
		height: 100%;
		max-width: none !important;
	}
</style>
