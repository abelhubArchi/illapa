// ─────────────────────────────────────────────────────────────
//  SISTEMAS POR RUBRO — el corazón de Illapa Tech
//  Cada rubro genera su propia página en /soluciones/<slug>.
//  Los datos de las pantallas (mock) son de DEMOSTRACIÓN.
// ─────────────────────────────────────────────────────────────

export type Rubro = {
	slug: string;
	name: string;
	group: string;
	icon: string; // trazo SVG, viewBox 0 0 24 24
	tagline: string;
	intro: string;
	pains: string[];
	features: { t: string; d: string }[];
	mock: {
		app: string;
		kpis: [string, string][];
		cols: string[];
		rows: string[][];
		alert: string;
	};
};

export const groups = ['Todos', 'Comercio', 'Servicios profesionales', 'Salud', 'Gastronomía', 'Industria y logística', 'Educación'];

export const rubros: Rubro[] = [
	{
		slug: 'estudios-juridicos',
		name: 'Estudios jurídicos',
		group: 'Servicios profesionales',
		icon: 'M12 3v18M6 21h12M4 7h16M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z',
		tagline: 'Ningún plazo procesal se te vuelve a escapar.',
		intro: 'Agenda jurídica, expedientes digitales y control de honorarios para abogados y estudios de cualquier tamaño.',
		pains: ['Plazos y audiencias anotados a mano', 'Expedientes dispersos en carpetas', 'Honorarios y cobros difíciles de seguir'],
		features: [
			{ t: 'Agenda de audiencias', d: 'Calendario por abogado y juzgado, con recordatorios antes de cada plazo.' },
			{ t: 'Expedientes digitales', d: 'Documentos, actuaciones y estado de cada causa, organizados por cliente.' },
			{ t: 'Honorarios y cobros', d: 'Planes de pago, saldos pendientes y recibos por cliente.' },
			{ t: 'Inventario del estudio', d: 'Control de equipos, papelería y materiales de la oficina.' }
		],
		mock: {
			app: 'Agenda jurídica',
			kpis: [['Audiencias hoy', '6'], ['Causas activas', '148'], ['Plazos esta semana', '11']],
			cols: ['Hora', 'Causa', 'Juzgado', 'Estado'],
			rows: [
				['08:30', 'Exp. 2041/24', 'Civil 3.º', 'Confirmada'],
				['10:00', 'Exp. 1877/23', 'Laboral 1.º', 'Pendiente'],
				['14:30', 'Exp. 2203/24', 'Familia 2.º', 'Confirmada'],
				['16:00', 'Exp. 1950/24', 'Penal 4.º', 'Reprogramar']
			],
			alert: 'Plazo de apelación vence mañana · Exp. 1877/23'
		}
	},
	{
		slug: 'abarrotes-y-minimarkets',
		name: 'Abarrotes y minimarkets',
		group: 'Comercio',
		icon: 'M3 9h18l-2 11H5zM8 9l4-6 4 6M9 13v4M15 13v4',
		tagline: 'Cada producto contado, cada boliviano en su lugar.',
		intro: 'Control de stock, vencimientos y ventas rápidas con lector de código de barras para tiendas de barrio y minimarkets.',
		pains: ['Productos vencidos en el estante', 'Faltantes que se descubren tarde', 'Caja que no cuadra al cierre'],
		features: [
			{ t: 'Venta rápida', d: 'Punto de venta con lector de códigos, precios por unidad, paquete o peso.' },
			{ t: 'Vencimientos', d: 'Alertas de productos por vencer para rotarlos o promocionarlos a tiempo.' },
			{ t: 'Reposición inteligente', d: 'Stock mínimo por producto y lista de pedido sugerida a proveedores.' },
			{ t: 'Cierre de caja', d: 'Ingresos, egresos y diferencias por turno y por cajero.' }
		],
		mock: {
			app: 'Control de abarrotes',
			kpis: [['Ventas hoy', 'Bs 3.480'], ['Productos', '1.236'], ['Por vencer', '18']],
			cols: ['Producto', 'Stock', 'Mínimo', 'Vence'],
			rows: [
				['Arroz 1 kg', '42', '20', '—'],
				['Aceite 900 ml', '8', '15', '—'],
				['Leche entera 1 L', '24', '12', '3 días'],
				['Fideo 400 g', '61', '25', '—']
			],
			alert: 'Reponer: Aceite 900 ml (8 de 15)'
		}
	},
	{
		slug: 'farmacias',
		name: 'Farmacias',
		group: 'Salud',
		icon: 'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',
		tagline: 'Lotes, vencimientos y recetas bajo control.',
		intro: 'Inventario por lote y fecha de vencimiento, ventas con receta y alertas para farmacias y boticas.',
		pains: ['Lotes vencidos sin detectar', 'Búsqueda lenta de medicamentos', 'Control manual de recetas'],
		features: [
			{ t: 'Control por lote', d: 'Cada ingreso con su lote y vencimiento; se vende primero lo que vence antes.' },
			{ t: 'Búsqueda por principio activo', d: 'Encuentra equivalentes y alternativas en segundos.' },
			{ t: 'Ventas con receta', d: 'Registro de recetas y medicamentos controlados.' },
			{ t: 'Multi-sucursal', d: 'Stock y transferencias entre farmacias de la cadena.' }
		],
		mock: {
			app: 'Gestión de farmacia',
			kpis: [['Ventas hoy', 'Bs 5.912'], ['Lotes activos', '842'], ['Vencen en 30 días', '27']],
			cols: ['Medicamento', 'Lote', 'Stock', 'Vence'],
			rows: [
				['Paracetamol 500 mg', 'L-2391', '320', '08/2026'],
				['Amoxicilina 500 mg', 'L-1180', '96', '02/2026'],
				['Ibuprofeno 400 mg', 'L-3307', '210', '11/2026'],
				['Omeprazol 20 mg', 'L-0954', '64', '01/2026']
			],
			alert: 'Lote L-0954 vence en 21 días'
		}
	},
	{
		slug: 'ferreterias',
		name: 'Ferreterías',
		group: 'Comercio',
		icon: 'M3 21l9-9M12 12l3 3 6-6-3-3-2 2-2-2-2 2 2 2z',
		tagline: 'Miles de artículos, cero desorden.',
		intro: 'Catálogo con miles de artículos, unidades de medida flexibles y cotizaciones al instante.',
		pains: ['Miles de códigos difíciles de encontrar', 'Ventas por metro, kilo o unidad', 'Cotizaciones hechas a mano'],
		features: [
			{ t: 'Catálogo masivo', d: 'Búsqueda por nombre, código, marca o medida.' },
			{ t: 'Unidades flexibles', d: 'Compra por caja, vende por unidad, metro o kilo.' },
			{ t: 'Cotizaciones', d: 'Proformas en PDF que se convierten en venta con un clic.' },
			{ t: 'Crédito a clientes', d: 'Cuentas por cobrar de constructores y maestros de obra.' }
		],
		mock: {
			app: 'Ferretería',
			kpis: [['Artículos', '6.480'], ['Cotizaciones', '14'], ['Por cobrar', 'Bs 12.300']],
			cols: ['Artículo', 'Unidad', 'Stock', 'Precio'],
			rows: [
				['Cemento IP-30', 'bolsa', '180', 'Bs 58'],
				['Fierro 3/8"', 'barra', '420', 'Bs 46'],
				['Cable 2.5 mm', 'metro', '1.200', 'Bs 4'],
				['Tornillo 2"', 'kg', '35', 'Bs 22']
			],
			alert: 'Cotización #318 aprobada · convertir en venta'
		}
	},
	{
		slug: 'restaurantes-y-cafeterias',
		name: 'Restaurantes y cafeterías',
		group: 'Gastronomía',
		icon: 'M7 3v8a2 2 0 0 0 2 2v8M11 3v8M7 7h4M17 3c-2 2-2 6 0 8v10',
		tagline: 'De la cocina a la caja, todo en sincronía.',
		intro: 'Comandas, insumos, recetas con costeo y control de mermas para restaurantes, cafeterías y pastelerías.',
		pains: ['Insumos que desaparecen sin explicación', 'Costo real de cada plato desconocido', 'Comandas en papel que se pierden'],
		features: [
			{ t: 'Recetas y costeo', d: 'Cada plato descuenta sus insumos y muestra su costo y margen real.' },
			{ t: 'Comandas digitales', d: 'Pedidos por mesa que llegan a cocina al instante.' },
			{ t: 'Mermas', d: 'Registro de pérdidas para saber dónde se va el dinero.' },
			{ t: 'Delivery', d: 'Pedidos para llevar y entregas en un solo tablero.' }
		],
		mock: {
			app: 'Restaurante',
			kpis: [['Mesas ocupadas', '14/20'], ['Ventas hoy', 'Bs 7.240'], ['Costo prom. plato', '31%']],
			cols: ['Mesa', 'Pedido', 'Mozo', 'Estado'],
			rows: [
				['M-04', 'Silpancho ×2', 'Ana', 'En cocina'],
				['M-07', 'Pique macho', 'Luis', 'Servido'],
				['M-11', 'Sopa de maní ×3', 'Ana', 'Nuevo'],
				['LLevar', 'Salteñas ×12', 'Caja', 'Listo']
			],
			alert: 'Insumo bajo: carne de res (4 kg)'
		}
	},
	{
		slug: 'ropa-y-boutiques',
		name: 'Ropa y boutiques',
		group: 'Comercio',
		icon: 'M8 3l-5 4 3 4 2-1v11h8V10l2 1 3-4-5-4c0 2-2 3-4 3S8 5 8 3z',
		tagline: 'Tallas, colores y temporadas, sin perder una venta.',
		intro: 'Inventario por talla y color, etiquetas con código de barras y ventas en tienda y en línea.',
		pains: ['Stock por talla y color imposible de seguir', 'Prendas de temporada que no rotan', 'Ventas en redes sin control'],
		features: [
			{ t: 'Matriz talla × color', d: 'Cada variante con su propio stock y código.' },
			{ t: 'Etiquetas', d: 'Imprime etiquetas con código de barras desde el sistema.' },
			{ t: 'Temporadas', d: 'Reportes de rotación para liquidar a tiempo.' },
			{ t: 'Tienda en línea', d: 'El mismo inventario para la tienda física y la web.' }
		],
		mock: {
			app: 'Boutique',
			kpis: [['Prendas', '2.140'], ['Ventas semana', 'Bs 18.900'], ['Sin rotar 60d', '96']],
			cols: ['Prenda', 'Talla', 'Color', 'Stock'],
			rows: [
				['Chaqueta denim', 'M', 'Azul', '6'],
				['Vestido lino', 'S', 'Arena', '3'],
				['Polera básica', 'L', 'Negro', '22'],
				['Pantalón cargo', '32', 'Oliva', '9']
			],
			alert: 'Vestido lino S: quedan 3 unidades'
		}
	},
	{
		slug: 'consultorios-y-clinicas',
		name: 'Consultorios y clínicas',
		group: 'Salud',
		icon: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10zM8 11h2l1-2 2 4 1-2h2',
		tagline: 'Citas, historias clínicas e insumos en orden.',
		intro: 'Agenda de citas, historia clínica digital e inventario de insumos para consultorios médicos, dentales y clínicas.',
		pains: ['Agenda en papel y citas cruzadas', 'Historias clínicas difíciles de consultar', 'Insumos que se acaban sin aviso'],
		features: [
			{ t: 'Agenda de citas', d: 'Por especialista, con recordatorios para reducir inasistencias.' },
			{ t: 'Historia clínica', d: 'Antecedentes, consultas y archivos de cada paciente.' },
			{ t: 'Insumos médicos', d: 'Stock de materiales con alertas de mínimo y vencimiento.' },
			{ t: 'Caja y seguros', d: 'Cobros, convenios y reportes de ingresos por profesional.' }
		],
		mock: {
			app: 'Consultorio',
			kpis: [['Citas hoy', '23'], ['Pacientes', '1.870'], ['Insumos bajos', '5']],
			cols: ['Hora', 'Paciente', 'Especialista', 'Estado'],
			rows: [
				['09:00', 'M. Quispe', 'Dra. Rojas', 'Atendido'],
				['09:30', 'J. Mamani', 'Dr. Vargas', 'En sala'],
				['10:00', 'R. Flores', 'Dra. Rojas', 'Confirmado'],
				['10:30', 'L. Choque', 'Dr. Vargas', 'Confirmado']
			],
			alert: 'Guantes de nitrilo: quedan 2 cajas'
		}
	},
	{
		slug: 'talleres-mecanicos',
		name: 'Talleres mecánicos',
		group: 'Industria y logística',
		icon: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
		tagline: 'Cada vehículo, cada repuesto, cada orden.',
		intro: 'Órdenes de trabajo, inventario de repuestos e historial por vehículo para talleres y lubricentros.',
		pains: ['Órdenes de trabajo en papel', 'Repuestos que no se cobran', 'Sin historial de cada vehículo'],
		features: [
			{ t: 'Órdenes de trabajo', d: 'Diagnóstico, repuestos, mano de obra y estado en tiempo real.' },
			{ t: 'Repuestos', d: 'Stock por código y compatibilidad con marcas y modelos.' },
			{ t: 'Historial por placa', d: 'Todo lo que se le hizo a cada vehículo.' },
			{ t: 'Avisos al cliente', d: 'Presupuesto y aviso de entrega por WhatsApp.' }
		],
		mock: {
			app: 'Taller',
			kpis: [['Órdenes abiertas', '12'], ['Entregas hoy', '5'], ['Repuestos', '3.410']],
			cols: ['Placa', 'Vehículo', 'Trabajo', 'Estado'],
			rows: [
				['2381-KDT', 'Toyota Hilux', 'Frenos', 'En curso'],
				['4120-PLR', 'Suzuki Swift', 'Afinado', 'Listo'],
				['1997-XAB', 'Nissan Frontier', 'Embrague', 'Repuesto'],
				['3305-GHM', 'Kia Rio', 'Aceite', 'Listo']
			],
			alert: 'Orden #742 esperando repuesto: kit de embrague'
		}
	},
	{
		slug: 'distribuidoras-y-mayoristas',
		name: 'Distribuidoras y mayoristas',
		group: 'Industria y logística',
		icon: 'M2 6h12v10H2zM14 10h4l4 4v2h-8zM6 19a2 2 0 1 0 0 .1M18 19a2 2 0 1 0 0 .1',
		tagline: 'Almacenes, rutas y preventa a la velocidad del rayo.',
		intro: 'Kardex multi-almacén, preventa móvil, rutas y cuentas por cobrar para distribuidoras y mayoristas.',
		pains: ['Un Excel por almacén', 'Pedidos por mensaje que se pierden', 'Cobranza sin seguimiento'],
		features: [
			{ t: 'Kardex multi-almacén', d: 'Entradas, salidas y transferencias con valoración en tiempo real.' },
			{ t: 'Preventa móvil', d: 'Los vendedores toman pedidos desde el celular, en ruta.' },
			{ t: 'Rutas y despacho', d: 'Planifica entregas por zona y por camión.' },
			{ t: 'Cuentas por cobrar', d: 'Saldos, vencimientos y cobranza por cliente y vendedor.' }
		],
		mock: {
			app: 'Distribuidora',
			kpis: [['Pedidos hoy', '86'], ['Almacenes', '3'], ['Por cobrar', 'Bs 94.500']],
			cols: ['Ruta', 'Vendedor', 'Pedidos', 'Monto'],
			rows: [
				['Norte', 'C. Gutiérrez', '24', 'Bs 18.320'],
				['Sur', 'P. Aguilar', '19', 'Bs 14.770'],
				['Centro', 'D. Torrez', '28', 'Bs 22.140'],
				['Plan 3000', 'S. Cruz', '15', 'Bs 9.860']
			],
			alert: 'Transferir 40 cajas: Almacén 2 → Almacén 1'
		}
	},
	{
		slug: 'constructoras',
		name: 'Constructoras',
		group: 'Industria y logística',
		icon: 'M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6',
		tagline: 'Materiales y herramientas bajo control en cada obra.',
		intro: 'Control de materiales por obra, préstamo de herramientas y avance de proyectos para constructoras.',
		pains: ['Materiales que se pierden entre obras', 'Herramientas sin responsable', 'Costos de obra que se descontrolan'],
		features: [
			{ t: 'Inventario por obra', d: 'Cada proyecto con su almacén, ingresos y consumos.' },
			{ t: 'Herramientas', d: 'Préstamos y devoluciones con responsable y fecha.' },
			{ t: 'Pedidos de obra', d: 'Solicitudes de material aprobadas desde la oficina.' },
			{ t: 'Costos', d: 'Presupuesto contra lo ejecutado, por partida.' }
		],
		mock: {
			app: 'Obras',
			kpis: [['Obras activas', '4'], ['Herramientas fuera', '37'], ['Avance prom.', '62%']],
			cols: ['Obra', 'Material', 'Consumo', 'Saldo'],
			rows: [
				['Edificio Sol', 'Cemento', '320 bolsas', '80'],
				['Casa Urbarí', 'Ladrillo 6h', '4.200 u', '1.300'],
				['Galpón Norte', 'Calamina', '96 u', '24'],
				['Edificio Sol', 'Fierro 1/2"', '210 barras', '45']
			],
			alert: 'Taladro #12 sin devolver hace 5 días'
		}
	},
	{
		slug: 'colegios-e-institutos',
		name: 'Colegios e institutos',
		group: 'Educación',
		icon: 'M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5',
		tagline: 'Inscripciones, pensiones y recursos en un solo lugar.',
		intro: 'Inscripciones, control de pensiones, inventario de material y equipos para unidades educativas e institutos.',
		pains: ['Pensiones atrasadas sin seguimiento', 'Inscripciones en planillas', 'Equipos y material sin control'],
		features: [
			{ t: 'Inscripciones', d: 'Estudiantes, cursos y documentos en línea.' },
			{ t: 'Pensiones', d: 'Planes de pago, mora y recibos automáticos.' },
			{ t: 'Inventario escolar', d: 'Laboratorios, computadoras y material didáctico.' },
			{ t: 'Comunicación', d: 'Avisos a padres por WhatsApp o correo.' }
		],
		mock: {
			app: 'Colegio',
			kpis: [['Estudiantes', '640'], ['Pensiones al día', '91%'], ['Equipos', '218']],
			cols: ['Curso', 'Estudiantes', 'Pagados', 'Mora'],
			rows: [
				['1.º Secundaria', '58', '54', '4'],
				['2.º Secundaria', '61', '57', '4'],
				['3.º Secundaria', '55', '49', '6'],
				['4.º Secundaria', '52', '50', '2']
			],
			alert: 'Recordatorio de pensión enviado a 16 familias'
		}
	},
	{
		slug: 'agropecuarias-y-veterinarias',
		name: 'Agropecuarias y veterinarias',
		group: 'Comercio',
		icon: 'M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l8-8',
		tagline: 'Insumos, lotes y clientes del campo, siempre al día.',
		intro: 'Inventario de semillas, fertilizantes y medicamentos veterinarios con lotes, vencimientos y crédito a productores.',
		pains: ['Productos con lote y vencimiento', 'Ventas a crédito por campaña', 'Fichas de mascotas en papel'],
		features: [
			{ t: 'Lotes y vencimientos', d: 'Agroquímicos y medicamentos con trazabilidad completa.' },
			{ t: 'Crédito por campaña', d: 'Ventas a productores con pago a la cosecha.' },
			{ t: 'Fichas veterinarias', d: 'Historial y vacunas de cada mascota o animal.' },
			{ t: 'Pedidos al por mayor', d: 'Precios por volumen y entregas en campo.' }
		],
		mock: {
			app: 'Agroveterinaria',
			kpis: [['Productos', '1.540'], ['Créditos activos', '38'], ['Vacunas hoy', '9']],
			cols: ['Producto', 'Lote', 'Stock', 'Vence'],
			rows: [
				['Semilla soya', 'S-204', '120 bolsas', '—'],
				['Glifosato 20 L', 'G-118', '46', '06/2027'],
				['Vacuna triple', 'V-332', '80 dosis', '03/2026'],
				['Alimento balanceado', 'A-071', '300 kg', '09/2026']
			],
			alert: 'Vacuna triple: lote V-332 vence en 60 días'
		}
	}
];

