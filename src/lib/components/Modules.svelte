<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, ScrollTrigger, setupGsap, MQ } from '#lib/motion.ts';
	import { modules } from '#lib/rubros.ts';
	import { tilt } from '#lib/actions.ts';

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		mm.add(MQ.motion, () => {
			gsap.from('.m2-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.m2-head', start: 'top 80%' } });
			gsap.set('.mod', { autoAlpha: 0, y: 60, scale: 0.94 });
			ScrollTrigger.batch('.mod', {
				start: 'top 90%',
				onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.9, ease: 'expo.out' })
			});
			// Rayo central que se dibuja con el scroll
			gsap.from('.m2-bolt path', { drawSVG: '0%', ease: 'none', scrollTrigger: { trigger: '.bento', start: 'top 80%', end: 'bottom 60%', scrub: true } });
		});
		return () => mm.revert();
	});
</script>

<section class="modules" bind:this={root} aria-labelledby="m2-title">
	<div class="wrap">
		<div class="m2-head">
			<p class="eyebrow">Módulos</p>
			<h2 id="m2-title" class="display" data-scramble>Las piezas que <span class="grad-text">tu negocio necesita.</span></h2>
			<p class="lead">Cada sistema combina solo los módulos que vas a usar. Empiezas simple y creces cuando lo necesites.</p>
		</div>
		<div class="bento">
			<svg class="m2-bolt" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">
				<path d="M60 0 L35 150 L60 150 L30 400" />
			</svg>
			{#each modules as m, i}
				<article class="mod {m.size}" use:tilt={5} data-cursor>
					<span class="mono n">{String(i + 1).padStart(2, '0')}</span>
					<h3 class="display">{m.t}</h3>
					<p>{m.d}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.modules {
		padding-block: clamp(5rem, 12vh, 9rem);
	}
	.m2-head {
		display: grid;
		gap: 1.4rem;
		max-width: 50rem;
		margin-bottom: 3.5rem;
	}
	h2 {
		font-size: clamp(2.6rem, 5vw, 5rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 54ch;
	}
	.bento {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-auto-flow: dense;
		gap: 1rem;
	}
	.m2-bolt {
		position: absolute;
		left: 50%;
		top: -2rem;
		bottom: -2rem;
		width: 120px;
		height: calc(100% + 4rem);
		translate: -50% 0;
		fill: none;
		stroke: rgb(201 163 90 / 0.35);
		stroke-width: 0.8;
		filter: drop-shadow(0 0 8px rgb(241 217 160 / 0.6));
		pointer-events: none;
		z-index: 0;
	}
	.mod {
		position: relative;
		z-index: 1;
		border-radius: 22px;
		padding: 1.6rem;
		display: grid;
		align-content: end;
		gap: 0.5rem;
		min-height: 170px;
		border: 1px solid rgb(255 255 255 / 0.07);
		background:
			radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), rgb(201 163 90 / 0.16), transparent 60%),
			linear-gradient(160deg, rgb(255 255 255 / 0.05), rgb(255 255 255 / 0.012));
		transition: border-color 0.4s;
	}
	.mod:hover {
		border-color: rgb(201 163 90 / 0.45);
	}
	.mod.lg {
		grid-column: span 2;
		grid-row: span 2;
		min-height: 360px;
	}
	.mod.md {
		grid-column: span 2;
	}
	.n {
		position: absolute;
		top: 1.2rem;
		right: 1.4rem;
		font-size: 0.7rem;
		color: var(--color-gold);
	}
	h3 {
		font-size: 1.55rem;
		line-height: 1.05;
	}
	.lg h3 {
		font-size: clamp(2rem, 3vw, 2.8rem);
	}
	.mod p {
		color: var(--color-muted);
		font-size: 0.92rem;
		line-height: 1.5;
	}
	@media (max-width: 899px) {
		.bento {
			grid-template-columns: 1fr 1fr;
		}
		.mod.lg {
			min-height: 240px;
		}
		.m2-bolt {
			display: none;
		}
	}
	@media (max-width: 560px) {
		.bento {
			grid-template-columns: 1fr;
		}
		.mod.lg,
		.mod.md {
			grid-column: auto;
			grid-row: auto;
		}
		.mod {
			min-height: 0;
		}
	}
</style>
