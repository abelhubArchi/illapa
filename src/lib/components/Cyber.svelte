<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, setupGsap, MQ } from '#lib/motion.ts';

	let root: HTMLElement;
	let blocked = $state(0);

	// Ataques que llegan desde el exterior y se detienen en el perímetro (r = 110)
	const attacks = Array.from({ length: 10 }, (_, i) => {
		const a = (i / 10) * Math.PI * 2 + 0.3;
		const r1 = 245, r2 = 112;
		return {
			x1: 250 + Math.cos(a) * r1,
			y1: 250 + Math.sin(a) * r1,
			x2: 250 + Math.cos(a) * r2,
			y2: 250 + Math.sin(a) * r2
		};
	});
	// Nodos de la red protegida (distribución determinista)
	const nodes = Array.from({ length: 22 }, (_, i) => {
		const a = i * 2.399963;
		const r = 140 + ((i * 37) % 90);
		return { x: 250 + Math.cos(a) * r, y: 250 + Math.sin(a) * r };
	});

	const services = [
		['SOC 24/7', 'Monitoreo continuo, threat hunting y respuesta gestionada (MDR · EDR · XDR).'],
		['Hacking ético', 'Pentesting, red, blue y purple team, siempre con autorización escrita.'],
		['Zero trust', 'Firewalls, SIEM, SOAR, MFA, cifrado y segmentación de redes.'],
		['Forense digital', 'Evidencia, cadena de custodia, análisis de malware y peritajes.'],
		['Cumplimiento', 'Políticas, protección de datos y estándares internacionales.'],
		['Seguridad OT', 'Protección de sistemas industriales e infraestructuras críticas.']
	];

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		const counter = { v: 0 };

		mm.add({ desktop: '(min-width: 1100px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 1099px) and (prefers-reduced-motion: no-preference)' }, (c) => {
			const { desktop } = c.conditions as { desktop: boolean };
			const tl = gsap.timeline({
				scrollTrigger: desktop
					? { trigger: root, start: 'top top', end: '+=220%', pin: true, scrub: 1 }
					: { trigger: '.c-viz', start: 'top 80%', end: 'bottom 30%', scrub: 1 }
			});
			tl.from('.c-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.5 })
				.from('.ring', { scale: 0, svgOrigin: '250 250', stagger: 0.08, duration: 0.6 }, 0)
				.from('.shield', { drawSVG: '0%', duration: 1 }, 0.2)
				.from('.check', { drawSVG: '0%', duration: 0.4 }, '>')
				.from('.net', { scale: 0, autoAlpha: 0, transformOrigin: 'center', stagger: 0.02, duration: 0.3 }, 0.3);

			// Oleada de ataques: cada línea roja avanza y se bloquea en el perímetro
			attacks.forEach((_, i) => {
				const at = 1 + i * 0.22;
				tl.fromTo(`.atk-${i}`, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 0.35, ease: 'none' }, at)
					.to(`.atk-${i}`, { drawSVG: '100% 100%', duration: 0.25, ease: 'none' }, at + 0.35)
					.fromTo(`.burst-${i}`, { scale: 0, autoAlpha: 1 }, { scale: 3, autoAlpha: 0, transformOrigin: 'center', duration: 0.4 }, at + 0.33);
			});
			tl.to(counter, { v: 1248, duration: 2.4, ease: 'none', onUpdate: () => (blocked = Math.round(counter.v)) }, 1)
				.from('.c-item', { x: 40, autoAlpha: 0, stagger: 0.12, duration: 0.4 }, 1.2);
		});

		mm.add(MQ.reduce, () => {
			blocked = 1248;
		});

		return () => mm.revert();
	});
</script>

