<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, setupGsap, MQ } from '#lib/motion.ts';

	let root: HTMLElement;

	// Red neuronal: capas de nodos
	const xs = [70, 200, 330, 450];
	const counts = [4, 6, 6, 3];
	const layers = counts.map((n, li) =>
		Array.from({ length: n }, (_, i) => ({ x: xs[li], y: 200 + (i - (n - 1) / 2) * 56 }))
	);
	const links = layers.slice(0, -1).flatMap((layer, li) =>
		layer.flatMap((a) => layers[li + 1].map((b) => ({ li, d: `M${a.x} ${a.y} C${(a.x + b.x) / 2} ${a.y} ${(a.x + b.x) / 2} ${b.y} ${b.x} ${b.y}` })))
	);
	const bars = [38, 52, 46, 64, 58, 76, 70, 88];
	const spark = 'M0 50 L20 44 L40 47 L60 36 L80 38 L100 26 L120 30 L140 18 L160 20 L180 8';

	const capabilities = [
		['Business Intelligence', 'Dashboards, KPI e informes que se actualizan solos.'],
		['Machine learning', 'Modelos que predicen demanda, fraude o abandono.'],
		['IA generativa y agentes', 'Asistentes, chatbots y automatización de procesos.'],
		['Ingeniería de datos', 'Data warehouses, data lakes y pipelines ETL/ELT.']
	];

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		mm.add(MQ.motion, () => {
			// Textos
			gsap.from('.d-text > *', { y: 40, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.d-text', start: 'top 80%' } });
			gsap.from('.cap', { y: 30, autoAlpha: 0, stagger: 0.12, scrollTrigger: { trigger: '.caps', start: 'top 85%' } });

			// La red se dibuja con el scroll, capa por capa
			const tl = gsap.timeline({ scrollTrigger: { trigger: '.d-viz', start: 'top 75%', end: 'center 40%', scrub: 1 } });
			counts.forEach((_, li) => {
				tl.from(`.node.l${li}`, { scale: 0, transformOrigin: 'center', stagger: 0.04, duration: 0.4, ease: 'back.out(3)' }, li * 0.6);
				if (li < counts.length - 1) tl.from(`.link.l${li}`, { drawSVG: '0%', stagger: 0.005, duration: 0.6 }, li * 0.6 + 0.2);
			});

			// Panel con parallax propio y elementos que crecen
			gsap.fromTo('.dash', { yPercent: 40 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
			gsap.fromTo('.d-viz svg', { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
			const dashTl = gsap.timeline({ scrollTrigger: { trigger: '.dash', start: 'top 85%' } });
			dashTl
				.from('.bar', { scaleY: 0, transformOrigin: 'bottom', stagger: 0.06, duration: 0.8, ease: 'power3.out' })
				.from('.spark', { drawSVG: '0%', duration: 1.4, ease: 'power2.inOut' }, 0.2)
				.from('.kpi-n', { textContent: 0, snap: { textContent: 1 }, duration: 1.6, ease: 'power2.out' }, 0);
		});
		return () => mm.revert();
	});
</script>

<section id="datos" class="data" data-mask="circle" bind:this={root} aria-labelledby="d-title">
	<div class="wrap d-grid">
		<div class="d-text">
			<p class="eyebrow">Datos e inteligencia artificial</p>
			<h2 id="d-title" class="display" data-scramble>Tus datos,<br />convertidos en <span class="grad-text">decisiones.</span></h2>
			<p class="lead">
				Recolectamos, limpiamos, integramos y analizamos tu información para predecir, automatizar y decidir mejor. Desde el tablero de
				control hasta la IA generativa.
			</p>
			<ul class="caps">
				{#each capabilities as [t, d]}
					<li class="cap"><strong class="display">{t}</strong><span>{d}</span></li>
				{/each}
			</ul>
		</div>

		<div class="d-viz" aria-hidden="true">
			<div class="stream">
				{#each Array(14) as _, i}<i style="--i:{i}"></i>{/each}
			</div>
			<svg viewBox="0 0 520 400">
				<defs>
					<linearGradient id="lg" x1="0" x2="1">
						<stop offset="0" stop-color="#c9a35a" /><stop offset="0.5" stop-color="#f1d9a0" /><stop offset="1" stop-color="#7a5a2e" />
					</linearGradient>
					<radialGradient id="ng">
						<stop offset="0" stop-color="#f4efe6" /><stop offset="0.4" stop-color="#f1d9a0" /><stop offset="1" stop-color="#f1d9a0" stop-opacity="0" />
					</radialGradient>
				</defs>
				{#each links as l}<path class="link l{l.li}" d={l.d} />{/each}
				{#each layers as layer, li}
					{#each layer as n}
						<g class="node l{li}">
							<circle cx={n.x} cy={n.y} r="16" fill="url(#ng)" opacity="0.35" />
							<circle cx={n.x} cy={n.y} r="6" class="core" />
						</g>
					{/each}
				{/each}
			</svg>

			<div class="dash glass">
				<div class="dash-head mono"><span>Panel de ventas</span><em>EJEMPLO</em></div>
				<div class="bars">
					{#each bars as b}<i class="bar" style="height:{b}%"></i>{/each}
				</div>
				<div class="kpi">
					<div>
						<small class="mono">Precisión del modelo</small>
						<strong class="display"><span class="kpi-n">94</span>%</strong>
					</div>
					<svg viewBox="0 0 180 56"><path class="spark" d={spark} /></svg>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.data {
		position: relative;
		padding-block: clamp(6rem, 14vh, 10rem);
		overflow: hidden;
	}
	.d-grid {
		display: grid;
		grid-template-columns: 1fr 1.1fr;
		gap: 4rem;
		align-items: center;
	}
	.d-text {
		display: grid;
		gap: 1.4rem;
	}
	h2 {
		font-size: clamp(2.4rem, 4.6vw, 4.6rem);
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 50ch;
	}
	.caps {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.4rem 2rem;
		margin-top: 1rem;
	}
	.cap {
		display: grid;
		gap: 0.3rem;
		padding-top: 1rem;
		border-top: 1px solid rgb(255 255 255 / 0.1);
	}
	.cap strong {
		font-size: 1.05rem;
	}
	.cap span {
		color: var(--color-muted);
		font-size: 0.9rem;
		line-height: 1.5;
	}
	.d-viz {
		position: relative;
	}
	.d-viz svg {
		width: 100%;
		overflow: visible;
	}
	.link {
		fill: none;
		stroke: url(#lg);
		stroke-width: 0.8;
		opacity: 0.45;
	}
	.core {
		fill: #f4efe6;
		filter: drop-shadow(0 0 6px #f1d9a0);
	}
	.stream {
		position: absolute;
		left: -8%;
		top: 30%;
		width: 22%;
		height: 40%;
	}
	.stream i {
		position: absolute;
		left: 0;
		top: calc(var(--i) * 7%);
		width: 6px;
		height: 2px;
		border-radius: 2px;
		background: var(--color-champagne);
		box-shadow: 0 0 8px var(--color-champagne);
		animation: flow 2.4s linear infinite;
		animation-delay: calc(var(--i) * -0.37s);
		opacity: 0;
	}
	@keyframes flow {
		0% {
			transform: translateX(0);
			opacity: 0;
		}
		20% {
			opacity: 1;
		}
		100% {
			transform: translateX(160px);
			opacity: 0;
		}
	}
	.dash {
		position: absolute;
		right: -2%;
		bottom: -12%;
		width: min(300px, 62%);
		padding: 1.2rem;
		border-radius: 20px;
		display: grid;
		gap: 1rem;
		box-shadow: 0 40px 80px -30px rgb(0 0 0 / 0.8);
	}
	.dash-head {
		display: flex;
		justify-content: space-between;
		font-size: 0.7rem;
		color: var(--color-muted);
	}
	.dash-head em {
		font-style: normal;
		color: var(--color-champagne);
		letter-spacing: 0.15em;
	}
	.bars {
		display: flex;
		align-items: flex-end;
		gap: 6px;
		height: 80px;
	}
	.bar {
		flex: 1;
		border-radius: 4px 4px 1px 1px;
		background: linear-gradient(180deg, var(--color-champagne), var(--color-gold));
	}
	.kpi {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
	}
	.kpi small {
		font-size: 0.65rem;
		color: var(--color-muted);
	}
	.kpi strong {
		display: block;
		font-size: 2rem;
	}
	.kpi svg {
		width: 50%;
	}
	.spark {
		fill: none;
		stroke: var(--color-champagne);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	@media (max-width: 899px) {
		.d-grid {
			grid-template-columns: 1fr;
		}
		.caps {
			grid-template-columns: 1fr;
		}
		.d-viz {
			margin-bottom: 4rem;
		}
	}
</style>
