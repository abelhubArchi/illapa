<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { gsap, Flip, ScrollTrigger, SplitText, setupGsap, MQ, initPageEffects, fixSplitGradient } from '#lib/motion.ts';
	import { introReady } from '#lib/intro.ts';
	import { rubros, groups } from '#lib/rubros.ts';
	import { tilt, magnetic } from '#lib/actions.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Modules from '#lib/components/Modules.svelte';
	import Process from '#lib/components/Process.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Contact from '#lib/components/Contact.svelte';

	let root: HTMLElement;
	let filter = $state('Todos');
	const visible = (g: string) => filter === 'Todos' || g === filter;

	// Filtro con animación FLIP: las tarjetas se reacomodan suavemente
	async function setFilter(g: string) {
		const cards = gsap.utils.toArray<HTMLElement>('.r-card', root);
		const state = Flip.getState(cards);
		filter = g;
		await tick();
		Flip.from(state, {
			duration: 0.7,
			ease: 'power3.inOut',
			absolute: true,
			stagger: 0.03,
			onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.6 }),
			onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.85, duration: 0.4 }),
			onComplete: () => ScrollTrigger.refresh()
		});
	}

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		let split: SplitText | undefined;
		mm.add(MQ.motion, () => {
			split = SplitText.create('.s-title', { type: 'lines,words', mask: 'lines' });
			fixSplitGradient(root.querySelector('.s-title')!);
			const tl = gsap.timeline({ paused: true });
			tl.from(split.words, { yPercent: 110, stagger: 0.05, duration: 1.2, ease: 'expo.out' })
				.from('.s-intro > *:not(h1)', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1 }, 0.3)
				.from('.s-bolt path', { drawSVG: '0%', duration: 1.4, ease: 'power2.inOut' }, 0)
				.from('.chip', { y: 20, autoAlpha: 0, stagger: 0.05, duration: 0.6 }, 0.6)
				.from('.r-card', { y: 80, autoAlpha: 0, stagger: 0.05, duration: 1, ease: 'expo.out' }, 0.7);
			introReady.then(() => tl.play());
			// Parallax del rayo de fondo
			gsap.to('.s-bolt', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: '.s-hero', start: 'top top', end: 'bottom top', scrub: true } });
		});
		const undo = initPageEffects();
		return () => {
			mm.revert();
			split?.revert();
			undo();
		};
	});
</script>

<Seo
	title="Sistemas de inventario por rubro"
	description="Sistemas de inventario y gestión para estudios jurídicos, abarrotes, farmacias, ferreterías, restaurantes, boutiques, consultorios, talleres, distribuidoras, constructoras, colegios y agroveterinarias en Bolivia."
	path="/soluciones"
/>

