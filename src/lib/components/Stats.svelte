<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, setupGsap, MQ } from '#lib/motion.ts';
	import { stats } from '#lib/site.ts';
	import { rubros } from '#lib/rubros.ts';
	const brands = rubros.map((r) => r.name);

	let root: HTMLElement;

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		mm.add(MQ.motion, () => {
			gsap.from('.stat', { y: 60, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.stats', start: 'top 80%' } });
			gsap.utils.toArray<HTMLElement>('.num[data-to]').forEach((el) => {
				gsap.from(el, { textContent: 0, snap: { textContent: 1 }, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
			});
			// Las dos filas de marcas se desplazan en sentidos opuestos con el scroll
			gsap.fromTo('.row-a', { xPercent: 0 }, { xPercent: -20, ease: 'none', scrollTrigger: { trigger: '.brands', start: 'top bottom', end: 'bottom top', scrub: true } });
			gsap.fromTo('.row-b', { xPercent: -20 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.brands', start: 'top bottom', end: 'bottom top', scrub: true } });
			gsap.from('.tender > *', { y: 40, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.tender', start: 'top 80%' } });
		});
		return () => mm.revert();
	});
</script>

<section class="numbers" bind:this={root} aria-label="Cifras y alianzas">
	<div class="wrap">
		<ul class="stats">
			{#each stats as s}
				<li class="stat">
					<strong class="display">
						<span class="num" data-to={s.value}>{s.value}</span><span class="suf">{s.suffix}</span>
					</strong>
					<span>{s.label}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="brands" aria-label="Rubros que atendemos">
		<p class="wrap eyebrow">Rubros que sistematizamos</p>
		{#each ['row-a', 'row-b'] as row}
			<div class="row {row}">
				{#each [...brands, ...brands, ...brands] as b}<span class="brand display">{b} <i aria-hidden="true">ϟ</i></span>{/each}
			</div>
		{/each}
	</div>

	<div class="wrap">
		<div class="tender glass" data-mask="inset">
			<p class="eyebrow">Sector público y privado</p>
			<h2 class="display" data-scramble>Listos para tu próxima <span class="grad-text">licitación.</span></h2>
			<p>
				Participamos en licitaciones, invitaciones y contrataciones directas, nacionales e internacionales, de forma individual o en
				consorcio. También ofrecemos leasing de equipos y licencias, representación de marcas y franquicias.
			</p>
			<a href="/#contacto" class="btn btn-ghost">Invítanos a cotizar →</a>
		</div>
	</div>
</section>

<style>
	.numbers {
		padding-block: 4rem 8rem;
		overflow: hidden;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 6rem;
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border-top: 1px solid rgb(255 255 255 / 0.08);
	}
	.stat {
		display: grid;
		gap: 0.6rem;
		padding: 2.5rem 1.5rem 0 0;
	}
	.stat strong {
		font-size: clamp(3rem, 6vw, 6rem);
		line-height: 1;
	}
	.suf {
		color: var(--color-champagne);
	}
	.ph {
		color: var(--color-muted);
	}
	.stat > span {
		color: var(--color-muted);
		font-size: 0.95rem;
	}
	.brands {
		display: grid;
		min-width: 0;
		overflow: hidden;
		gap: 1.5rem;
	}
	.row {
		display: flex;
		gap: 4rem;
		white-space: nowrap;
		width: max-content;
	}
	.brand {
		font-size: clamp(1.6rem, 3vw, 2.6rem);
		color: transparent;
		-webkit-text-stroke: 1px rgb(244 239 230 / 0.25);
		transition: color 0.3s;
	}
	.brand:hover {
		color: var(--color-text);
	}
	.tender {
		border-radius: 32px;
		padding: clamp(2rem, 5vw, 4.5rem);
		display: grid;
		gap: 1.3rem;
		justify-items: start;
		background:
			radial-gradient(ellipse at 100% 0%, rgb(122 90 46 / 0.25), transparent 50%),
			linear-gradient(160deg, rgb(255 255 255 / 0.05), rgb(255 255 255 / 0.01));
	}
	.tender h2 {
		font-size: clamp(2rem, 4vw, 3.6rem);
		max-width: 18ch;
	}
	.tender p:not(.eyebrow) {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 64ch;
	}
	@media (max-width: 899px) {
		.stats {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
