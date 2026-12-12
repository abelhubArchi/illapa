// ─────────────────────────────────────────────────────────────
//  DATOS DE LA EMPRESA — reemplaza todo lo marcado con REEMPLAZAR
// ─────────────────────────────────────────────────────────────

export const site = {
	name: 'Illapa Tech',
	legalName: 'Innovaciones Tecnológicas Illapa S.R.L.',
	// Illapa: deidad andina (aymara) del rayo, el trueno y la lluvia
	tagline: 'La fuerza del rayo para tu negocio',
	description:
		'Illapa Tech: sistemas de inventario y gestión para todo tipo de emprendimientos en Bolivia, desde agendas jurídicas hasta control de abarrotes. Además software a medida, equipos, nube, datos e IA, ciberseguridad y soporte técnico.',
	url: 'https://illapatechbolivia.com',
	email: 'illapabolivia@gmail.com',
	phone: '+591 57109542',
	whatsapp: '59157109542',
	address: 'Edificio Gundlach, piso 10',
	city: 'La Paz',
	social: {
		linkedin: '', // REEMPLAZAR con el enlace; vacío = no se muestra
		facebook: '',
		instagram: ''
	}
};

export type Service = {
	id: string;
	n: string;
	title: string;
	short: string;
	points: string[];
	icon: string; // trazo SVG (viewBox 0 0 64 64)
};

export const services: Service[] = [
	{
		id: 'tienda',
		n: '01',
		title: 'Tienda y comercio exterior',
		short: 'Importamos y distribuimos tecnología de primera, al por mayor y menor.',
		points: ['Equipos, redes y gadgets', 'E-commerce y marketplaces', 'Garantía, plazos y recompra'],
		icon: 'M10 18h44l-5 24H15zM10 18l-3-8H2M20 52a3 3 0 1 0 0 .1M44 52a3 3 0 1 0 0 .1M18 28h28M20 35h24'
	},
	{
		id: 'software',
		n: '02',
		title: 'Software y servicios digitales',
		short: 'Construimos el software que tu operación necesita, a medida.',
		points: ['ERP, CRM, facturación y POS', 'Apps móviles y web', 'E-commerce, SEO y branding'],
		icon: 'M6 12h52v40H6zM6 22h52M24 32l-8 8 8 8M40 32l8 8-8 8M35 30l-6 20'
	},
	{
		id: 'nube',
		n: '03',
		title: 'Nube e infraestructura',
		short: 'Tu información disponible, respaldada y escalable.',
		points: ['Hosting, SaaS, PaaS, IaaS', 'Respaldo y recuperación', 'Centro de datos y colocation'],
		icon: 'M18 44a12 12 0 0 1 2-24 16 16 0 0 1 30 4 10 10 0 0 1-2 20zM24 52v6M32 52v6M40 52v6'
	},
	{
		id: 'datos',
		n: '04',
		title: 'Datos e inteligencia artificial',
		short: 'Convertimos datos en decisiones, predicciones y automatización.',
		points: ['BI, dashboards y KPI', 'Machine learning e IA generativa', 'Big data, IoT y tiempo real'],
		icon: 'M32 8a8 8 0 1 0 0 .1M12 52a6 6 0 1 0 0 .1M52 52a6 6 0 1 0 0 .1M32 16v14M32 30L14 48M32 30l18 18M18 52h28'
	},
	{
		id: 'ciber',
		n: '05',
		title: 'Ciberseguridad',
		short: 'Detectamos, respondemos y blindamos tu negocio, día y noche.',
		points: ['SOC 24/7 y respuesta a incidentes', 'Pentesting y hacking ético', 'Zero trust y cumplimiento'],
		icon: 'M32 4l22 8v16c0 14-10 26-22 32C20 54 10 42 10 28V12zM22 32l7 7 13-14'
	},
	{
		id: 'soporte',
		n: '06',
		title: 'Soporte técnico e instalaciones',
		short: 'Mantenemos todo funcionando: en taller, en sitio o remoto.',
		points: ['Mantenimiento y reparación', 'Redes, fibra y cableado', 'Videovigilancia y control de acceso'],
		icon: 'M40 8a12 12 0 0 0-10 18L8 48l8 8 22-22A12 12 0 0 0 56 24l-8 4-6-6 4-8a12 12 0 0 0-6-6z'
	},
	{
		id: 'consultoria',
		n: '07',
		title: 'Consultoría y formación',
		short: 'Guiamos tu transformación digital y capacitamos a tu equipo.',
		points: ['Transformación digital', 'Cursos y certificaciones', 'I+D+i e incubación de startups'],
		icon: 'M4 24L32 12l28 12-28 12zM14 29v13c0 4 8 8 18 8s18-4 18-8V29M60 24v16'
	},
	{
		id: 'alianzas',
		n: '08',
		title: 'Alianzas y licitaciones',
		short: 'Socio confiable para proyectos públicos y privados.',
		points: ['Leasing de equipos y licencias', 'Representación de marcas', 'Licitaciones y consorcios'],
		icon: 'M4 30l12-12 10 4 10-8 12 6 12 10M16 18l14 22 6-4M44 36l-8 8M38 30l-10 12M48 40l-6 6'
	}
];

