<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, SplitText, setupGsap, MQ, fixSplitGradient } from '#lib/motion.ts';
	import { introReady } from '#lib/intro.ts';
	import { site } from '#lib/site.ts';
	import { magnetic } from '#lib/actions.ts';
	import HeroScene from './HeroScene.svelte';

	let root: HTMLElement;
	let flashEl: HTMLDivElement;

	// Destello de pantalla cuando cae un rayo en la escena 3D
	function flash() {
		if (!flashEl) return;
		gsap.fromTo(flashEl, { opacity: 0.16 }, { opacity: 0, duration: 0.6, ease: 'power2.out', overwrite: true });
	}

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		let split: SplitText | undefined;

		mm.add(MQ.motion, () => {
			split = SplitText.create('.h-title', { type: 'lines,words,chars', mask: 'lines', linesClass: 'line' });
			fixSplitGradient(root.querySelector('.h-title')!);

			// 1) Entrada: espera a que termine la pantalla de carga
			const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
			intro
				.from('.h-orb', { scale: 0.4, autoAlpha: 0, duration: 2.2, stagger: 0.2 })
				.from('.h-grid', { autoAlpha: 0, yPercent: 20, duration: 2 }, 0)
				.from('.h-3d', { scale: 0.6, autoAlpha: 0, duration: 2.4 }, 0.1)
				.from(split.chars, { yPercent: 110, duration: 1.2, stagger: 0.016 }, 0.25)
				.from('.h-eyebrow', { autoAlpha: 0, duration: 0.6 }, 0.5)
				.to('.h-eyebrow-text', { duration: 1.4, scrambleText: { text: '{original}', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', speed: 0.5 } }, 0.5)
				.from('.h-sub, .h-actions > *, .h-meta > *', { y: 30, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 0.8)
				.from('.h-scroll', { autoAlpha: 0, duration: 1 }, 1.4);
			introReady.then(() => intro.play());

			// 2) Scroll: la escena se fija y la cámara 3D atraviesa el núcleo (ver HeroScene)
			gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=120%', pin: true, scrub: 1 } })
				.to('.h-content', { yPercent: -18, autoAlpha: 0, filter: 'blur(10px)', ease: 'power2.in' }, 0)
				.to('.h-grid-plane', { rotationX: 85, yPercent: 30, autoAlpha: 0.2 }, 0)
				.fromTo('.h-orb', { scale: 1, autoAlpha: 1 }, { scale: 2.2, autoAlpha: 0.3, immediateRender: false }, 0)
				.fromTo('.h-scroll, .h-meta', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, immediateRender: false }, 0)
				.fromTo('.h-3d', { autoAlpha: 1 }, { autoAlpha: 0, ease: 'power1.in', duration: 0.5, immediateRender: false }, 0.5)
				.to('.h-fade', { autoAlpha: 1, ease: 'power1.in' }, 0.55);
		});

		mm.add(MQ.reduce, () => {
			gsap.set('.h-3d', { autoAlpha: 1 });
		});

		// 3) Parallax con el mouse (solo escritorio)
		mm.add(MQ.desktop, () => {
			const setters = gsap.utils.toArray<HTMLElement>('[data-depth]').map((el) => ({
				d: Number(el.dataset.depth),
				x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }),
				y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' })
			}));
			const move = (e: PointerEvent) => {
				const px = e.clientX / window.innerWidth - 0.5;
				const py = e.clientY / window.innerHeight - 0.5;
				setters.forEach((s) => {
					s.x(px * s.d * 60);
					s.y(py * s.d * 60);
				});
			};
			window.addEventListener('pointermove', move);
			return () => window.removeEventListener('pointermove', move);
		});

		return () => {
			mm.revert();
			split?.revert();
		};
	});
</script>

<section id="top" class="hero" bind:this={root} aria-label="Presentación">
	<div class="layer" data-depth="0.3" aria-hidden="true">
		<div class="h-orb orb-a"></div>
		<div class="h-orb orb-b"></div>
	</div>

	<div class="layer h-grid" aria-hidden="true">
		<div class="h-grid-plane"></div>
	</div>

	<div class="h-3d" data-depth="0.8">
		<HeroScene onflash={flash} />
	</div>

	<div class="h-content wrap">
		<p class="eyebrow h-eyebrow"><span class="h-eyebrow-text">Illapa Tech · Sistemas de inventario y gestión</span></p>
		<h1 class="display h-title">Tu negocio, con la <span class="grad-text">fuerza del rayo</span>.</h1>
		<p class="h-sub">
			Creamos sistemas de inventario y gestión para todo tipo de emprendimientos: desde la agenda de un estudio jurídico hasta el
			control de un abarrote. Y toda la tecnología que tu negocio necesita alrededor.
		</p>
		<div class="h-actions">
			<a href="/soluciones" class="btn btn-primary" use:magnetic>Ver sistemas por rubro <span aria-hidden="true">→</span></a>
			<a href="/#contacto" class="btn btn-ghost" use:magnetic>Pide una demo gratis</a>
		</div>
		<ul class="h-meta mono" aria-label="Áreas">
			<li>Inventarios</li>
			<li>Software</li>
			<li>Equipos</li>
			<li>Ciberseguridad</li>
		</ul>
	</div>

	<div class="h-scroll mono" aria-hidden="true"><span>Desliza</span><i></i></div>
	<div class="h-flash" bind:this={flashEl} aria-hidden="true"></div>
	<div class="h-fade" aria-hidden="true"></div>
	<span class="sr-only">{site.name}</span>
