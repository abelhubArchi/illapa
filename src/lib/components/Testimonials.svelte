<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, setupGsap, MQ } from '#lib/motion.ts';
	import { scenarios as testimonials } from '#lib/site.ts';

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);

		// Escritorio: tarjetas que se apilan unas sobre otras mientras la sección está fijada
		mm.add(MQ.desktop, () => {
			const cards = gsap.utils.toArray<HTMLElement>('.t-card');
			gsap.set(cards.slice(1), { yPercent: 120, rotation: 4 });
			const tl = gsap.timeline({
				scrollTrigger: { trigger: root, start: 'top top', end: `+=${(cards.length - 1) * 90}%`, pin: true, scrub: 1 }
			});
			cards.slice(1).forEach((card, i) => {
				tl.to(card, { yPercent: 0, rotation: 0, duration: 1, ease: 'power2.out' }, i)
					.to(cards[i], { scale: 0.9, yPercent: -6, autoAlpha: 0.35, filter: 'blur(3px)', duration: 1 }, i)
					.to('.t-count b', { textContent: i + 2, snap: { textContent: 1 }, duration: 0.2 }, i + 0.5);
			});
		});

		mm.add(MQ.mobile, () => {
			gsap.utils.toArray<HTMLElement>('.t-card').forEach((c) =>
				gsap.from(c, { y: 60, autoAlpha: 0, scrollTrigger: { trigger: c, start: 'top 88%' } })
			);
		});

		return () => mm.revert();
	});
</script>

<section class="testimonials" bind:this={root} aria-labelledby="t-title">
	<div class="wrap t-grid">
		<div class="t-head">
			<p class="eyebrow">Antes y después</p>
			<h2 id="t-title" class="display" data-scramble>Así cambia<br />tu <span class="grad-text">día a día.</span></h2>
			<p class="t-note">Escenarios de ejemplo de lo que resuelve un sistema Illapa.</p>
			<p class="t-count mono" aria-hidden="true"><b>1</b> / {testimonials.length}</p>
		</div>
		<div class="t-stack">
			{#each testimonials as t, i}
				<figure class="t-card" style="z-index:{i + 1}">
					<figcaption class="t-rubro mono">{t.rubro}</figcaption>
					<div class="t-ba">
						<p class="t-before"><b class="mono">Antes</b>{t.before}</p>
						<p class="t-after display"><b class="mono">Con Illapa ϟ</b>{t.after}</p>
					</div>
				</figure>
			{/each}
		</div>
	</div>
</section>

<style>
	.t-note {
		color: var(--color-muted);
		font-size: 0.9rem;
		max-width: 30ch;
	}
	.t-rubro {
		font-size: 0.75rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-gold);
	}
	.t-ba {
		display: grid;
		gap: 1.6rem;
		margin-top: 1.4rem;
	}
	.t-ba b {
		display: block;
		font-size: 0.65rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		font-weight: 400;
		margin-bottom: 0.5rem;
		color: var(--color-muted);
	}
	.t-before {
		color: var(--color-muted);
		text-decoration: line-through;
		text-decoration-color: rgb(255 61 113 / 0.5);
		line-height: 1.55;
	}
	.t-after {
		font-size: clamp(1.4rem, 2.2vw, 2rem);
		line-height: 1.2;
	}
	.t-after b {
		color: var(--color-champagne);
	}
	.testimonials {
		min-height: 100svh;
		display: grid;
		align-items: center;
		overflow: hidden;
		padding-block: 4rem;
	}
	.t-grid {
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		gap: 4rem;
		align-items: center;
	}
	.t-head {
		display: grid;
		gap: 1.4rem;
	}
	h2 {
		font-size: clamp(2.6rem, 4.8vw, 4.8rem);
	}
	.t-count {
		color: var(--color-muted);
		font-size: 0.85rem;
		letter-spacing: 0.2em;
	}
	.t-count b {
		color: var(--color-champagne);
		font-weight: 400;
	}
	.t-stack {
		display: grid;
	}
	.t-card {
		grid-area: 1 / 1;
		position: relative;
		border-radius: 32px;
		padding: clamp(2rem, 4vw, 3.5rem);
		display: grid;
		gap: 2rem;
		border: 1px solid rgb(201 163 90 / 0.25);
		background:
			radial-gradient(ellipse at 0% 0%, rgb(201 163 90 / 0.14), transparent 55%),
			linear-gradient(160deg, #15130f, #0c0b09);
		box-shadow: 0 40px 100px -40px rgb(0 0 0 / 0.9);
		transform-origin: 50% 0%;
	}
	figcaption {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	@media (max-width: 899px), (prefers-reduced-motion: reduce) {
		.t-grid {
			grid-template-columns: 1fr;
		}
		.t-stack {
			gap: 1.2rem;
		}
		.t-card {
			grid-area: auto;
		}
		.t-count {
			display: none;
		}
	}
</style>
