<script lang="ts">
	// Vitrina principal: a medida que bajas por los rubros, la pantalla de la derecha
	// se transforma en el sistema de ese rubro.
	import { onMount } from 'svelte';
	import { gsap, ScrollTrigger, setupGsap, MQ } from '#lib/motion.ts';
	import { rubros } from '#lib/rubros.ts';
	import AppMockup from './AppMockup.svelte';

	let root: HTMLElement;
	let active = $state(0);
	const current = $derived(rubros[active]);

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		mm.add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)' }, (c) => {
			const { desktop } = c.conditions as { desktop: boolean };
			const line = desktop ? 'center' : '75%';
			gsap.utils.toArray<HTMLElement>('.y-item').forEach((el, i) => {
				ScrollTrigger.create({
					trigger: el,
					start: `top ${line}`,
					end: `bottom ${line}`,
					onToggle: (self) => self.isActive && (active = i)
				});
			});
		});
		mm.add(MQ.motion, () => {
			gsap.from('.y-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.y-head', start: 'top 80%' } });
			gsap.from('.y-screen', { y: 80, rotationX: 18, autoAlpha: 0, transformPerspective: 1200, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.y-grid', start: 'top 75%' } });
			// La palabra gigante del fondo se desplaza más lento (parallax)
			gsap.fromTo('.y-giant', { yPercent: -30 }, { yPercent: 30, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
		});
		return () => mm.revert();
	});
</script>

<section id="sistemas" class="systems" bind:this={root} aria-labelledby="y-title">
	<div class="wrap">
		<div class="y-head">
			<p class="eyebrow">Sistemas de inventario y gestión</p>
			<h2 id="y-title" class="display" data-scramble>Un sistema para <span class="grad-text">cada negocio.</span></h2>
			<p class="lead">
				Desde agendas jurídicas hasta control de abarrotes: partimos de una base probada y la adaptamos a cómo trabaja tu rubro. Desliza y
				mira cómo cambia.
			</p>
		</div>

		<div class="y-grid">
			<ol class="y-list">
				{#each rubros as r, i (r.slug)}
					<li class="y-item" class:active={active === i}>
						<button type="button" onclick={() => (active = i)} aria-pressed={active === i}>
							<span class="y-n mono">{String(i + 1).padStart(2, '0')}</span>
							<svg viewBox="0 0 24 24" class="y-icon" aria-hidden="true"><path d={r.icon} /></svg>
							<span class="y-txt">
								<strong class="display">{r.name}</strong>
								<small>{r.tagline}</small>
							</span>
						</button>
						<a class="y-link mono" href="/soluciones/{r.slug}">Ver sistema →</a>
					</li>
				{/each}
				<li class="y-more">
					<p class="display">¿Tu rubro no está en la lista?</p>
					<p>Lo construimos igual. Cuéntanos cómo trabajas.</p>
					<a href="/#contacto" class="btn btn-primary">Diseñemos tu sistema</a>
				</li>
			</ol>

			<div class="y-sticky">
				<span class="y-giant display" aria-hidden="true">{current.name.split(' ')[0]}</span>
				<div class="y-screen">
					<AppMockup rubro={current} />
				</div>
				<p class="y-caption mono" aria-live="polite">{String(active + 1).padStart(2, '0')} / {rubros.length} · {current.name}</p>
			</div>
		</div>
	</div>
</section>

<style>
	.systems {
		position: relative;
		padding-block: clamp(6rem, 14vh, 10rem);
	}
	.y-head {
		display: grid;
		gap: 1.4rem;
		max-width: 52rem;
		margin-bottom: 4rem;
	}
	h2 {
		font-size: clamp(2.8rem, 6vw, 6rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.65;
		max-width: 56ch;
	}
	.y-grid {
		display: grid;
		grid-template-columns: 0.85fr 1.15fr;
		gap: 4rem;
		align-items: start;
	}
	.y-grid > *,
	.y-sticky > * {
		min-width: 0;
	}
	.y-list {
		display: grid;
		gap: 0;
		padding-bottom: 20vh;
	}
	.y-item {
		position: relative;
		padding: 2.2rem 0;
		border-top: 1px solid rgb(255 255 255 / 0.07);
		opacity: 0.38;
		transition: opacity 0.5s;
	}
	.y-item.active {
		opacity: 1;
	}
	.y-item::before {
		content: '';
		position: absolute;
		left: 0;
		top: -1px;
		height: 1px;
		width: 0;
		background: var(--grad);
		transition: width 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.y-item.active::before {
		width: 100%;
	}
	button {
		display: grid;
		grid-template-columns: auto auto 1fr;
		gap: 1rem;
		align-items: start;
		text-align: left;
		width: 100%;
		cursor: pointer;
	}
	.y-n {
		font-size: 0.72rem;
		color: var(--color-gold);
		padding-top: 0.6rem;
	}
	.y-icon {
		width: 40px;
		height: 40px;
		padding: 8px;
		border-radius: 12px;
		border: 1px solid rgb(201 163 90 / 0.3);
		fill: none;
		stroke: var(--color-champagne);
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.y-txt {
		display: grid;
		gap: 0.35rem;
	}
	.y-txt strong {
		font-size: clamp(1.6rem, 2.4vw, 2.3rem);
	}
	.y-txt small {
		color: var(--color-muted);
		font-size: 0.95rem;
	}
	.y-link {
		display: inline-block;
		margin: 0.9rem 0 0 calc(40px + 2rem + 1.2rem);
		font-size: 0.75rem;
		letter-spacing: 0.1em;
		color: var(--color-champagne);
	}
	.y-more {
		padding: 2.5rem;
		margin-top: 2rem;
		border-radius: 24px;
		border: 1px dashed rgb(201 163 90 / 0.4);
		display: grid;
		gap: 0.8rem;
		justify-items: start;
	}
	.y-more .display {
		font-size: 1.8rem;
	}
	.y-more p:not(.display) {
		color: var(--color-muted);
	}
	.y-sticky {
		position: sticky;
		top: 14vh;
		display: grid;
		gap: 1rem;
	}
	.y-giant {
		position: absolute;
		right: -2rem;
		top: -18%;
		font-size: clamp(6rem, 13vw, 13rem);
		font-style: italic;
		color: transparent;
		-webkit-text-stroke: 1px rgb(201 163 90 / 0.14);
		white-space: nowrap;
		pointer-events: none;
		z-index: -1;
	}
	.y-caption {
		font-size: 0.72rem;
		letter-spacing: 0.15em;
		color: var(--color-muted);
		text-align: right;
	}
	@media (max-width: 899px) {
		.y-grid {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.y-sticky {
			order: -1;
			top: 64px;
			z-index: 2;
			padding-block: 0.6rem;
			background: linear-gradient(var(--color-ink) 85%, transparent);
		}
		.y-giant,
		.y-caption {
			display: none;
		}
		.y-sticky :global(table) {
			display: none;
		}
		.y-item {
			padding: 1.6rem 0;
		}
		.y-link {
			margin-left: calc(40px + 2rem);
		}
	}
</style>
