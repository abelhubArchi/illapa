<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, ScrollTrigger, setupGsap, MQ } from '#lib/motion.ts';
	import { faqs } from '#lib/site.ts';

	let root: HTMLElement;
	let open = $state<number | null>(0);
	let reduce = false;

	function toggle(i: number) {
		const prev = open;
		open = open === i ? null : i;
		const panels = root.querySelectorAll<HTMLElement>('.q-panel');
		const dur = reduce ? 0 : 0.6;
		if (prev !== null) gsap.to(panels[prev], { height: 0, duration: dur, ease: 'power3.inOut' });
		if (open !== null)
			gsap.fromTo(panels[open], { height: 0 }, { height: 'auto', duration: dur, ease: 'power3.inOut', onComplete: () => ScrollTrigger.refresh() });
		else gsap.delayedCall(dur, () => ScrollTrigger.refresh());
	}

	onMount(() => {
		setupGsap();
		reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const mm = gsap.matchMedia(root);
		mm.add(MQ.motion, () => {
			gsap.from('.q-item', { y: 40, autoAlpha: 0, stagger: 0.08, scrollTrigger: { trigger: '.q-list', start: 'top 85%' } });
		});
		return () => mm.revert();
	});
</script>

<section id="preguntas" class="faq" bind:this={root} aria-labelledby="q-title">
	<div class="wrap q-grid">
		<div class="q-head">
			<p class="eyebrow">Preguntas frecuentes</p>
			<h2 id="q-title" class="display" data-scramble>Respuestas <span class="grad-text">claras.</span></h2>
			<p class="lead">¿No encuentras lo que buscas? <a href="#contacto">Escríbenos</a> y te respondemos el mismo día.</p>
		</div>
		<ul class="q-list">
			{#each faqs as f, i}
				<li class="q-item" class:open={open === i}>
					<h3>
						<button aria-expanded={open === i} aria-controls="faq-{i}" id="faq-btn-{i}" onclick={() => toggle(i)}>
							<span class="display">{f.q}</span>
							<i aria-hidden="true"></i>
						</button>
					</h3>
					<div class="q-panel" id="faq-{i}" role="region" aria-labelledby="faq-btn-{i}" style:height={i === 0 ? 'auto' : '0px'}>
						<p>{f.a}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.faq {
		padding-block: clamp(6rem, 14vh, 10rem);
	}
	.q-grid {
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		gap: 4rem;
		align-items: start;
	}
	.q-head {
		display: grid;
		gap: 1.4rem;
		position: sticky;
		top: 20vh;
	}
	h2 {
		font-size: clamp(2.6rem, 4.8vw, 4.8rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
	}
	.lead a {
		color: var(--color-champagne);
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.q-item {
		border-bottom: 1px solid rgb(255 255 255 / 0.08);
	}
	button {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		padding: 1.7rem 0;
		text-align: left;
		cursor: pointer;
	}
	button span {
		font-size: clamp(1.3rem, 2vw, 1.75rem);
		transition: color 0.3s;
	}
	button:hover span,
	.open button span {
		color: var(--color-champagne);
	}
	button i {
		position: relative;
		flex-shrink: 0;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		border: 1px solid rgb(201 163 90 / 0.4);
		transition:
			transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
			background 0.3s;
	}
	button i::before,
	button i::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		width: 12px;
		height: 1px;
		background: var(--color-champagne);
		translate: -50% -50%;
	}
	button i::after {
		rotate: 90deg;
	}
	.open button i {
		transform: rotate(135deg);
		background: rgb(201 163 90 / 0.15);
	}
	.q-panel {
		overflow: hidden;
	}
	.q-panel p {
		color: var(--color-muted);
		line-height: 1.7;
		padding-bottom: 1.8rem;
		max-width: 62ch;
	}
	@media (max-width: 899px) {
		.q-grid {
			grid-template-columns: 1fr;
		}
		.q-head {
			position: static;
		}
	}
</style>
