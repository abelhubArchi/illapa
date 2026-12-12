<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';

	let dot: HTMLDivElement;
	let ring: HTMLDivElement;
	let enabled = $state(false);

	onMount(() => {
		const ok =
			window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
			!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!ok) return;
		enabled = true;
		const dx = gsap.quickTo(dot, 'x', { duration: 0.15, ease: 'power3' });
		const dy = gsap.quickTo(dot, 'y', { duration: 0.15, ease: 'power3' });
		const rx = gsap.quickTo(ring, 'x', { duration: 0.6, ease: 'power3' });
		const ry = gsap.quickTo(ring, 'y', { duration: 0.6, ease: 'power3' });
		const move = (e: PointerEvent) => {
			dx(e.clientX);
			dy(e.clientY);
			rx(e.clientX);
			ry(e.clientY);
		};
		const over = (e: PointerEvent) => {
			const t = e.target as HTMLElement;
			ring.classList.toggle('active', !!t.closest('a, button, input, textarea, select, [data-cursor]'));
		};
		window.addEventListener('pointermove', move);
		window.addEventListener('pointerover', over);
		return () => {
			window.removeEventListener('pointermove', move);
			window.removeEventListener('pointerover', over);
		};
	});
</script>

<div class="cursor" class:on={enabled} aria-hidden="true">
	<div class="dot" bind:this={dot}></div>
	<div class="ring" bind:this={ring}></div>
</div>

<style>
	.cursor {
		display: none;
	}
	.cursor.on {
		display: block;
	}
	.dot,
	.ring {
		position: fixed;
		top: 0;
		left: 0;
		pointer-events: none;
		z-index: 150;
		border-radius: 50%;
		translate: -50% -50%;
	}
	.dot {
		width: 6px;
		height: 6px;
		background: var(--color-champagne);
	}
	.ring {
		width: 36px;
		height: 36px;
		border: 1px solid rgb(241 217 160 / 0.5);
		transition:
			width 0.35s,
			height 0.35s,
			background 0.35s,
			border-color 0.35s;
	}
	.ring:global(.active) {
		width: 64px;
		height: 64px;
		background: rgb(201 163 90 / 0.12);
		border-color: rgb(201 163 90 / 0.7);
	}
</style>