</section>

<style>
	.hero {
		position: relative;
		height: 100svh;
		min-height: 640px;
		overflow: hidden;
		display: grid;
		align-items: center;
		isolation: isolate;
		padding-top: 76px;
	}
	.layer {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.h-orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(90px);
	}
	.orb-a {
		width: 50vw;
		height: 50vw;
		right: -8vw;
		top: -10vw;
		background: radial-gradient(circle, rgb(201 163 90 / 0.32), transparent 65%);
	}
	.orb-b {
		width: 40vw;
		height: 40vw;
		left: -14vw;
		bottom: -16vw;
		background: radial-gradient(circle, rgb(122 90 46 / 0.4), transparent 65%);
	}
	.h-grid {
		perspective: 600px;
		overflow: hidden;
	}
	.h-grid-plane {
		position: absolute;
		left: -50%;
		right: -50%;
		bottom: -30%;
		height: 80%;
		transform-origin: 50% 100%;
		transform: rotateX(74deg);
		background-image:
			linear-gradient(rgb(201 163 90 / 0.22) 1px, transparent 1px),
			linear-gradient(90deg, rgb(201 163 90 / 0.22) 1px, transparent 1px);
		background-size: 80px 80px;
		mask-image: linear-gradient(to top, black 5%, transparent 80%);
		animation: grid-run 8s linear infinite;
	}
	@keyframes grid-run {
		to {
			background-position: 0 80px;
		}
	}
	.h-3d {
		position: absolute;
		top: 0;
		bottom: 0;
		right: -4vw;
		width: 62vw;
		z-index: 1;
		/* Bordes suaves: el 3D se funde con el fondo */
		mask-image: radial-gradient(ellipse 70% 75% at 55% 50%, black 55%, transparent 100%);
		-webkit-mask-image: radial-gradient(ellipse 70% 75% at 55% 50%, black 55%, transparent 100%);
	}
	.h-content {
		position: relative;
		z-index: 2;
		display: grid;
		justify-items: start;
		gap: clamp(1rem, 2.4vh, 1.7rem);
	}
	.h-title {
		font-size: clamp(2.8rem, min(6vw, 10.5vh), 6.6rem);
		max-width: 11ch;
		line-height: 0.95;
	}
	.h-title :global(.line) {
		padding-bottom: 0.1em;
	}
	.h-sub {
		max-width: 46ch;
		color: var(--color-muted);
		font-size: clamp(1rem, 1.2vw, 1.12rem);
		line-height: 1.65;
	}
	.h-actions {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
	}
	.h-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.6rem;
		margin-top: 1rem;
		font-size: 0.68rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--color-muted);
	}
	.h-meta li::before {
		content: '◆ ';
		color: var(--color-gold);
		font-size: 0.55rem;
	}
	.h-scroll {
		position: absolute;
		bottom: 2rem;
		left: 50%;
		translate: -50% 0;
		display: grid;
		justify-items: center;
		gap: 0.6rem;
		font-size: 0.65rem;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--color-muted);
		z-index: 2;
	}
	.h-scroll i {
		width: 1px;
		height: 48px;
		background: linear-gradient(var(--color-gold), transparent);
		animation: drip 2s ease-in-out infinite;
		transform-origin: top;
	}
	@keyframes drip {
		0% {
			transform: scaleY(0);
		}
		50% {
			transform: scaleY(1);
		}
		100% {
			transform: scaleY(1);
			opacity: 0;
		}
	}
	.h-flash {
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse at 70% 45%, rgb(255 241 207 / 0.9), transparent 60%);
		opacity: 0;
		pointer-events: none;
		z-index: 1;
		mix-blend-mode: screen;
	}
	.h-fade {
		position: absolute;
		inset: 0;
		background: var(--color-ink);
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		z-index: 3;
	}
	@media (max-width: 899px) {
		.hero {
			align-items: end;
			padding-bottom: 6rem;
		}
		.h-3d {
			top: 4%;
			bottom: auto;
			left: 0;
			right: 0;
			width: 100%;
			height: 52%;
		}
		.h-title {
			font-size: clamp(2.6rem, 11vw, 3.6rem);
		}
		.h-meta,
		.h-scroll {
			display: none;
		}
		/* En móvil el 3D queda de fondo, tenue, para no competir con el título */
		.h-3d :global(.scene.ready) {
			opacity: 0.38;
		}
	}
</style>
