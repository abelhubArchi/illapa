<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, ScrollTrigger, setupGsap, MQ } from '#lib/motion.ts';
	import { services } from '#lib/site.ts';
	import { tilt } from '#lib/actions.ts';

	let root: HTMLElement;
	let track: HTMLDivElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);

		// Escritorio: scroll horizontal fijado
		mm.add(MQ.desktop, () => {
			const distance = () => track.scrollWidth - window.innerWidth;
			const scrollTween = gsap.to(track, {
				x: () => -distance(),
				ease: 'none', // obligatorio para containerAnimation
				scrollTrigger: {
					trigger: root,
					start: 'top top',
					end: () => '+=' + distance(),
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true
				}
			});

			// Barra de avance
			gsap.fromTo('.s-progress i', { scaleX: 0 }, {
				scaleX: 1,
				ease: 'none',
				scrollTrigger: { trigger: root, start: 'top top', end: () => '+=' + distance(), scrub: true }
			});

			gsap.utils.toArray<HTMLElement>('.s-card').forEach((card) => {
				const tl = gsap.timeline({
					scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left 85%', toggleActions: 'play none none reverse' }
				});
				tl.from(card, { autoAlpha: 0, y: 60, rotation: 3, duration: 0.9 })
					.from(card.querySelector('.s-icon path'), { drawSVG: '0%', duration: 1.4, ease: 'power2.inOut' }, 0.1)
					.from(card.querySelectorAll('li'), { x: 20, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.4);

				// Microparallax interno: el número se desplaza más lento que la tarjeta
				gsap.fromTo(card.querySelector('.s-n'), { xPercent: 40 }, {
					xPercent: -40,
					ease: 'none',
					scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left right', end: 'right left', scrub: true }
				});
			});

			gsap.to('.s-intro-title', {
				xPercent: -30,
				autoAlpha: 0.15,
				ease: 'none',
				scrollTrigger: { trigger: '.s-intro', containerAnimation: scrollTween, start: 'left left', end: 'right left', scrub: true }
			});
		});

		// Móvil: tarjetas en vertical que aparecen por lotes
		mm.add(MQ.mobile, () => {
			gsap.set('.s-card', { autoAlpha: 0, y: 50 });
			ScrollTrigger.batch('.s-card', {
				start: 'top 88%',
				onEnter: (els) => {
					gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8 });
					els.forEach((el) => gsap.from(el.querySelector('.s-icon path'), { drawSVG: '0%', duration: 1.2, delay: 0.2 }));
				}
			});
		});

		return () => mm.revert();
	});
</script>

<section id="servicios" class="services" bind:this={root} aria-labelledby="s-title">
	<div class="s-track" bind:this={track}>
		<div class="s-intro">
			<p class="eyebrow">Lo que hacemos</p>
			<h2 id="s-title" class="display s-intro-title">
				8 formas de<br /><span class="grad-text">impulsar</span><br />tu negocio
			</h2>
			<p class="s-hint mono" aria-hidden="true">Sigue deslizando →</p>
		</div>

		{#each services as s (s.id)}
			<article class="s-card glass" use:tilt={6} data-cursor>
				<span class="s-n display" aria-hidden="true">{s.n}</span>
				<svg class="s-icon" viewBox="0 0 64 64" aria-hidden="true"><path d={s.icon} /></svg>
				<h3 class="display">{s.title}</h3>
				<p>{s.short}</p>
				<ul class="mono">
					{#each s.points as p}<li>{p}</li>{/each}
				</ul>
				<span class="s-shine" aria-hidden="true"></span>
			</article>
		{/each}
	</div>
	<div class="s-progress" aria-hidden="true"><i></i></div>
</section>

<style>
	.services {
		position: relative;
		overflow: hidden;
	}
	.s-track {
		display: flex;
		align-items: center;
		gap: 2rem;
		height: 100svh;
		padding-inline: var(--pad) 10vw;
		width: max-content;
	}
	.s-intro {
		width: min(560px, 80vw);
		flex-shrink: 0;
		display: grid;
		gap: 1.5rem;
		padding-right: 4vw;
	}
	.s-intro-title {
		font-size: clamp(3rem, 6vw, 6rem);
	}
	.s-hint {
		color: var(--color-muted);
		font-size: 0.8rem;
		letter-spacing: 0.2em;
	}
	.s-card {
		position: relative;
		flex-shrink: 0;
		width: clamp(300px, 26vw, 400px);
		min-height: 480px;
		padding: 2.2rem;
		border-radius: 28px;
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		overflow: hidden;
		transition:
			border-color 0.4s,
			box-shadow 0.4s;
	}
	.s-card:hover {
		border-color: rgb(201 163 90 / 0.5);
		box-shadow: 0 30px 90px -30px rgb(201 163 90 / 0.6);
	}
	.s-shine {
		position: absolute;
		inset: 0;
		background: radial-gradient(400px circle at var(--mx, 50%) var(--my, 0%), rgb(241 217 160 / 0.12), transparent 50%);
		pointer-events: none;
	}
	.s-n {
		position: absolute;
		right: -0.5rem;
		top: -1.5rem;
		font-size: 9rem;
		color: transparent;
		-webkit-text-stroke: 1px rgb(255 255 255 / 0.08);
	}
	.s-icon {
		width: 56px;
		height: 56px;
		fill: none;
		stroke: var(--color-champagne);
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
		filter: drop-shadow(0 0 10px rgb(241 217 160 / 0.5));
	}
	h3 {
		font-size: 1.75rem;
		line-height: 1.05;
		margin-top: auto;
	}
	p {
		color: var(--color-muted);
		line-height: 1.55;
	}
	ul {
		display: grid;
		gap: 0.5rem;
		font-size: 0.78rem;
		color: var(--color-text);
		border-top: 1px solid rgb(255 255 255 / 0.08);
		padding-top: 1rem;
	}
	li::before {
		content: '▹ ';
		color: var(--color-gold);
	}
	.s-progress {
		position: absolute;
		left: var(--pad);
		right: var(--pad);
		bottom: 3rem;
		height: 1px;
		background: rgb(255 255 255 / 0.08);
	}
	.s-progress i {
		display: block;
		height: 100%;
		background: var(--grad);
		transform-origin: left;
		transform: scaleX(0);
	}

	@media (max-width: 899px), (prefers-reduced-motion: reduce) {
		.s-track {
			flex-direction: column;
			align-items: stretch;
			width: auto;
			height: auto;
			padding: 6rem var(--pad);
		}
		.s-intro,
		.s-card {
			width: auto;
		}
		.s-card {
			min-height: 0;
		}
		.s-hint,
		.s-progress {
			display: none;
		}
	}
</style>
