<script lang="ts">
	// Pantalla de carga: logo, contador 000 → 100 y salida tipo telón.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import Logo from './Logo.svelte';

	let { ondone }: { ondone: () => void } = $props();
	let root = $state<HTMLDivElement>();
	let count = $state(0);
	let gone = $state(false);

	onMount(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) {
			gone = true;
			ondone();
			return;
		}
		const ctx = gsap.context(() => {
			const counter = { v: 0 };
			const fontsReady = document.fonts?.ready ?? Promise.resolve();
			const tl = gsap.timeline({ paused: true });
			tl.from('.l-mark', { scale: 0.4, rotation: -90, autoAlpha: 0, duration: 1, ease: 'back.out(1.8)' })
				.from('.l-mark .bolt', { autoAlpha: 0, repeat: 3, yoyo: true, duration: 0.06, ease: 'none' }, 0.5)
				.from('.l-name', { yPercent: 110, duration: 0.9, ease: 'expo.out' }, 0.2)
				.to(counter, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => (count = Math.round(counter.v)) }, 0)
				.to('.l-bar i', { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
				.addLabel('out', '+=0.15')
				.to('.l-inner', { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, 'out')
				.add(() => ondone(), 'out+=0.35')
				.to(root!, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 'out+=0.2')
				.add(() => (gone = true));
			// Espera las fuentes para que el texto no salte al aparecer
			fontsReady.then(() => tl.play());
		}, root);
		return () => ctx.revert();
	});
</script>

{#if !gone}
	<div class="loader" bind:this={root} role="status" aria-label="Cargando">
		<div class="l-inner">
			<div class="l-brand">
				<span class="l-mark" aria-hidden="true"><Logo size={64} wordmark={false} /></span>
				<span class="l-mask"><span class="l-name"><Logo size={0} /></span></span>
			</div>
			<div class="l-bar" aria-hidden="true"><i></i></div>
		</div>
		<span class="l-count display" aria-hidden="true">{String(count).padStart(3, '0')}</span>
	</div>
{/if}

<style>
	.loader {
		position: fixed;
		inset: 0;
		z-index: 300;
		background: #070707;
		display: grid;
		place-items: center;
		clip-path: inset(0% 0% 0% 0%);
	}
	.l-inner {
		display: grid;
		gap: 2rem;
		justify-items: center;
	}
	.l-brand {
		display: flex;
		align-items: center;
		gap: 1.2rem;
	}
	.l-mark :global(.bolt) {
		visibility: inherit;
	}
	.l-mark {
		display: block;
		filter: drop-shadow(0 0 24px rgb(201 163 90 / 0.5));
	}
	.l-name :global(svg) {
		display: none;
	}
	.l-mask {
		overflow: hidden;
		display: block;
	}
	.l-name {
		display: block;
		font-size: clamp(1.6rem, 3.4vw, 2.6rem);
	}
	.l-bar {
		width: min(280px, 60vw);
		height: 1px;
		background: rgb(255 255 255 / 0.1);
	}
	.l-bar i {
		display: block;
		height: 100%;
		background: var(--grad);
		transform: scaleX(0);
		transform-origin: left;
	}
	.l-count {
		position: absolute;
		right: var(--pad);
		bottom: 2rem;
		font-size: clamp(4rem, 12vw, 10rem);
		line-height: 1;
		color: transparent;
		-webkit-text-stroke: 1px rgb(201 163 90 / 0.5);
		font-variant-numeric: tabular-nums;
	}
</style>
