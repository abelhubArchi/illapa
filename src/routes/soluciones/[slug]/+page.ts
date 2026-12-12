import { error } from '@sveltejs/kit';
import { rubros, rubroBySlug } from '#lib/rubros.ts';
import type { EntryGenerator, PageLoad } from './$types';

// Genera una página estática por cada rubro
export const entries: EntryGenerator = () => rubros.map((r) => ({ slug: r.slug }));

export const load: PageLoad = ({ params }) => {
	const rubro = rubroBySlug(params.slug);
	if (!rubro) error(404, 'Rubro no encontrado');
	return { rubro };
};