export const catalog = [
	'Laptops',
	'Computadoras',
	'Servidores',
	'Smartphones',
	'Wearables',
	'Redes y wifi',
	'Almacenamiento',
	'Impresión',
	'Videovigilancia',
	'Domótica',
	'Drones',
	'Puntos de venta',
	'Consolas',
	'Energía y UPS',
	'Periféricos',
	'Gadgets'
];

export const steps = [
	{ t: 'Diagnóstico', d: 'Entendemos tu operación, tus riesgos y tus metas antes de proponer nada.' },
	{ t: 'Diseño', d: 'Definimos la solución, la arquitectura y el plan con tiempos y costos claros.' },
	{ t: 'Implementación', d: 'Instalamos, programamos e integramos con pruebas de calidad en cada fase.' },
	{ t: 'Soporte continuo', d: 'Monitoreamos, mantenemos y mejoramos. Tu tecnología nunca queda sola.' }
];

// Cifras: todas salen de lo que ofrece la empresa (no son datos de clientes).
export const stats = [
	{ value: 12, suffix: '+', label: 'rubros con sistema listo para adaptar' },
	{ value: 8, suffix: '', label: 'líneas de negocio integradas' },
	{ value: 24, suffix: '/7', label: 'monitoreo y soporte' },
	{ value: 100, suffix: '%', label: 'a medida de tu operación' }
];


export const courses = [
	{ tag: 'Ciberseguridad', t: 'Hacking ético y defensa', d: 'Pentesting, respuesta a incidentes y cultura de seguridad.' },
	{ tag: 'Datos', t: 'Analítica y Business Intelligence', d: 'Dashboards, KPI y toma de decisiones basada en datos.' },
	{ tag: 'IA', t: 'Inteligencia artificial aplicada', d: 'Machine learning, IA generativa y automatización.' },
	{ tag: 'Empresa', t: 'Transformación digital', d: 'Procesos, gobierno electrónico y gestión de proyectos.' }
];

// Escenarios: cómo cambia el día a día con un sistema Illapa (ejemplos, no testimonios).
export const scenarios = [
	{
		rubro: 'Estudio jurídico',
		before: 'Plazos anotados en cuadernos, expedientes en carpetas y audiencias que dependen de la memoria de alguien.',
		after: 'Agenda de audiencias con alertas, expedientes digitales por cliente y control de honorarios en un solo lugar.'
	},
	{
		rubro: 'Abarrotes y minimarket',
		before: 'Productos vencidos en el estante, faltantes que se descubren tarde y cuentas de caja que no cuadran.',
		after: 'Ventas con lector de código de barras, alertas de vencimiento y de reposición, y caja cerrada en minutos.'
	},
	{
		rubro: 'Distribuidora',
		before: 'Un Excel por almacén, pedidos por mensaje y stock que nadie sabe con certeza.',
		after: 'Kardex en todos los almacenes en tiempo real, preventa desde el celular y reportes por ruta y vendedor.'
	}
];

// Preguntas frecuentes basadas en el objeto de la empresa. Revisa que reflejen tus condiciones reales.
export const faqs = [
	{
		q: '¿Hacen sistemas de inventario para cualquier tipo de negocio?',
		a: 'Sí. Partimos de una base probada (inventario, ventas, compras, clientes, reportes) y la adaptamos a tu rubro: un estudio jurídico necesita agenda y expedientes; un minimarket, vencimientos y lector de códigos.'
	},
	{
		q: '¿Puedo pasar mis datos desde Excel o desde otro sistema?',
		a: 'Sí. Hacemos la migración de tus productos, clientes y saldos para que empieces sin volver a cargar todo a mano.'
	},
	{
		q: '¿Lo puedo usar desde el celular?',
		a: 'Sí. Desarrollamos sistemas web que funcionan en computadora, tablet y celular, y apps móviles cuando el negocio lo necesita.'
	},
	{
		q: '¿Cuánto tarda en estar listo mi sistema?',
		a: 'Depende del alcance. Después del diagnóstico inicial te damos un cronograma claro, con entregas por etapas para que empieces a usarlo cuanto antes.'
	},
	{
		q: '¿Mis datos están seguros?',
		a: 'Trabajamos con respaldos en la nube, usuarios con roles y permisos, y buenas prácticas de ciberseguridad, que es otra de nuestras especialidades.'
	},
	{
		q: '¿También venden los equipos: computadoras, impresoras, lectores?',
		a: 'Sí. Te entregamos la solución completa: equipos, lectores de código de barras, impresoras de tickets, redes, instalación y soporte técnico.'
	}
];
