<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, ScrollTrigger, setupGsap, MQ } from '#lib/motion.ts';
	import { courses } from '#lib/site.ts';
	import { tilt } from '#lib/actions.ts';

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		mm.add(MQ.motion, () => {
			gsap.from('.f-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.f-head', start: 'top 80%' } });
			gsap.set('.course', { autoAlpha: 0, y: 80, rotationX: -25, transformPerspective: 900 });
			ScrollTrigger.batch('.course', {
				start: 'top 88%',
				onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, rotationX: 0, stagger: 0.12, duration: 1, ease: 'expo.out' })
			});
			// Parallax de fondo
			gsap.fromTo('.f-orb', { yPercent: -30 }, { yPercent: 30, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
		});
		return () => mm.revert();
	});
</script>

<section id="formacion" class="courses" data-mask="inset" bind:this={root} aria-labelledby="f-title">
	<div class="f-orb" aria-hidden="true"></div>
	<div class="wrap">
		<div class="f-head">
			<p class="eyebrow">Formación e innovación</p>
			<h2 id="f-title" class="display" data-scramble>Capacitamos a las personas<br />que <span class="grad-text">mueven tu tecnología.</span></h2>
			<p class="lead">
				Cursos, talleres, diplomados y certificaciones, presenciales o virtuales. Además investigamos, innovamos e incubamos startups
				junto a universidades y aliados.
			</p>
		</div>
		<div class="grid">
			{#each courses as c}
				<article class="course glass" use:tilt={8} data-cursor>
					<span class="tag mono">{c.tag}</span>
					<h3 class="display">{c.t}</h3>
					<p>{c.d}</p>
					<span class="arrow" aria-hidden="true">↗</span>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.courses {
		position: relative;
		padding-block: clamp(6rem, 14vh, 10rem);
		overflow: hidden;
	}
	.f-orb {
		position: absolute;
		width: 50vw;
		height: 50vw;
		right: -15vw;
		top: 10%;
		border-radius: 50%;
		background: radial-gradient(circle, rgb(122 90 46 / 0.25), transparent 65%);
		filter: blur(40px);
		pointer-events: none;
	}
	.f-head {
		display: grid;
		gap: 1.4rem;
		margin-bottom: 4rem;
	}
	h2 {
		font-size: clamp(2.4rem, 4.4vw, 4.4rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 60ch;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.2rem;
	}
	.course {
		position: relative;
		border-radius: 24px;
		padding: 2rem;
		min-height: 300px;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		background:
			radial-gradient(300px circle at var(--mx, 50%) var(--my, 0%), rgb(201 163 90 / 0.18), transparent 60%),
			linear-gradient(160deg, rgb(255 255 255 / 0.06), rgb(255 255 255 / 0.015));
	}
	.tag {
		align-self: flex-start;
		font-size: 0.7rem;
		padding: 0.35rem 0.7rem;
		border-radius: 999px;
		border: 1px solid rgb(241 217 160 / 0.4);
		color: var(--color-champagne);
	}
	h3 {
		font-size: 1.5rem;
		line-height: 1.1;
		margin-top: auto;
	}
	.course p {
		color: var(--color-muted);
		font-size: 0.92rem;
		line-height: 1.5;
	}
	.arrow {
		position: absolute;
		top: 1.6rem;
		right: 1.8rem;
		font-size: 1.3rem;
		color: var(--color-muted);
		transition:
			transform 0.4s,
			color 0.4s;
	}
	.course:hover .arrow {
		transform: translate(4px, -4px);
		color: var(--color-champagne);
	}
	@media (max-width: 1100px) {
		.grid {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 600px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.course {
			min-height: 220px;
		}
	}
</style>
