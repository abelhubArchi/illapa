<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';
	import { magnetic } from '#lib/actions.ts';
	import Logo from './Logo.svelte';

	let hidden = $state(false);
	let scrolled = $state(false);
	let open = $state(false);

	const links = [
		{ href: '/#sistemas', label: 'Sistemas' },
		{ href: '/soluciones', label: 'Rubros' },
		{ href: '/#servicios', label: 'Servicios' },
		{ href: '/#ciberseguridad', label: 'Ciberseguridad' },
		{ href: '/#preguntas', label: 'Preguntas' }
	];

	onMount(() => {
		let last = 0;
		const onScroll = () => {
			const y = window.scrollY;
			scrolled = y > 40;
			hidden = y > last && y > 400 && !open;
			last = y;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header class:hidden class:scrolled>
	<nav class="wrap bar" aria-label="Principal">
		<a href="/" class="brand" aria-label="{site.name}, inicio"><Logo size={30} animate /></a>
		<ul class="links">
			{#each links as l}
				<li><a href={l.href} class:active={page.url.pathname.startsWith('/soluciones') && l.href === '/soluciones'}>{l.label}</a></li>
			{/each}
		</ul>
		<a href="/#contacto" class="btn btn-primary cta" use:magnetic>Pide tu sistema</a>
		<button class="burger" aria-expanded={open} aria-controls="menu-movil" onclick={() => (open = !open)}>
			<span class="sr-only">Menú</span><i></i><i></i>
		</button>
	</nav>
	{#if open}
		<div id="menu-movil" class="mobile">
			{#each links as l}
				<a href={l.href} onclick={() => (open = false)}>{l.label}</a>
			{/each}
			<a href="/#contacto" class="btn btn-primary" onclick={() => (open = false)}>Pide tu sistema</a>
		</div>
	{/if}
</header>

<style>
	header {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		transition:
			transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
			background 0.4s,
			border-color 0.4s;
		border-bottom: 1px solid transparent;
	}
	header.scrolled {
		background: rgb(7 7 7 / 0.72);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-color: rgb(255 255 255 / 0.06);
	}
	header.hidden {
		transform: translateY(-100%);
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 2rem;
		height: 76px;
	}
	.brand {
		margin-right: auto;
		font-size: 1rem;
	}
	.links {
		display: flex;
		gap: 2rem;
		font-size: 0.9rem;
		color: var(--color-muted);
	}
	.links a {
		transition: color 0.3s;
	}
	.links a:hover,
	.links a.active {
		color: var(--color-champagne);
	}
	.cta {
		padding: 0.7rem 1.3rem;
	}
	.burger {
		display: none;
		width: 44px;
		height: 44px;
		position: relative;
	}
	.burger i {
		position: absolute;
		left: 10px;
		right: 10px;
		height: 1.5px;
		background: var(--color-text);
		transition: transform 0.3s;
	}
	.burger i:first-of-type {
		top: 17px;
	}
	.burger i:last-of-type {
		top: 25px;
	}
	.burger[aria-expanded='true'] i:first-of-type {
		transform: translateY(4px) rotate(45deg);
	}
	.burger[aria-expanded='true'] i:last-of-type {
		transform: translateY(-4px) rotate(-45deg);
	}
	.mobile {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		padding: 1.5rem var(--pad) 2rem;
		background: rgb(7 7 7 / 0.96);
		font-size: 1.6rem;
		font-family: var(--font-display);
	}
	.mobile .btn {
		align-self: flex-start;
		font-size: 1rem;
		font-family: var(--font-sans);
	}
	@media (max-width: 1020px) {
		.links,
		.cta {
			display: none;
		}
		.burger {
			display: block;
		}
	}
</style>
