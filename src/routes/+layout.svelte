<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import { gsap, ScrollTrigger, setupGsap } from '#lib/motion.ts';
	import Nav from '#lib/components/Nav.svelte';
	import Cursor from '#lib/components/Cursor.svelte';
	import Loader from '#lib/components/Loader.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { markIntroReady } from '#lib/intro.ts';
	import { site } from '#lib/site.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let progress: HTMLDivElement;
	let lenisRef: Lenis | undefined;

	// Al terminar la pantalla de carga: se libera el scroll y entra el hero
	function loaderDone() {
		document.documentElement.classList.remove('is-loading');
		lenisRef?.start();
		markIntroReady();
	}

	onMount(() => {
		// Siempre empezar arriba para que se vea la intro
		if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
		window.scrollTo(0, 0);

		setupGsap();
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		// Scroll suave con Lenis, sincronizado con el ticker de GSAP
		let lenis: Lenis | undefined;
		const raf = (time: number) => lenis?.raf(time * 1000);
		if (!reduce) {
			lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true });
			lenis.on('scroll', ScrollTrigger.update);
			lenisRef = lenis;
			if (document.documentElement.classList.contains('is-loading')) lenis.stop();
			gsap.ticker.add(raf);
			gsap.ticker.lagSmoothing(0);
		}

		// Barra de progreso de lectura
		const bar = gsap.fromTo(
			progress,
			{ scaleX: 0 },
			{ scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } }
		);

		// Recalcular posiciones cuando terminan de cargar fuentes e imágenes
		document.fonts?.ready.then(() => ScrollTrigger.refresh());
		window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

		return () => {
			bar.scrollTrigger?.kill();
			bar.kill();
			gsap.ticker.remove(raf);
			lenis?.destroy();
		};
	});

	const orgSchema = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': ['Organization', 'LocalBusiness'],
		name: site.name,
		legalName: site.legalName,
		description: site.description,
		url: site.url,
		email: site.email,
		telephone: site.phone,
		address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: site.city, addressCountry: 'BO' },
		areaServed: ['BO', 'Internacional']
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="es_BO" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:image" content="{site.url}/logo-illapa-tech.svg" />
	{@html `<script type="application/ld+json">${orgSchema}</script>`}
</svelte:head>

<Loader ondone={loaderDone} />
<a href="#contenido" class="skip">Saltar al contenido</a>
<div class="progress" bind:this={progress} aria-hidden="true"></div>
<Nav />
<Cursor />
<div class="noise" aria-hidden="true"></div>

<main id="contenido">
	{#key page.url.pathname}
		{@render children()}
	{/key}
</main>
<Footer />

<style>
	.progress {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 2px;
		background: var(--grad);
		transform-origin: 0 50%;
		transform: scaleX(0);
		z-index: 60;
	}
	.skip {
		position: fixed;
		left: 1rem;
		top: -4rem;
		z-index: 200;
		padding: 0.75rem 1rem;
		background: var(--color-gold);
		color: #0b0a08;
		border-radius: 8px;
	}
	.skip:focus {
		top: 1rem;
	}
</style>
