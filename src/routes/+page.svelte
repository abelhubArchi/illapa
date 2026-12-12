<script lang="ts">
	import { onMount } from 'svelte';
	import { initPageEffects } from '#lib/motion.ts';
	import { site } from '#lib/site.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Manifesto from '#lib/components/Manifesto.svelte';
	import Systems from '#lib/components/Systems.svelte';
	import Modules from '#lib/components/Modules.svelte';
	import Services from '#lib/components/Services.svelte';
	import Cyber from '#lib/components/Cyber.svelte';
	import Exploded from '#lib/components/Exploded.svelte';
	import DataAI from '#lib/components/DataAI.svelte';
	import Process from '#lib/components/Process.svelte';
	import Stats from '#lib/components/Stats.svelte';
	import Testimonials from '#lib/components/Testimonials.svelte';
	import Courses from '#lib/components/Courses.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Contact from '#lib/components/Contact.svelte';

	onMount(() => initPageEffects());
</script>

<Seo title="{site.name} — Sistemas de inventario y gestión en Bolivia" path="/" />

<!-- El orden importa: los ScrollTrigger se crean de arriba hacia abajo -->
<Hero />
<Manifesto />
<Systems />
<Modules />
<Services />
<Cyber />
<Exploded />
<DataAI />
<Process />
<Stats />
<Testimonials />
<Courses />
<Faq />
<Contact />
