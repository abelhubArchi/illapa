<script lang="ts">
	// Logo Illapa Tech: un rayo (Illapa, deidad andina del rayo) dentro de una chakana escalonada.
	let { size = 32, wordmark = true, animate = false }: { size?: number; wordmark?: boolean; animate?: boolean } = $props();
	const id = `lg-${Math.random().toString(36).slice(2, 8)}`;
</script>

<span class="logo" class:animate>
	<svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
		<defs>
			<linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stop-color="#f7e7c1" />
				<stop offset="0.5" stop-color="#d9b56c" />
				<stop offset="1" stop-color="#9a6d32" />
			</linearGradient>
		</defs>
		<!-- Chakana (cruz andina escalonada) -->
		<path class="chakana" d="M18 3h12v7h8v8h7v12h-7v8h-8v7H18v-7h-8v-8H3V18h7v-8h8z" fill="none" stroke="url(#{id})" stroke-width="1.6" stroke-linejoin="miter" />
		<!-- Rayo -->
		<path class="bolt" d="M27.5 9 15.5 26.5h8L20 39l12.5-17.5h-8z" fill="url(#{id})" />
	</svg>
	{#if wordmark}
		<span class="word"><span class="display name">Illapa</span><span class="mono tech">TECH</span></span>
	{/if}
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		line-height: 1;
	}
	.word {
		display: inline-flex;
		align-items: baseline;
		gap: 0.4rem;
	}
	.name {
		font-size: 1.45em;
		letter-spacing: -0.01em;
	}
	.tech {
		font-size: 0.62em;
		letter-spacing: 0.32em;
		color: var(--color-gold);
	}
	.animate .bolt {
		animation: flash 4s ease-in-out infinite;
	}
	@keyframes flash {
		0%,
		88%,
		100% {
			opacity: 1;
			filter: none;
		}
		90% {
			opacity: 0.3;
		}
		92% {
			opacity: 1;
			filter: drop-shadow(0 0 6px #f7e7c1);
		}
		94% {
			opacity: 0.5;
		}
	}
</style>