<section id="ciberseguridad" class="cyber" bind:this={root} aria-labelledby="c-title">
	<div class="c-bg" aria-hidden="true"></div>
	<div class="wrap c-grid">
		<div class="c-head">
			<p class="eyebrow">Ciberseguridad</p>
			<h2 id="c-title" class="display" data-scramble>Mientras duermes,<br /><span class="red">nosotros vigilamos.</span></h2>
			<p class="lead">Detectamos, contenemos y respondemos a las amenazas antes de que toquen tu negocio. Día y noche, los 365 días del año.</p>
			<div class="status mono"><i></i> SOC 24/7 · ACTIVO</div>
		</div>

		<div class="c-viz" aria-hidden="true">
			<div class="radar"></div>
			<svg viewBox="0 0 500 500">
				<defs>
					<linearGradient id="atk" x1="0" x2="1"><stop offset="0" stop-color="#ff3d71" stop-opacity="0" /><stop offset="1" stop-color="#ff3d71" /></linearGradient>
				</defs>
				{#each [230, 180, 130] as r}<circle class="ring" cx="250" cy="250" {r} />{/each}
				{#each nodes as n}<circle class="net" cx={n.x} cy={n.y} r="2.5" />{/each}
				{#each attacks as a, i}
					<line class="atk atk-{i}" x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} />
					<circle class="burst burst-{i}" cx={a.x2} cy={a.y2} r="6" />
				{/each}
				<circle cx="250" cy="250" r="110" class="perimeter" />
				<path class="shield" d="M250 172l62 22v46c0 40-27 72-62 88-35-16-62-48-62-88v-46z" />
				<path class="check" d="M225 250l18 18 34-38" />
			</svg>
			<div class="counter">
				<strong class="display">{blocked.toLocaleString('es-BO')}</strong>
				<span class="mono">amenazas bloqueadas · simulación ilustrativa</span>
			</div>
		</div>

		<ul class="c-list">
			{#each services as [t, d]}
				<li class="c-item"><strong class="display">{t}</strong><span>{d}</span></li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.cyber {
		position: relative;
		min-height: 100svh;
		display: grid;
		align-items: center;
		overflow: hidden;
		background: #050505;
		padding-block: 4rem;
	}
	.c-bg {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse at 50% 50%, rgb(255 61 113 / 0.12), transparent 55%),
			radial-gradient(ellipse at 80% 20%, rgb(122 90 46 / 0.18), transparent 50%);
	}
	.c-grid {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1.1fr 0.9fr;
		gap: 3rem;
		align-items: center;
	}
	.c-head {
		display: grid;
		gap: 1.3rem;
	}
	h2 {
		font-size: clamp(2.2rem, 3.8vw, 4rem);
	}
	.red {
		background: linear-gradient(100deg, #ff3d71, #7a5a2e);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
	}
	.status {
		--on: 0;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.75rem;
		letter-spacing: 0.15em;
		color: #4ade80;
	}
	.status i {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #4ade80;
		box-shadow: 0 0 12px #4ade80;
		animation: blink 1.4s ease-in-out infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0.3;
		}
	}
	.c-viz {
		position: relative;
		aspect-ratio: 1;
		display: grid;
		place-items: center;
	}
	.c-viz svg {
		position: absolute;
		inset: 0;
		overflow: visible;
	}
	.radar {
		position: absolute;
		inset: 4%;
		border-radius: 50%;
		background: conic-gradient(from 0deg, rgb(241 217 160 / 0.35), transparent 18%);
		mask: radial-gradient(circle, black 0 92%, transparent 92%);
		animation: sweep 4s linear infinite;
	}
	@keyframes sweep {
		to {
			transform: rotate(360deg);
		}
	}
	.ring {
		fill: none;
		stroke: rgb(241 217 160 / 0.18);
		stroke-dasharray: 2 6;
	}
	.net {
		fill: rgb(244 239 230 / 0.6);
	}
	.atk {
		stroke: url(#atk);
		stroke-width: 2;
		stroke-linecap: round;
	}
	.burst {
		fill: none;
		stroke: #ff3d71;
		stroke-width: 1.5;
		opacity: 0;
	}
	.perimeter {
		fill: rgb(201 163 90 / 0.06);
		stroke: rgb(201 163 90 / 0.6);
		stroke-width: 1.5;
		filter: drop-shadow(0 0 12px rgb(201 163 90 / 0.8));
	}
	.shield {
		fill: rgb(241 217 160 / 0.08);
		stroke: var(--color-champagne);
		stroke-width: 2.5;
		stroke-linejoin: round;
		filter: drop-shadow(0 0 10px rgb(241 217 160 / 0.7));
	}
	.check {
		fill: none;
		stroke: #4ade80;
		stroke-width: 5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.counter {
		position: absolute;
		bottom: -3.5rem;
		left: 50%;
		translate: -50% 0;
		text-align: center;
		display: grid;
		gap: 0.2rem;
		white-space: nowrap;
	}
	.counter strong {
		font-size: 2.2rem;
	}
	.counter span {
		font-size: 0.65rem;
		color: var(--color-muted);
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.c-list {
		display: grid;
		gap: 1.1rem;
	}
	.c-item {
		display: grid;
		gap: 0.25rem;
		padding-left: 1rem;
		border-left: 1px solid rgb(255 61 113 / 0.45);
	}
	.c-item strong {
		font-size: 1rem;
	}
	.c-item span {
		color: var(--color-muted);
		font-size: 0.85rem;
		line-height: 1.45;
	}
	@media (max-width: 1100px) {
		.c-grid {
			grid-template-columns: 1fr 1fr;
		}
		.c-list {
			grid-column: 1 / -1;
			grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
			margin-top: 3rem;
		}
	}
	@media (max-width: 899px) {
		.c-grid {
			grid-template-columns: 1fr;
		}
		.c-viz {
			margin-bottom: 4rem;
		}
	}
</style>
