<script lang="ts">
	import { site } from '#lib/site.ts';
	import { rubros } from '#lib/rubros.ts';
	import Logo from './Logo.svelte';

	const socials = Object.entries(site.social).filter(([, url]) => url);
	const label: Record<string, string> = { linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram' };
</script>

<footer class="footer">
	<div class="wrap f-grid">
		<div class="f-brand">
			<Logo size={40} />
			<p class="display tag">{site.tagline}.</p>
			<p class="myth">
				<em>Illapa</em>: en la cosmovisión andina, la fuerza del rayo, el trueno y la lluvia que hace crecer los campos. Esa es la energía
				que ponemos en cada negocio.
			</p>
		</div>
		<nav aria-label="Sistemas por rubro">
			<h3 class="mono">Sistemas</h3>
			{#each rubros.slice(0, 7) as r}<a href="/soluciones/{r.slug}">{r.name}</a>{/each}
			<a href="/soluciones" class="all">Ver todos los rubros →</a>
		</nav>
		<nav aria-label="Empresa">
			<h3 class="mono">Empresa</h3>
			<a href="/#servicios">Servicios</a>
			<a href="/#ciberseguridad">Ciberseguridad</a>
			<a href="/#tienda">Tienda de tecnología</a>
			<a href="/#datos">Datos e IA</a>
			<a href="/#formacion">Formación</a>
			<a href="/#preguntas">Preguntas frecuentes</a>
		</nav>
		<div class="f-contact">
			<h3 class="mono">Contacto</h3>
			<a href="mailto:{site.email}">{site.email}</a>
			<a href="https://wa.me/{site.whatsapp}" target="_blank" rel="noopener">WhatsApp {site.phone}</a>
			<a href={site.url}>{site.url.replace('https://', '')}</a>
			<a href="https://www.google.com/maps/search/?api=1&query={encodeURIComponent(`${site.address}, ${site.city}, Bolivia`)}" target="_blank" rel="noopener">{site.address}<br />{site.city}, Bolivia</a>
			{#each socials as [k, url]}<a href={url} target="_blank" rel="noopener">{label[k]}</a>{/each}
		</div>
	</div>
	<div class="wrap legal mono">
		<span>© {new Date().getFullYear()} {site.legalName} · Bolivia</span>
		<a href="#top" onclick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Volver arriba ↑</a>
	</div>
	<div class="giant display" aria-hidden="true">Illapa</div>
</footer>

<style>
	.footer {
		position: relative;
		border-top: 1px solid rgb(255 255 255 / 0.06);
		padding-top: 5rem;
		overflow: hidden;
	}
	.f-grid {
		display: grid;
		grid-template-columns: 1.6fr 1fr 1fr 1.1fr;
		gap: 2.5rem;
	}
	.f-brand {
		display: grid;
		gap: 1.1rem;
		align-content: start;
		font-size: 1.05rem;
	}
	.tag {
		font-size: 1.7rem;
		font-style: italic;
		color: var(--color-champagne);
	}
	.myth {
		color: var(--color-muted);
		line-height: 1.6;
		font-size: 0.9rem;
		max-width: 40ch;
	}
	.myth em {
		color: var(--color-text);
	}
	nav,
	.f-contact {
		display: grid;
		gap: 0.6rem;
		align-content: start;
		font-size: 0.9rem;
		color: var(--color-muted);
	}
	h3 {
		font-size: 0.7rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-gold);
		margin-bottom: 0.4rem;
		font-weight: 400;
	}
	nav a:hover,
	.f-contact a:hover {
		color: var(--color-champagne);
	}
	.all {
		color: var(--color-champagne);
	}
	.legal {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-top: 4rem;
		font-size: 0.75rem;
		color: var(--color-muted);
	}
	.giant {
		font-size: 26vw;
		line-height: 0.8;
		text-align: center;
		white-space: nowrap;
		margin-top: 2rem;
		font-style: italic;
		color: transparent;
		-webkit-text-stroke: 1px rgb(201 163 90 / 0.12);
		translate: 0 14%;
	}
	@media (max-width: 899px) {
		.f-grid {
			grid-template-columns: 1fr 1fr;
		}
		.f-brand {
			grid-column: 1 / -1;
		}
	}
	@media (max-width: 520px) {
		.f-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
