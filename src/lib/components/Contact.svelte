<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, SplitText, setupGsap, MQ, fixSplitGradient } from '#lib/motion.ts';
	import { site, services } from '#lib/site.ts';
	import { rubros } from '#lib/rubros.ts';
	import { page } from '$app/state';
	import { magnetic } from '#lib/actions.ts';

	let root: HTMLElement;
	const preset = rubros.find((r) => page.url.pathname.endsWith(r.slug));
	let form = $state({ nombre: '', empresa: '', servicio: preset ? `Sistema para ${preset.name.toLowerCase()}` : '', mensaje: '' });

	// Sin servidor: el formulario arma un mensaje de WhatsApp listo para enviar.
	function submit(e: SubmitEvent) {
		e.preventDefault();
		const text = `Hola Illapa Tech, soy ${form.nombre}${form.empresa ? ` de ${form.empresa}` : ''}. Me interesa: ${form.servicio || 'información general'}. ${form.mensaje}`;
		window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
	}

	onMount(() => {
		setupGsap();
		const mm = gsap.matchMedia(root);
		let split: SplitText | undefined;
		mm.add(MQ.motion, () => {
			split = SplitText.create('.k-title', { type: 'lines,words', mask: 'lines' });
			fixSplitGradient(root.querySelector('.k-title')!);
			gsap.from(split.words, { yPercent: 110, stagger: 0.04, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.k-title', start: 'top 80%' } });
			gsap.from('.k-side > *, .field, .k-form .btn', { y: 30, autoAlpha: 0, stagger: 0.06, scrollTrigger: { trigger: '.k-grid', start: 'top 80%' } });
			gsap.fromTo('.k-glow', { scale: 0.6, autoAlpha: 0 }, { scale: 1.2, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'center center', scrub: true } });
		});
		return () => {
			mm.revert();
			split?.revert();
		};
	});
</script>

<section id="contacto" class="contact" data-mask="circle" bind:this={root} aria-labelledby="k-title">
	<div class="k-glow" aria-hidden="true"></div>
	<div class="wrap">
		<p class="eyebrow">Contacto</p>
		<h2 id="k-title" class="display k-title">Desata la fuerza<br />de tu <span class="grad-text">negocio.</span></h2>

		<div class="k-grid">
			<div class="k-side">
				<p class="lead">Cuéntanos cómo trabaja tu negocio y te mostramos una demo del sistema. El diagnóstico inicial no tiene costo.</p>
				<a class="k-link display" href="mailto:{site.email}">{site.email}</a>
				<p class="mono addr">{site.address} · {site.city}, Bolivia</p>
				<a class="k-link display" href="tel:{site.phone.replace(/\s/g, '')}">{site.phone}</a>
				<a class="btn btn-ghost" href="https://wa.me/{site.whatsapp}" target="_blank" rel="noopener" use:magnetic>Escríbenos por WhatsApp</a>
			</div>

			<form class="k-form glass" onsubmit={submit}>
				<label class="field"><span>Nombre</span><input required bind:value={form.nombre} autocomplete="name" /></label>
				<label class="field"><span>Empresa</span><input bind:value={form.empresa} autocomplete="organization" /></label>
				<label class="field full">
					<span>¿Qué necesitas?</span>
					<select bind:value={form.servicio}>
						<option value="">Selecciona una opción</option>
						<optgroup label="Sistema de inventario y gestión">
							{#each rubros as r}<option>Sistema para {r.name.toLowerCase()}</option>{/each}
							<option>Sistema para otro rubro</option>
						</optgroup>
						<optgroup label="Otros servicios">
							{#each services as s}<option>{s.title}</option>{/each}
						</optgroup>
					</select>
				</label>
				<label class="field full"><span>Mensaje</span><textarea rows="4" bind:value={form.mensaje}></textarea></label>
				<button class="btn btn-primary" type="submit" use:magnetic>Enviar mensaje <span aria-hidden="true">→</span></button>
			</form>
		</div>
	</div>
</section>



<style>
	.contact {
		position: relative;
		padding-block: clamp(6rem, 16vh, 12rem) 6rem;
		overflow: hidden;
	}
	.k-glow {
		position: absolute;
		width: 70vw;
		height: 70vw;
		left: 15vw;
		top: 10%;
		border-radius: 50%;
		background: radial-gradient(circle, rgb(201 163 90 / 0.22), transparent 60%);
		filter: blur(50px);
		pointer-events: none;
	}
	.wrap {
		position: relative;
	}
	.k-title {
		font-size: clamp(2.8rem, 7.5vw, 8rem);
		margin: 1.5rem 0 4rem;
	}
	.addr {
		font-size: 0.8rem;
		letter-spacing: 0.08em;
		color: var(--color-muted);
	}
	.k-grid > *,
	.k-form > * {
		min-width: 0;
	}
	.k-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
		gap: 4rem;
		align-items: start;
	}
	.k-side {
		display: grid;
		gap: 1.1rem;
		justify-items: start;
	}
	.lead {
		color: var(--color-muted);
		line-height: 1.6;
		max-width: 40ch;
	}
	.k-link {
		font-size: clamp(1.3rem, 2.2vw, 2rem);
		background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
		transition: background-size 0.4s;
	}
	.k-link:hover {
		background-size: 100% 1px;
	}
	.k-form {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.2rem;
		padding: clamp(1.5rem, 3vw, 2.5rem);
		border-radius: 28px;
	}
	.field {
		display: grid;
		gap: 0.5rem;
		font-size: 0.8rem;
		color: var(--color-muted);
	}
	.full {
		grid-column: 1 / -1;
	}
	input,
	select,
	textarea {
		width: 100%;
		min-width: 0;
		font: inherit;
		font-size: 1rem;
		color: var(--color-text);
		background: rgb(7 7 7 / 0.6);
		border: 1px solid rgb(255 255 255 / 0.1);
		border-radius: 12px;
		padding: 0.9rem 1rem;
		transition:
			border-color 0.3s,
			box-shadow 0.3s;
	}
	input:focus,
	select:focus,
	textarea:focus {
		outline: none;
		border-color: var(--color-gold);
		box-shadow: 0 0 0 4px rgb(201 163 90 / 0.2);
	}
	.k-form .btn {
		justify-self: start;
	}
	@media (max-width: 899px) {
		.k-grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.k-form {
			grid-template-columns: 1fr;
		}
	}
</style>
