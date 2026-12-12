import { gsap } from 'gsap';

const canHover = () =>
	typeof window !== 'undefined' &&
	window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
	!window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Botón magnético: sigue un poco al cursor. Uso: <a use:magnetic> */
export function magnetic(node: HTMLElement, strength = 0.35) {
	if (!canHover()) return;
	const xTo = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
	const yTo = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
	const move = (e: PointerEvent) => {
		const r = node.getBoundingClientRect();
		xTo((e.clientX - (r.left + r.width / 2)) * strength);
		yTo((e.clientY - (r.top + r.height / 2)) * strength);
	};
	const leave = () => {
		xTo(0);
		yTo(0);
	};
	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);
	return {
		destroy() {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		}
	};
}

/** Inclinación 3D al pasar el mouse. Uso: <div use:tilt> */
export function tilt(node: HTMLElement, max = 10) {
	if (!canHover()) return;
	gsap.set(node, { transformPerspective: 900 });
	const rx = gsap.quickTo(node, 'rotationX', { duration: 0.5, ease: 'power3' });
	const ry = gsap.quickTo(node, 'rotationY', { duration: 0.5, ease: 'power3' });
	const move = (e: PointerEvent) => {
		const r = node.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width - 0.5;
		const py = (e.clientY - r.top) / r.height - 0.5;
		ry(px * max * 2);
		rx(-py * max * 2);
		node.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
		node.style.setProperty('--my', `${(py + 0.5) * 100}%`);
	};
	const leave = () => {
		rx(0);
		ry(0);
	};
	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);
	return {
		destroy() {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		}
	};
}