// Módulos que se combinan para armar cada sistema
export const modules = [
	{ t: 'Inventario y kardex', d: 'Entradas, salidas, transferencias y valoración en tiempo real.', size: 'lg' },
	{ t: 'Punto de venta', d: 'Ventas rápidas con lector de códigos e impresora de tickets.', size: 'md' },
	{ t: 'Compras y proveedores', d: 'Órdenes de compra y reposición sugerida.', size: 'sm' },
	{ t: 'Agenda y citas', d: 'Audiencias, citas o turnos con recordatorios.', size: 'sm' },
	{ t: 'Clientes y crédito', d: 'Historial, saldos y cuentas por cobrar.', size: 'md' },
	{ t: 'Reportes en vivo', d: 'Ventas, márgenes y rotación desde el celular.', size: 'lg' },
	{ t: 'Multi-sucursal', d: 'Varias tiendas o almacenes, un solo sistema.', size: 'sm' },
	{ t: 'Roles y permisos', d: 'Cada usuario ve solo lo que le corresponde.', size: 'sm' },
	{ t: 'Alertas automáticas', d: 'Vencimientos, mínimos y plazos, a tiempo.', size: 'md' },
	{ t: 'Respaldo en la nube', d: 'Tu información segura y disponible siempre.', size: 'sm' },
	{ t: 'Migración desde Excel', d: 'Empiezas con tus datos ya cargados.', size: 'sm' },
	{ t: 'Web y móvil', d: 'Computadora, tablet o celular.', size: 'md' }
];

export const rubroBySlug = (slug: string) => rubros.find((r) => r.slug === slug);
