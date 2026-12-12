<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, setupGsap, MQ } from '#lib/motion.ts';
	import { steps } from '#lib/site.ts';

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		mm.add(MQ.motion, () => {
			gsap.from('.p-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.p-head', start: 'top 80%' } });
			// La línea crece con el scroll
			gsap.fromTo('.p-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.p-steps', start: 'top 60%', end: 'bottom 60%', scrub: true } });
			// Cada paso se enciende al llegar la línea
			gsap.utils.toArray<HTMLElement>('.p-step').forEach((el) => {
				gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 60%', toggleActions: 'play none none reverse' } })
					.to(el.querySelector('.dot'), { scale: 1.4, backgroundColor: '#f1d9a0', boxShadow: '0 0 24px #f1d9a0', duration: 0.4 })
					.from(el.querySelectorAll('.p-n, h3, p'), { x: 40, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0);
			});
		});
		return () => mm.revert();
	});
</script>

<section class="process" data-mask="diagonal" bind:this={root} aria-labelledby="p-title">
	<div class="wrap p-grid">
		<div class="p-head">
			<p class="eyebrow">Cómo trabajamos</p>
			<h2 id="p-title" class="display" data-scramble>Un método claro,<br /><span class="grad-text">de principio a fin.</span></h2>
			<p class="lead">Cada proyecto, ya sea una red, un ERP o un SOC, sigue el mismo camino probado. Sin sorpresas.</p>
		</div>
		<div class="p-steps">
			<div class="p-line" aria-hidden="true"><i></i></div>
			<ol class="p-list">
			{#each steps as s, i}
				<li class="p-step">
					<span class="dot" aria-hidden="true"></span>
					<span class="p-n mono">0{i + 1}</span>
					<h3 class="display">{s.t}</h3>
					<p>{s.d}</p>
				</li>
			{/each}
			</ol>
		</div>
	</div>
</section>

<style>
	.process {
		padding-block: clamp(6rem, 16vh, 12rem);
	}
	.p-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4rem;
		align-items: start;
	}
	.p-head {
		position: sticky;
		top: 25vh;
		display: grid;
		gap: 1.4rem;
	}
	h2 {
		font-size: clamp(2.4rem, 4.4vw, 4.4rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 44ch;
	}
	.p-steps {
		position: relative;
		padding-left: 3rem;
	}
	.p-list {
		display: grid;
		gap: 5rem;
	}
	.p-line {
		position: absolute;
		left: 7px;
		top: 0.5rem;
		bottom: 0.5rem;
		width: 1px;
		background: rgb(255 255 255 / 0.1);
	}
	.p-line i {
		display: block;
		height: 100%;
		background: linear-gradient(var(--color-gold), var(--color-champagne), var(--color-bronze));
		transform-origin: top;
	}
	.p-step {
		position: relative;
		display: grid;
		gap: 0.6rem;
	}
	.dot {
		position: absolute;
		left: calc(-3rem + 1px);
		top: 0.35rem;
		width: 13px;
		height: 13px;
		border-radius: 50%;
		background: var(--color-surface-2);
		border: 1px solid rgb(241 217 160 / 0.6);
	}
	.p-n {
		color: var(--color-champagne);
		font-size: 0.8rem;
	}
	h3 {
		font-size: clamp(1.6rem, 2.4vw, 2.2rem);
	}
	.p-step p {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 42ch;
	}
	@media (max-width: 899px) {
		.p-grid {
			grid-template-columns: 1fr;
		}
		.p-head {
			position: static;
		}
	}
</style>