<div bind:this={root}>
	<section id="top" class="s-hero">
		<svg class="s-bolt" viewBox="0 0 200 600" aria-hidden="true"><path d="M130 0 L60 280 L120 280 L50 600" /></svg>
		<div class="wrap s-intro">
			<nav class="crumbs mono" aria-label="Ruta"><a href="/">Inicio</a> / <span>Rubros</span></nav>
			<h1 class="display s-title">Sistemas para <span class="grad-text">cada rubro.</span></h1>
			<p class="lead">
				{rubros.length} rubros con un sistema listo para adaptar a tu forma de trabajar. Inventario, ventas, agenda, clientes y reportes:
				todo lo que tu negocio necesita, nada que no uses.
			</p>
			<div class="chips" role="group" aria-label="Filtrar por tipo de negocio">
				{#each groups as g}
					<button class="chip mono" class:on={filter === g} aria-pressed={filter === g} onclick={() => setFilter(g)}>{g}</button>
				{/each}
			</div>
		</div>
	</section>

	<section class="wrap r-grid" aria-label="Rubros">
		{#each rubros as r (r.slug)}
			<a href="/soluciones/{r.slug}" class="r-card" class:hide={!visible(r.group)} use:tilt={6} data-cursor>
				<span class="r-group mono">{r.group}</span>
				<svg viewBox="0 0 24 24" class="r-icon" aria-hidden="true"><path d={r.icon} /></svg>
				<h2 class="display">{r.name}</h2>
				<p>{r.tagline}</p>
				<ul>
					{#each r.features.slice(0, 3) as f}<li>{f.t}</li>{/each}
				</ul>
				<span class="r-go mono">Ver sistema <i aria-hidden="true">→</i></span>
			</a>
		{/each}
		<a href="/#contacto" class="r-card r-custom" use:magnetic={0.08}>
			<span class="r-group mono">A medida</span>
			<svg viewBox="0 0 24 24" class="r-icon" aria-hidden="true"><path d="M14 2 6 13h5l-2 9 8-12h-5z" /></svg>
			<h2 class="display">¿Otro rubro?</h2>
			<p>Lo diseñamos desde cero contigo. Cuéntanos cómo trabajas.</p>
			<span class="r-go mono">Hablemos <i aria-hidden="true">→</i></span>
		</a>
	</section>

	<Modules />
	<Process />
	<Faq />
	<Contact />
</div>

<style>
	.s-hero {
		position: relative;
		padding: calc(76px + clamp(4rem, 10vh, 7rem)) 0 3rem;
		overflow: hidden;
	}
	.s-bolt {
		position: absolute;
		right: 6vw;
		top: 0;
		height: 120%;
		fill: none;
		stroke: var(--color-gold);
		stroke-width: 1.2;
		opacity: 0.5;
		filter: drop-shadow(0 0 14px rgb(241 217 160 / 0.8));
	}
	.s-intro {
		position: relative;
		display: grid;
		gap: 1.6rem;
	}
	.crumbs {
		font-size: 0.75rem;
		letter-spacing: 0.15em;
		color: var(--color-muted);
	}
	.crumbs a:hover {
		color: var(--color-champagne);
	}
	.s-title {
		font-size: clamp(3.2rem, 9vw, 9rem);
		max-width: 12ch;
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.65;
		max-width: 60ch;
		font-size: 1.05rem;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}
	.chip {
		font-size: 0.75rem;
		padding: 0.6rem 1rem;
		border-radius: 999px;
		border: 1px solid rgb(255 255 255 / 0.12);
		color: var(--color-muted);
		transition:
			background 0.3s,
			color 0.3s,
			border-color 0.3s;
		cursor: pointer;
	}
	.chip:hover {
		color: var(--color-text);
	}
	.chip.on {
		background: var(--color-gold);
		border-color: var(--color-gold);
		color: #0b0a08;
	}
	.r-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
		gap: 1.2rem;
		padding-bottom: 6rem;
	}
	.r-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding: 1.8rem;
		min-height: 380px;
		border-radius: 26px;
		border: 1px solid rgb(255 255 255 / 0.07);
		background:
			radial-gradient(300px circle at var(--mx, 50%) var(--my, 0%), rgb(201 163 90 / 0.16), transparent 60%),
			linear-gradient(160deg, rgb(255 255 255 / 0.05), rgb(255 255 255 / 0.012));
		transition: border-color 0.4s;
	}
	.r-card.hide {
		display: none;
	}
	.r-card:hover {
		border-color: rgb(201 163 90 / 0.5);
	}
	.r-group {
		font-size: 0.65rem;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: var(--color-gold);
	}
	.r-icon {
		width: 52px;
		height: 52px;
		padding: 11px;
		border-radius: 16px;
		background: rgb(201 163 90 / 0.1);
		fill: none;
		stroke: var(--color-champagne);
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	h2 {
		font-size: 2rem;
		line-height: 1;
		margin-top: auto;
	}
	.r-card p {
		color: var(--color-muted);
		line-height: 1.5;
	}
	ul {
		display: grid;
		gap: 0.35rem;
		font-size: 0.82rem;
		padding-top: 0.8rem;
		border-top: 1px solid rgb(255 255 255 / 0.08);
	}
	li::before {
		content: '◆ ';
		color: var(--color-gold);
		font-size: 0.6rem;
	}
	.r-go {
		font-size: 0.75rem;
		letter-spacing: 0.1em;
		color: var(--color-champagne);
	}
	.r-go i {
		display: inline-block;
		font-style: normal;
		transition: transform 0.3s;
	}
	.r-card:hover .r-go i {
		transform: translateX(6px);
	}
	.r-custom {
		border-style: dashed;
		border-color: rgb(201 163 90 / 0.45);
		background: radial-gradient(ellipse at 100% 0%, rgb(201 163 90 / 0.2), transparent 60%);
	}
	.r-custom .r-icon {
		fill: var(--color-champagne);
		stroke: none;
	}
</style>
