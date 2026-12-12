<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, setupGsap, MQ } from '#lib/motion.ts';
	import { catalog } from '#lib/site.ts';

	let root: HTMLElement;

	// De abajo hacia arriba
	const parts = [
		{ id: 'chasis', label: 'Chasis', note: 'Equipos nuevos, usados y reacondicionados' },
		{ id: 'bateria', label: 'Energía', note: 'Baterías, UPS y estabilizadores' },
		{ id: 'placa', label: 'Componentes', note: 'Repuestos, memorias y almacenamiento' },
		{ id: 'teclado', label: 'Periféricos', note: 'Teclados, POS, lectores y accesorios' },
		{ id: 'pantalla', label: 'Pantalla', note: 'Monitores, tablets y dispositivos inteligentes' }
	];

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);

		mm.add(MQ.desktop, () => {
			const plates = gsap.utils.toArray<HTMLElement>('.plate');
			gsap.set(plates, { z: (i) => i * 6 });

			const tl = gsap.timeline({
				scrollTrigger: { trigger: root, start: 'top top', end: '+=260%', pin: true, scrub: 1 }
			});

			tl.from('.e-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.6 })
				// 1) El equipo gira a vista isométrica
				.fromTo('.stack', { rotationX: 0, rotationZ: 0, scale: 0.8 }, { rotationX: 58, rotationZ: -38, scale: 1, duration: 1.2, ease: 'power2.inOut' }, 0.2)
				// 2) Se desarma en capas
				.to(plates, { z: (i) => i * 70, duration: 1.4, ease: 'power2.inOut', stagger: 0.04 }, '>-0.1')
				.from('.e-label', { x: 40, autoAlpha: 0, stagger: 0.15, duration: 0.5 }, '<0.3')
				.to('.glow-line', { scaleX: 1, stagger: 0.15, duration: 0.5 }, '<')
				// 3) Pausa visual, se vuelve a armar y aparece el catálogo
				.to({}, { duration: 0.4 })
				.to(plates, { z: (i) => i * 6, duration: 1, ease: 'power2.inOut' })
				.to('.e-label', { autoAlpha: 0.25, duration: 0.4 }, '<')
				.to('.stack', { rotationZ: -20, scale: 0.85, duration: 1 }, '<')
				.from('.chip', { y: 30, autoAlpha: 0, scale: 0.8, stagger: 0.04, duration: 0.5 }, '<0.3');
		});

		// Móvil: sin fijar la sección; el equipo se desarma mientras pasa por pantalla
		mm.add(MQ.mobile, () => {
			const plates = gsap.utils.toArray<HTMLElement>('.plate');
			gsap.timeline({ scrollTrigger: { trigger: '.e-stage', start: 'top 85%', end: 'bottom 20%', scrub: 1 } })
				.fromTo('.stack', { rotationX: 0, rotationZ: 0 }, { rotationX: 58, rotationZ: -38, duration: 1 })
				.fromTo(plates, { z: (i) => i * 6 }, { z: (i) => i * 40, duration: 1.2 }, '<0.3');
			gsap.from('.e-head > *', { y: 30, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.e-head', start: 'top 85%' } });
		});

		return () => mm.revert();
	});
</script>

<section id="tienda" class="exploded" bind:this={root} aria-labelledby="e-title">
	<div class="wrap e-grid">
		<div class="e-head">
			<p class="eyebrow">Tienda y comercio exterior</p>
			<h2 id="e-title" class="display" data-scramble>Toda la tecnología,<br /><span class="grad-text">pieza por pieza.</span></h2>
			<p class="lead">
				Importamos, distribuimos y vendemos al por mayor y menor, en tienda física y en línea. Con garantía, servicio posventa, venta a
				plazos y programas de recompra, permuta y reciclaje.
			</p>
			<ul class="chips" aria-label="Categorías del catálogo">
				{#each catalog as c}<li class="chip mono">{c}</li>{/each}
			</ul>
		</div>

		<div class="e-stage" aria-hidden="true">
			<div class="stack">
				{#each parts as p}
					<div class="plate p-{p.id}">
						{#if p.id === 'placa'}
							<i class="cpu"></i><i class="ram"></i><i class="ram r2"></i><i class="ssd"></i>
						{:else if p.id === 'bateria'}
							<i class="cell"></i><i class="cell"></i><i class="cell"></i>
						{:else if p.id === 'pantalla'}
							<i class="ui"></i>
						{/if}
					</div>
				{/each}
			</div>
			<ol class="labels">
				{#each [...parts].reverse() as p}
					<li class="e-label">
						<span class="glow-line"></span>
						<strong class="display">{p.label}</strong>
						<small>{p.note}</small>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<style>
	.exploded {
		position: relative;
		min-height: 100svh;
		display: grid;
		align-items: center;
		overflow: hidden;
		background: radial-gradient(ellipse at 70% 50%, rgb(201 163 90 / 0.12), transparent 60%);
	}
	.e-grid {
		display: grid;
		grid-template-columns: 1fr 1.2fr;
		align-items: center;
		gap: 3rem;
	}
	.e-head {
		display: grid;
		gap: 1.4rem;
		position: relative;
		z-index: 2;
	}
	h2 {
		font-size: clamp(2.4rem, 4.6vw, 4.6rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 48ch;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}
	.chip {
		font-size: 0.72rem;
		padding: 0.45rem 0.8rem;
		border-radius: 999px;
		border: 1px solid rgb(255 255 255 / 0.12);
		background: rgb(255 255 255 / 0.03);
	}
	.e-stage {
		position: relative;
		height: min(70vh, 620px);
		display: grid;
		place-items: center;
		perspective: 1600px;
	}
	.stack {
		position: relative;
		width: min(400px, 60vw);
		margin-right: clamp(0px, 14vw, 220px);
		aspect-ratio: 3 / 2;
		transform-style: preserve-3d;
	}
	.plate {
		position: absolute;
		inset: 0;
		border-radius: 18px;
		border: 1px solid rgb(255 255 255 / 0.14);
		transform-style: preserve-3d;
		box-shadow: 0 40px 60px -20px rgb(0 0 0 / 0.7);
		will-change: transform;
	}
	.p-chasis {
		background: linear-gradient(135deg, #241f15, #100f0d);
	}
	.p-bateria {
		inset: 12%;
		background: rgb(11 16 32 / 0.85);
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8%;
		padding: 6%;
		border-color: rgb(241 217 160 / 0.4);
	}
	.cell {
		border-radius: 8px;
		background: linear-gradient(180deg, rgb(241 217 160 / 0.5), rgb(201 163 90 / 0.2));
		box-shadow: 0 0 20px rgb(241 217 160 / 0.4);
	}
	.p-placa {
		inset: 4%;
		background:
			repeating-linear-gradient(90deg, rgb(241 217 160 / 0.12) 0 1px, transparent 1px 22px),
			repeating-linear-gradient(0deg, rgb(241 217 160 / 0.12) 0 1px, transparent 1px 22px),
			#15120b;
		border-color: rgb(241 217 160 / 0.5);
	}
	.p-placa i {
		position: absolute;
		border-radius: 4px;
		border: 1px solid rgb(241 217 160 / 0.6);
		background: #1d190f;
	}
	.cpu {
		width: 24%;
		aspect-ratio: 1;
		left: 38%;
		top: 30%;
		box-shadow: 0 0 30px rgb(201 163 90 / 0.8);
		background: linear-gradient(135deg, #c9a35a, #7a5a2e) !important;
	}
	.ram {
		width: 6%;
		height: 60%;
		left: 12%;
		top: 20%;
	}
	.r2 {
		left: 20%;
	}
	.ssd {
		width: 22%;
		height: 12%;
		right: 10%;
		bottom: 14%;
	}
	.p-teclado {
		background:
			repeating-linear-gradient(90deg, transparent 0 4px, rgb(255 255 255 / 0.12) 4px 26px),
			repeating-linear-gradient(0deg, transparent 0 4px, rgb(255 255 255 / 0.06) 4px 24px),
			#17150f;
		background-clip: content-box;
		padding: 8% 6% 30%;
	}
	.p-pantalla {
		background: linear-gradient(140deg, rgb(201 163 90 / 0.35), rgb(122 90 46 / 0.25) 60%, rgb(241 217 160 / 0.3));
		border-color: rgb(255 255 255 / 0.3);
		backdrop-filter: blur(4px);
	}
	.ui {
		position: absolute;
		inset: 12%;
		border-radius: 10px;
		background:
			linear-gradient(rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.5)) 0 0 / 40% 6px no-repeat,
			linear-gradient(rgb(255 255 255 / 0.25), rgb(255 255 255 / 0.25)) 0 18px / 70% 4px no-repeat,
			linear-gradient(rgb(255 255 255 / 0.25), rgb(255 255 255 / 0.25)) 0 30px / 55% 4px no-repeat,
			linear-gradient(rgb(241 217 160 / 0.6), rgb(241 217 160 / 0.6)) 0 100% / 30% 30% no-repeat,
			linear-gradient(rgb(201 163 90 / 0.6), rgb(201 163 90 / 0.6)) 40% 100% / 25% 50% no-repeat,
			linear-gradient(rgb(122 90 46 / 0.6), rgb(122 90 46 / 0.6)) 80% 100% / 25% 70% no-repeat;
	}
	.labels {
		position: absolute;
		right: 0;
		top: 50%;
		translate: 0 -50%;
		display: grid;
		gap: 1.3rem;
		width: 210px;
	}
	.e-label {
		position: relative;
		display: grid;
		gap: 0.2rem;
		padding-left: 1rem;
		border-left: 1px solid rgb(241 217 160 / 0.5);
	}
	.glow-line {
		position: absolute;
		right: 100%;
		top: 0.7rem;
		width: 60px;
		height: 1px;
		background: linear-gradient(90deg, transparent, var(--color-champagne));
		transform-origin: right;
		transform: scaleX(0);
	}
	.e-label strong {
		font-size: 1.05rem;
	}
	.e-label small {
		color: var(--color-muted);
		font-size: 0.78rem;
		line-height: 1.4;
	}

	@media (max-width: 899px) {
		.e-grid {
			grid-template-columns: 1fr;
			gap: 1rem;
			padding-block: 5rem 3rem;
		}
		.e-stage {
			height: 46vh;
		}
		.stack {
			margin-right: 0;
		}
		.labels {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.stack {
			transform: rotateX(58deg) rotateZ(-38deg);
		}
		.plate:nth-child(2) {
			transform: translateZ(60px);
		}
		.plate:nth-child(3) {
			transform: translateZ(120px);
		}
		.plate:nth-child(4) {
			transform: translateZ(180px);
		}
		.plate:nth-child(5) {
			transform: translateZ(240px);
		}
		.labels {
			display: none;
		}
	}
</style>
