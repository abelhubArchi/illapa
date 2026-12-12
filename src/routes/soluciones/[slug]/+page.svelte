<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, SplitText, setupGsap, MQ, initPageEffects, fixSplitGradient } from '#lib/motion.ts';
	import { introReady } from '#lib/intro.ts';
	import { rubros } from '#lib/rubros.ts';
	import { site } from '#lib/site.ts';
	import { magnetic, tilt } from '#lib/actions.ts';
	import Seo from '#lib/components/Seo.svelte';
	import AppMockup from '#lib/components/AppMockup.svelte';
	import Contact from '#lib/components/Contact.svelte';

	let { data } = $props();
	const r = $derived(data.rubro);
	const idx = $derived(rubros.findIndex((x) => x.slug === r.slug));
	const next = $derived(rubros[(idx + 1) % rubros.length]);
	const related = $derived(rubros.filter((x) => x.group === r.group && x.slug !== r.slug).slice(0, 3));
	const wa = $derived(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hola Illapa Tech, quiero una demo del sistema para ${r.name.toLowerCase()}.`)}`);

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		let split: SplitText | undefined;
		mm.add(MQ.motion, () => {
			split = SplitText.create('.d-title', { type: 'lines,words', mask: 'lines' });
			fixSplitGradient(root.querySelector('.d-title')!);
			const tl = gsap.timeline({ paused: true });
			tl.from(split.words, { yPercent: 110, stagger: 0.05, duration: 1.2, ease: 'expo.out' })
				.from('.d-copy > *:not(h1)', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1 }, 0.3)
				.from('.d-screen', { y: 100, rotationX: 20, rotationY: -12, autoAlpha: 0, transformPerspective: 1400, duration: 1.6, ease: 'expo.out' }, 0.2);
			introReady.then(() => tl.play());

			// La pantalla se endereza y se aleja con el scroll (parallax)
			gsap.to('.d-screen', { yPercent: -12, rotationY: 6, transformPerspective: 1400, ease: 'none', scrollTrigger: { trigger: '.d-hero', start: 'top top', end: 'bottom top', scrub: true } });
			gsap.to('.d-giant', { xPercent: -20, ease: 'none', scrollTrigger: { trigger: '.d-hero', start: 'top top', end: 'bottom top', scrub: true } });

			// Dolores tachados uno a uno
			gsap.utils.toArray<HTMLElement>('.pain').forEach((p) => {
				gsap.fromTo(p.querySelector('.strike'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 75%', end: 'top 45%', scrub: true } });
			});
			gsap.from('.feat', { y: 60, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.feats', start: 'top 80%' } });
		});
		const undo = initPageEffects();
		return () => {
			mm.revert();
			split?.revert();
			undo();
		};
	});
</script>

<Seo title="Sistema para {r.name.toLowerCase()}" description="{r.intro} {r.tagline}" path="/soluciones/{r.slug}" />

	<div bind:this={root}>
		<section id="top" class="d-hero">
			<span class="d-giant display" aria-hidden="true">{r.name}</span>
			<div class="wrap d-grid">
				<div class="d-copy">
					<nav class="crumbs mono" aria-label="Ruta"><a href="/">Inicio</a> / <a href="/soluciones">Rubros</a> / <span>{r.name}</span></nav>
					<p class="eyebrow">{r.group}</p>
					<h1 class="display d-title">Sistema para <span class="grad-text">{r.name.toLowerCase()}.</span></h1>
					<p class="tagline display">{r.tagline}</p>
					<p class="lead">{r.intro}</p>
					<div class="actions">
						<a href={wa} target="_blank" rel="noopener" class="btn btn-primary" use:magnetic>Quiero una demo <span aria-hidden="true">→</span></a>
						<a href="#funciones" class="btn btn-ghost">Ver funciones</a>
					</div>
				</div>
				<div class="d-screen"><AppMockup rubro={r} /></div>
			</div>
		</section>

		<section class="wrap pains" aria-labelledby="pains-title">
			<p class="eyebrow">Lo que dejas atrás</p>
			<h2 id="pains-title" class="display" data-scramble>Se acabó el <span class="grad-text">desorden.</span></h2>
			<ul>
				{#each r.pains as p}
					<li class="pain display"><span class="txt">{p}<i class="strike" aria-hidden="true"></i></span></li>
				{/each}
			</ul>
		</section>

		<section id="funciones" class="wrap" aria-labelledby="f-title">
			<p class="eyebrow">Funciones principales</p>
			<h2 id="f-title" class="display" data-scramble>Hecho para cómo <span class="grad-text">trabajas tú.</span></h2>
			<div class="feats">
				{#each r.features as f, i}
					<article class="feat" use:tilt={5}>
						<span class="mono n">{String(i + 1).padStart(2, '0')}</span>
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2 6 13h5l-2 9 8-12h-5z" /></svg>
						<h3 class="display">{f.t}</h3>
						<p>{f.d}</p>
					</article>
				{/each}
			</div>
			<p class="plus">
				Además, como todos nuestros sistemas: inventario y kardex, reportes en vivo, usuarios con permisos, respaldo en la nube y acceso desde
				el celular. <a href="/soluciones">Ver todos los módulos →</a>
			</p>
		</section>

		<section class="wrap pack" data-mask="inset" aria-labelledby="pack-title">
			<div>
				<p class="eyebrow">Solución completa</p>
				<h2 id="pack-title" class="display">Sistema, equipos y soporte. <span class="grad-text">Llave en mano.</span></h2>
			</div>
			<ul class="mono">
				<li>ϟ Instalación y capacitación a tu equipo</li>
				<li>ϟ Migración de tus datos desde Excel</li>
				<li>ϟ Lectores, impresoras y computadoras</li>
				<li>ϟ Soporte técnico y actualizaciones</li>
			</ul>
		</section>

		{#if related.length}
			<section class="wrap related" aria-labelledby="rel-title">
				<h2 id="rel-title" class="eyebrow">También en {r.group.toLowerCase()}</h2>
				<div class="rel-grid">
					{#each related as x}
						<a href="/soluciones/{x.slug}" class="rel">
							<svg viewBox="0 0 24 24" aria-hidden="true"><path d={x.icon} /></svg>
							<span class="display">{x.name}</span>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<a class="next" href="/soluciones/{next.slug}">
			<span class="mono">Siguiente rubro</span>
			<span class="display">{next.name} <i aria-hidden="true">→</i></span>
		</a>

		<Contact />
	</div>

<style>
	.d-hero {
		position: relative;
		padding: calc(76px + clamp(3rem, 8vh, 6rem)) 0 clamp(4rem, 10vh, 8rem);
		overflow: hidden;
	}
	.d-giant {
		position: absolute;
		bottom: 2%;
		left: 0;
		font-size: clamp(6rem, 16vw, 16rem);
		font-style: italic;
		white-space: nowrap;
		color: transparent;
		-webkit-text-stroke: 1px rgb(201 163 90 / 0.1);
		pointer-events: none;
	}
	.d-grid {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1.1fr;
		gap: 4rem;
		align-items: center;
	}
	.d-grid > *,
	.pack > *,
	.feats > * {
		min-width: 0;
	}
	.d-copy {
		display: grid;
		gap: 1.3rem;
		justify-items: start;
	}
	.crumbs {
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--color-muted);
	}
	.crumbs a:hover {
		color: var(--color-champagne);
	}
	.d-title {
		font-size: clamp(2.8rem, 5.6vw, 5.6rem);
	}
	.tagline {
		font-size: clamp(1.3rem, 2vw, 1.8rem);
		font-style: italic;
		color: var(--color-champagne);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.65;
		max-width: 50ch;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 0.5rem;
	}
	.d-screen {
		will-change: transform;
	}
	section.wrap {
		padding-block: clamp(4rem, 10vh, 7rem);
	}
	h2.display {
		font-size: clamp(2.4rem, 4.6vw, 4.4rem);
		margin: 1rem 0 2.5rem;
	}
	.pains ul {
		display: grid;
		gap: 1.2rem;
	}
	.pain {
		font-size: clamp(1.6rem, 3.4vw, 3rem);
		color: var(--color-muted);
		border-bottom: 1px solid rgb(255 255 255 / 0.06);
		padding-bottom: 1.2rem;
	}
	.txt {
		position: relative;
	}
	.strike {
		position: absolute;
		left: -0.2em;
		right: -0.2em;
		top: 55%;
		height: 3px;
		background: var(--grad);
		transform-origin: left;
		box-shadow: 0 0 12px rgb(241 217 160 / 0.6);
	}
	.feats {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.2rem;
	}
	.feat {
		position: relative;
		padding: 2rem;
		border-radius: 24px;
		border: 1px solid rgb(255 255 255 / 0.07);
		background:
			radial-gradient(300px circle at var(--mx, 50%) var(--my, 0%), rgb(201 163 90 / 0.16), transparent 60%),
			linear-gradient(160deg, rgb(255 255 255 / 0.05), rgb(255 255 255 / 0.012));
		display: grid;
		gap: 0.7rem;
	}
	.feat svg {
		width: 28px;
		fill: var(--color-gold);
	}
	.feat .n {
		position: absolute;
		top: 1.4rem;
		right: 1.6rem;
		font-size: 0.7rem;
		color: var(--color-gold);
	}
	.feat h3 {
		font-size: 1.8rem;
	}
	.feat p {
		color: var(--color-muted);
		line-height: 1.55;
	}
	.plus {
		margin-top: 2rem;
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 70ch;
	}
	.plus a {
		color: var(--color-champagne);
	}
	.pack {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 3rem;
		align-items: center;
		border-radius: 32px;
		padding: clamp(2.5rem, 5vw, 4.5rem) !important;
		background: radial-gradient(ellipse at 0% 0%, rgb(201 163 90 / 0.22), transparent 60%), var(--color-surface);
		border: 1px solid rgb(201 163 90 / 0.25);
		margin-block: 3rem;
	}
	.pack h2.display {
		margin-bottom: 0;
	}
	.pack ul {
		display: grid;
		gap: 1rem;
		font-size: 0.9rem;
	}
	.related .rel-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 1rem;
		margin-top: 1.5rem;
	}
	.rel {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1.3rem;
		border-radius: 18px;
		border: 1px solid rgb(255 255 255 / 0.08);
		font-size: 1.4rem;
		transition: border-color 0.3s;
	}
	.rel:hover {
		border-color: rgb(201 163 90 / 0.5);
	}
	.rel svg {
		width: 28px;
		fill: none;
		stroke: var(--color-champagne);
		stroke-width: 1.5;
	}
	.next {
		display: grid;
		gap: 0.5rem;
		padding: clamp(4rem, 10vh, 7rem) var(--pad);
		text-align: center;
		border-block: 1px solid rgb(255 255 255 / 0.06);
	}
	.next .mono {
		font-size: 0.75rem;
		letter-spacing: 0.2em;
		color: var(--color-gold);
		text-transform: uppercase;
	}
	.next .display {
		font-size: clamp(2.4rem, 6vw, 5.5rem);
		transition: color 0.4s;
	}
	.next i {
		display: inline-block;
		font-style: normal;
		transition: transform 0.4s;
	}
	.next:hover .display {
		color: var(--color-champagne);
	}
	.next:hover i {
		transform: translateX(12px);
	}
	@media (max-width: 899px) {
		.d-grid,
		.pack,
		.feats {
			grid-template-columns: 1fr;
		}
		.d-grid {
			gap: 2.5rem;
		}
	}
</style>
