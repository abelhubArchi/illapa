<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, SplitText, setupGsap, MQ, fixSplitGradient } from '#lib/motion.ts';

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		let split: SplitText | undefined;
		mm.add(MQ.motion, () => {
			split = SplitText.create('.m-text', { type: 'words' });
			fixSplitGradient(root.querySelector('.m-text')!);
			const tl = gsap.timeline({
				scrollTrigger: { trigger: root, start: 'top top', end: '+=160%', pin: true, scrub: 0.6 }
			});
			tl.fromTo(split.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none' })
				.fromTo('.m-glow', { scale: 0.5, autoAlpha: 0 }, { scale: 1.3, autoAlpha: 1, ease: 'none', duration: split.words.length * 0.1 }, 0)
				.from('.m-meta > *', { y: 20, autoAlpha: 0, stagger: 0.2 }, '-=0.6');
		});
		return () => {
			mm.revert();
			split?.revert();
		};
	});
</script>

<section class="manifesto" bind:this={root} aria-labelledby="m-title">
	<div class="m-glow" aria-hidden="true"></div>
	<div class="wrap">
		<p class="eyebrow">Quiénes somos · Illapa Tech</p>
		<h2 id="m-title" class="display m-text">
			Como el rayo de Illapa, llevamos orden y energía a cada negocio: lo sistematizamos, lo equipamos, lo protegemos y lo hacemos crecer. <span class="grad-text">Todo en un solo lugar.</span>
		</h2>
		<div class="m-meta mono">
			<span>Inventarios · Software · Equipos · Nube</span>
			<span>Datos e IA · Ciberseguridad · Soporte · Formación</span>
		</div>
	</div>
</section>

<style>
	.manifesto {
		position: relative;
		min-height: 100svh;
		display: grid;
		align-items: center;
		overflow: hidden;
	}
	.m-glow {
		position: absolute;
		width: 60vw;
		height: 60vw;
		left: 20vw;
		top: 50%;
		translate: 0 -50%;
		background: radial-gradient(circle, rgb(201 163 90 / 0.18), transparent 60%);
		filter: blur(40px);
		pointer-events: none;
	}
	.wrap {
		position: relative;
		display: grid;
		gap: 2.5rem;
	}
	.m-text {
		font-size: clamp(2rem, 5.2vw, 5rem);
		line-height: 1.05;
		max-width: 24ch;
	}
	.m-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 3rem;
		font-size: 0.8rem;
		color: var(--color-muted);
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}
</style>
