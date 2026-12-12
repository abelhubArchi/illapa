<script lang="ts">
	import { site } from '#lib/site.ts';
	let { title, description = site.description, path = '/' }: { title: string; description?: string; path?: string } = $props();
	const full = $derived(title.includes(site.name) ? title : `${title} | ${site.name}`);
</script>

<svelte:head>
	<title>{full}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={full} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{site.url}{path}" />
	<link rel="canonical" href="{site.url}{path}" />
</svelte:head>
