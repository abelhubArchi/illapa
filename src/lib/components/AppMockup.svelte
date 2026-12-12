<script lang="ts">
	// Pantalla de demostración de un sistema Illapa. Cambia con animación al cambiar de rubro.
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import type { Rubro } from '#lib/rubros.ts';

	let { rubro }: { rubro: Rubro } = $props();
	const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const d = (ms: number) => (reduce ? 0 : ms);
	const statusClass = (v: string) =>
		/pendiente|reprogramar|repuesto|nuevo|en curso|en cocina|en sala/i.test(v) ? 'warn' : /confirm|listo|servido|atendido/i.test(v) ? 'ok' : '';
</script>

<div class="mock" aria-label="Vista de demostración del sistema para {rubro.name}" role="img">
	<div class="chrome">
		<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
		<span class="url mono">app.illapatechbolivia.com/{rubro.slug}</span>
		<span class="demo mono">DEMO</span>
	</div>
	<div class="body">
		<aside aria-hidden="true">
			<svg viewBox="0 0 24 24" class="side-logo"><path d="M14 2 6 13h5l-2 9 8-12h-5z" /></svg>
			{#each Array(5) as _, i}<i class:on={i === 0}></i>{/each}
		</aside>
		{#key rubro.slug}
			<div class="main">
				<header in:fly={{ y: 12, duration: d(500), easing: cubicOut }}>
					<svg viewBox="0 0 24 24" class="r-icon" aria-hidden="true"><path d={rubro.icon} /></svg>
					<div>
						<small class="mono">Sistema Illapa</small>
						<strong class="display">{rubro.mock.app}</strong>
					</div>
				</header>
				<div class="kpis">
					{#each rubro.mock.kpis as [label, value], i}
						<div class="kpi" in:fly={{ y: 16, duration: d(500), delay: d(80 + i * 70), easing: cubicOut }}>
							<small>{label}</small>
							<b class="display">{value}</b>
						</div>
					{/each}
				</div>
				<table>
					<thead>
						<tr>{#each rubro.mock.cols as c}<th class="mono">{c}</th>{/each}</tr>
					</thead>
					<tbody>
						{#each rubro.mock.rows as row, i}
							<tr in:fly={{ x: 24, duration: d(450), delay: d(250 + i * 70), easing: cubicOut }}>
								{#each row as cell, j}
									<td class:status={j === row.length - 1} class={j === row.length - 1 ? statusClass(cell) : ''}>{cell}</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
				<div class="alert" in:fade={{ duration: d(400), delay: d(650) }}>
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2 6 13h5l-2 9 8-12h-5z" /></svg>
					<span>{rubro.mock.alert}</span>
				</div>
			</div>
		{/key}
	</div>
</div>

<style>
	.mock {
		border-radius: 20px;
		border: 1px solid rgb(201 163 90 / 0.28);
		background: linear-gradient(160deg, #15130f, #0b0a08);
		box-shadow:
			0 50px 120px -40px rgb(0 0 0 / 0.9),
			0 0 0 1px rgb(255 255 255 / 0.03) inset,
			0 0 80px -30px rgb(201 163 90 / 0.35);
		overflow: hidden;
		font-size: 0.85rem;
	}
	.chrome {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.7rem 1rem;
		border-bottom: 1px solid rgb(255 255 255 / 0.06);
		background: rgb(255 255 255 / 0.02);
	}
	.dots {
		display: flex;
		gap: 6px;
	}
	.dots i {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.15);
	}
	.url {
		flex: 1;
		font-size: 0.68rem;
		color: var(--color-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.demo {
		font-size: 0.6rem;
		letter-spacing: 0.2em;
		padding: 0.2rem 0.5rem;
		border-radius: 999px;
		border: 1px solid rgb(201 163 90 / 0.5);
		color: var(--color-champagne);
	}
	.body {
		display: grid;
		grid-template-columns: 52px 1fr;
		min-height: 400px;
	}
	aside {
		border-right: 1px solid rgb(255 255 255 / 0.06);
		display: grid;
		align-content: start;
		justify-items: center;
		gap: 1rem;
		padding-top: 1rem;
	}
	.side-logo {
		width: 20px;
		fill: var(--color-gold);
	}
	aside i {
		width: 20px;
		height: 20px;
		border-radius: 6px;
		background: rgb(255 255 255 / 0.06);
	}
	aside i.on {
		background: rgb(201 163 90 / 0.4);
	}
	.main {
		min-width: 0;
		padding: 1.2rem 1.3rem 1.3rem;
		display: grid;
		gap: 1rem;
		align-content: start;
	}
	header {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}
	.r-icon {
		width: 36px;
		height: 36px;
		padding: 7px;
		border-radius: 10px;
		background: rgb(201 163 90 / 0.12);
		fill: none;
		stroke: var(--color-champagne);
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	header small {
		display: block;
		font-size: 0.62rem;
		color: var(--color-muted);
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}
	header strong {
		font-size: 1.35rem;
	}
	.kpis {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
	}
	.kpi {
		padding: 0.75rem 0.8rem;
		border-radius: 12px;
		background: rgb(255 255 255 / 0.035);
		border: 1px solid rgb(255 255 255 / 0.05);
		display: grid;
		gap: 0.25rem;
	}
	.kpi small {
		font-size: 0.66rem;
		color: var(--color-muted);
		line-height: 1.2;
	}
	.kpi b {
		font-size: 1.35rem;
		font-weight: 400;
		color: var(--color-champagne);
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.78rem;
	}
	th {
		text-align: left;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-muted);
		font-weight: 400;
		padding: 0 0.5rem 0.5rem 0;
	}
	td {
		padding: 0.55rem 0.5rem 0.55rem 0;
		border-top: 1px solid rgb(255 255 255 / 0.05);
		white-space: nowrap;
	}
	td.status {
		font-size: 0.7rem;
	}
	td.ok {
		color: #86e0a3;
	}
	td.warn {
		color: #f1c27d;
	}
	.alert {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.7rem 0.9rem;
		border-radius: 12px;
		background: linear-gradient(100deg, rgb(201 163 90 / 0.22), rgb(201 163 90 / 0.06));
		border: 1px solid rgb(201 163 90 / 0.35);
		font-size: 0.78rem;
	}
	.alert svg {
		width: 16px;
		flex-shrink: 0;
		fill: var(--color-champagne);
	}
	@media (max-width: 600px) {
		.body {
			grid-template-columns: 1fr;
			min-height: 0;
		}
		aside {
			display: none;
		}
		.main {
			padding: 1rem;
		}
		th:nth-child(3),
		td:nth-child(3) {
			display: none;
		}
		td {
			white-space: normal;
		}
		.url {
			max-width: 60vw;
		}
		.kpi b {
			font-size: 1.1rem;
		}
	}
</style>
