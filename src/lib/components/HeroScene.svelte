<script lang="ts">
	// Escena 3D del hero: núcleo de oro facetado, globo de red de puntos y anillos orbitales.
	// Reacciona al mouse y al scroll (la cámara se acerca y atraviesa el núcleo).
	import { onMount } from 'svelte';
	import { ScrollTrigger } from '#lib/motion.ts';

	// onflash: se llama cuando cae un rayo (el hero lo usa para un destello de pantalla)
	let { onflash }: { onflash?: () => void } = $props();

	let host: HTMLDivElement;
	let ready = $state(false);

	onMount(() => {
		let disposed = false;
		let cleanup = () => {};

		(async () => {
			const THREE = await import('three');
			const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
			if (disposed) return;

			const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			const mobile = window.matchMedia('(max-width: 899px)').matches;

			const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
			renderer.toneMapping = THREE.ACESFilmicToneMapping;
			renderer.toneMappingExposure = 1.1;
			host.appendChild(renderer.domElement);

			const scene = new THREE.Scene();
			const pmrem = new THREE.PMREMGenerator(renderer);
			scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

			const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
			camera.position.set(0, 0, 8);

			const GOLD = 0xc9a35a;
			const CHAMPAGNE = 0xf1d9a0;
			const world = new THREE.Group();
			scene.add(world);

			// Núcleo: icosaedro facetado de oro pulido
			const core = new THREE.Mesh(
				new THREE.IcosahedronGeometry(1.15, 1),
				new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.22, flatShading: true })
			);
			world.add(core);

			// Jaula de alambre alrededor del núcleo
			const cage = new THREE.LineSegments(
				new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1)),
				new THREE.LineBasicMaterial({ color: CHAMPAGNE, transparent: true, opacity: 0.35 })
			);
			world.add(cage);

			// Globo de puntos (distribución de Fibonacci): la "red" global
			const N = mobile ? 900 : 1800;
			const pos = new Float32Array(N * 3);
			const R = 2.45;
			for (let i = 0; i < N; i++) {
				const y = 1 - (i / (N - 1)) * 2;
				const r = Math.sqrt(1 - y * y);
				const th = i * Math.PI * (3 - Math.sqrt(5));
				pos.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
			}
			const dotsGeo = new THREE.BufferGeometry();
			dotsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
			const dots = new THREE.Points(
				dotsGeo,
				new THREE.PointsMaterial({ color: CHAMPAGNE, size: 0.022, transparent: true, opacity: 0.75, sizeAttenuation: true })
			);
			world.add(dots);

			// Anillos orbitales con un "satélite" brillante cada uno
			const rings: { pivot: InstanceType<typeof THREE.Group>; speed: number }[] = [];
			[
				{ r: 3.1, rx: 1.2, ry: 0.3, speed: 0.35 },
				{ r: 3.5, rx: -0.6, ry: 0.9, speed: -0.25 },
				{ r: 2.85, rx: 0.2, ry: -1.1, speed: 0.5 }
			].forEach(({ r, rx, ry, speed }) => {
				const pivot = new THREE.Group();
				pivot.rotation.set(rx, ry, 0);
				const ring = new THREE.Mesh(
					new THREE.TorusGeometry(r, 0.006, 8, 200),
					new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.55 })
				);
				const sat = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff3d6 }));
				sat.position.x = r;
				pivot.add(ring, sat);
				world.add(pivot);
				rings.push({ pivot, speed });
			});

			// Rayos de Illapa: descargas que caen desde la órbita hacia el núcleo
			type Bolt = { line: InstanceType<typeof THREE.Line>; born: number; life: number };
			const bolts: Bolt[] = [];
			const boltMat = () =>
				new THREE.LineBasicMaterial({ color: 0xfff1cf, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
			const jagged = (a: InstanceType<typeof THREE.Vector3>, b: InstanceType<typeof THREE.Vector3>, depth: number, spread: number): InstanceType<typeof THREE.Vector3>[] => {
				if (depth === 0) return [a, b];
				const mid = a.clone().lerp(b, 0.5);
				mid.add(new THREE.Vector3().randomDirection().multiplyScalar(spread));
				return [...jagged(a, mid, depth - 1, spread / 2), ...jagged(mid, b, depth - 1, spread / 2).slice(1)];
			};
			const spawnBolt = (t: number) => {
				const dir = new THREE.Vector3().randomDirection();
				const from = dir.clone().multiplyScalar(3.4);
				const to = dir.clone().add(new THREE.Vector3().randomDirection().multiplyScalar(0.35)).normalize().multiplyScalar(1.15);
				const pts = jagged(from, to, 5, 0.55);
				const main = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), boltMat());
				world.add(main);
				bolts.push({ line: main, born: t, life: 0.45 });
				// Rama secundaria
				const k = Math.floor(pts.length * (0.3 + Math.random() * 0.3));
				const branchEnd = pts[k].clone().add(new THREE.Vector3().randomDirection().multiplyScalar(0.9));
				const branch = new THREE.Line(new THREE.BufferGeometry().setFromPoints(jagged(pts[k], branchEnd, 3, 0.25)), boltMat());
				world.add(branch);
				bolts.push({ line: branch, born: t, life: 0.3 });
				key.intensity = 160;
				onflash?.();
			};
			let nextBolt = 2.2;

			// Luces de acento
			const key = new THREE.PointLight(0xffe2a8, 40, 20);
			key.position.set(3, 3, 4);
			const rim = new THREE.PointLight(0xc9a35a, 30, 20);
			rim.position.set(-4, -2, -2);
			scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.15));

			// Tamaño
			const resize = () => {
				const w = host.clientWidth;
				const h = host.clientHeight;
				renderer.setSize(w, h, false);
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
			};
			resize();
			const ro = new ResizeObserver(resize);
			ro.observe(host);

			// Interacción: mouse + scroll
			const target = { mx: 0, my: 0, p: 0 };
			const cur = { mx: 0, my: 0, p: 0 };
			const onMove = (e: PointerEvent) => {
				target.mx = e.clientX / window.innerWidth - 0.5;
				target.my = e.clientY / window.innerHeight - 0.5;
			};
			window.addEventListener('pointermove', onMove);

			// El hero está fijado desde el píxel 0 durante 120% de la altura de la ventana
			const st = ScrollTrigger.create({
				start: 0,
				end: () => window.innerHeight * 1.2,
				invalidateOnRefresh: true,
				onUpdate: (s) => (target.p = s.progress)
			});

			let visible = true;
			const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
			io.observe(host);

			const clock = new THREE.Clock();
			let raf = 0;
			const render = () => {
				const t = clock.getElapsedTime();
				const k = 0.06;
				cur.mx += (target.mx - cur.mx) * k;
				cur.my += (target.my - cur.my) * k;
				cur.p += (target.p - cur.p) * 0.08;

				core.rotation.set(t * 0.25, t * 0.35, 0);
				cage.rotation.set(-t * 0.12, t * 0.18, 0);
				dots.rotation.y = t * 0.06;
				rings.forEach(({ pivot, speed }) => (pivot.rotation.z = t * speed));

				// Rayos: aparecen cada pocos segundos, parpadean y se apagan
				if (t > nextBolt && cur.p < 0.6) {
					spawnBolt(t);
					nextBolt = t + 2.5 + Math.random() * 3;
				}
				for (let i = bolts.length - 1; i >= 0; i--) {
					const b = bolts[i];
					const age = (t - b.born) / b.life;
					const mat = b.line.material as InstanceType<typeof THREE.LineBasicMaterial>;
					mat.opacity = age < 1 ? (1 - age) * (0.6 + Math.random() * 0.4) : 0;
					if (age >= 1) {
						world.remove(b.line);
						b.line.geometry.dispose();
						mat.dispose();
						bolts.splice(i, 1);
					}
				}
				key.intensity += (40 - key.intensity) * 0.12;

				// Inclinación con el mouse
				world.rotation.x = cur.my * 0.5;
				world.rotation.y = cur.mx * 0.7 + cur.p * 1.4;

				// Scroll: la cámara se acerca y atraviesa el núcleo
				camera.position.z = 8 - cur.p * 5.2;
				world.scale.setScalar(1 + cur.p * 0.6);
				(dots.material as InstanceType<typeof THREE.PointsMaterial>).opacity = 0.75 * (1 - cur.p * 0.6);

				renderer.render(scene, camera);
			};
			const loop = () => {
				raf = requestAnimationFrame(loop);
				if (visible) render();
			};
			if (reduce) render();
			else loop();
			ready = true;

			cleanup = () => {
				cancelAnimationFrame(raf);
				ro.disconnect();
				io.disconnect();
				st?.kill();
				window.removeEventListener('pointermove', onMove);
				scene.traverse((o) => {
					const m = o as InstanceType<typeof THREE.Mesh>;
					m.geometry?.dispose?.();
					const mat = m.material as { dispose?: () => void } | undefined;
					mat?.dispose?.();
				});
				pmrem.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		})();

		return () => {
			disposed = true;
			cleanup();
		};
	});
</script>

<div class="scene" class:ready bind:this={host} aria-hidden="true"></div>

<style>
	.scene {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 1.6s ease;
	}
	.scene.ready {
		opacity: 1;
	}
	.scene :global(canvas) {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
