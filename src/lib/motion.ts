// Registro central de GSAP. Solo se ejecuta en el navegador.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { Flip } from 'gsap/Flip';

let registered = false;
export function setupGsap() {
	if (registered || typeof window === 'undefined') return;
	gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Flip);
	gsap.defaults({ ease: 'power3.out', duration: 1 });
	registered = true;
}

// Condiciones compartidas para gsap.matchMedia()
export const MQ = {
	motion: '(prefers-reduced-motion: no-preference)',
	reduce: '(prefers-reduced-motion: reduce)',
	desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
	mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)'
};

export { gsap, ScrollTrigger, SplitText, Flip };

/**
 * Tras un SplitText, el texto con degradado (.grad-text) pierde el efecto porque
 * cada letra/palabra queda en su propia caja. Esto reparte un único degradado
 * continuo entre las piezas, calculando el desplazamiento de cada una.
 */
export function fixSplitGradient(scope: Element) {
	scope.querySelectorAll<HTMLElement>('.grad-text').forEach((span) => {
		const pieces = [...span.querySelectorAll<HTMLElement>('div')].filter((d) => !d.querySelector('div'));
		if (!pieces.length) return;
		const box = span.getBoundingClientRect();
		span.classList.remove('grad-text');
		pieces.forEach((p) => {
			const r = p.getBoundingClientRect();
			p.style.backgroundImage = 'var(--grad)';
			p.style.backgroundSize = `${box.width}px 100%`;
			p.style.backgroundPosition = `${box.left - r.left}px 0`;
			p.style.backgroundClip = 'text';
			p.style.setProperty('-webkit-background-clip', 'text');
			p.style.color = 'transparent';
		});
	});
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#$%&*';

/**
 * Texto que "se descifra" como código al entrar en pantalla.
 * Envuelve cada nodo de texto en un <span> (así se conservan <br>, cursivas y degradados)
 * y anima cada trozo con ScrambleText. Devuelve una función para deshacerlo.
 */
export function scrambleIn(el: HTMLElement, opts: { start?: string; delay?: number } = {}) {
	const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
	const nodes: Text[] = [];
	while (walker.nextNode()) {
		const n = walker.currentNode as Text;
		if (n.textContent?.trim()) nodes.push(n);
	}
	// Solo se envuelve el texto "útil"; los espacios de los bordes quedan fuera del <span>
	// para que no se pierdan entre palabras (ScrambleText los recorta).
	const spans = nodes.map((n) => {
		const raw = n.textContent ?? '';
		const [, lead, core, trail] = raw.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
		const s = document.createElement('span');
		s.dataset.text = core;
		s.textContent = core.replace(/\S/g, () => SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]);
		const frag = document.createDocumentFragment();
		if (lead) frag.append(lead);
		frag.append(s);
		if (trail) frag.append(trail);
		n.replaceWith(frag);
		return s;
	});
	const tl = gsap.timeline({
		delay: opts.delay ?? 0,
		scrollTrigger: { trigger: el, start: opts.start ?? 'top 85%' }
	});
	spans.forEach((s, i) => {
		tl.to(s, { duration: Math.min(1.8, 0.4 + s.dataset.text!.length * 0.03), scrambleText: { text: s.dataset.text!, chars: SCRAMBLE_CHARS, speed: 0.6, revealDelay: 0.1 }, ease: 'none' }, i * 0.12);
	});
	return () => {
		tl.scrollTrigger?.kill();
		tl.kill();
		spans.forEach((s) => s.replaceWith(document.createTextNode(s.dataset.text ?? '')));
	};
}

// Máscaras de revelado: forma inicial → forma final, ligadas al scroll
const MASKS: Record<string, [string, string]> = {
	circle: ['circle(12% at 50% 65%)', 'circle(80% at 50% 50%)'],
	diagonal: ['polygon(0% 100%, 100% 65%, 100% 100%, 0% 100%)', 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'],
	inset: ['inset(12% 10% 12% 10% round 48px)', 'inset(0% 0% 0% 0% round 0px)']
};

/**
 * Efectos globales de una página: secciones con [data-mask] y títulos con [data-scramble]
 * (más las etiquetas .eyebrow fuera del hero). Llamar en el onMount de cada página.
 */
export function initPageEffects() {
	setupGsap();
	const mm = gsap.matchMedia();
	mm.add(MQ.motion, () => {
		gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((el) => {
			const [from, to] = MASKS[el.dataset.mask!] ?? MASKS.inset;
			gsap.fromTo(el, { clipPath: from }, { clipPath: to, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } });
		});
		const undo = gsap.utils.toArray<HTMLElement>('main section:not(#top) .eyebrow, [data-scramble]').map((el) => scrambleIn(el));
		return () => undo.forEach((u) => u());
	});
	return () => mm.revert();
}
