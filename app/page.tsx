"use client";

import { AnimatePresence, motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Menu, Play, X } from "lucide-react";
import Image, { getImageProps } from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import manifestoPhoto from "../img/fondo contacto.png";
import mobileContactBackground from "../img/vertical principal.jpg";
import { DeveloperCredit } from "./developer-credit";
import { MethodJourney } from "./method-journey";
import { MobileCardRail } from "./mobile-card-rail";
import { PitaCharacter, PlanPita } from "./pita-character";
import { PlanTip } from "./plan-tip";
import { PitaInSection, PitaWelcome } from "./pita-guide";
import { useSectionMotion } from "./scroll-effects";
import { siteConfig } from "./site-config";
import { serviceGroups } from "./services";
import { CustomPlan } from "./custom-plan";

function ContactBackground() {
	const options = { alt: "", fill: true, sizes: "100vw" };
	const { props: desktopProps } = getImageProps({ ...options, src: "/images/foto-principal.png" });
	const { props: mobileProps } = getImageProps({ ...options, src: mobileContactBackground });

	return (
		<picture className="banner-picture">
			<source media="(max-width: 900px)" srcSet={mobileProps.srcSet} sizes={mobileProps.sizes} />
			<img {...desktopProps} alt="" className="final-cta-background" />
		</picture>
	);
}

const navItems = [
	["Inicio", "#top"],
	["Servicios", "#servicios"],
	["Proyectos", "#trabajo"],
	["Nuestro proceso", "#proceso"],
	["Manifiesto", "#nosotros"],
	["Planes", "#planes"],
	["Contacto", "#contacto"],
];

const projects = [
	{
		title: "Casa Saénz",
		image: "/images/portfolio/serie-domingo.jpg",
		reelUrl: "https://www.instagram.com/reel/DdRsJfatp4W/",
		views: 28098,
		previewSrc: "/videos/serie-domingo-original-preview.mp4",
	},
	{
		title: "Casa Saénz",
		image: "/images/portfolio/rituales-am.jpg",
		reelUrl: "https://www.instagram.com/reel/DZGecASAmCN/",
		views: 10889,
		previewSrc: "/videos/rituales-am-preview.mp4",
	},
	{
		title: "Casa Saénz",
		image: "/images/portfolio/mesa-abierta.jpg",
		reelUrl: "https://www.instagram.com/reel/DYXStABD4cI/",
		views: 35968,
		previewSrc: "/videos/mesa-abierta-preview.mp4",
	},
	{
		title: "Green Eat",
		image: "/images/portfolio/green-eat-1.jpg",
		reelUrl: "https://www.instagram.com/reel/DZFq5TJCX4t/",
		views: 5717,
		previewSrc: "/videos/green-eat-1-preview.mp4",
	},
	{
		title: "Green Eat",
		image: "/images/portfolio/green-eat-2.jpg",
		reelUrl: "https://www.instagram.com/reel/DYSKtqblZki/",
		views: 8370,
		previewSrc: "/videos/green-eat-2-preview.mp4",
	},
	{
		title: "Green Eat",
		image: "/images/portfolio/green-eat-3.jpg",
		reelUrl: "https://www.instagram.com/reel/DUqVR-Hkae_/",
		views: 1724,
		previewSrc: "/videos/green-eat-3-preview.mp4",
	},
	{
		title: "Green Eat",
		image: "/images/portfolio/green-eat-4.jpg",
		reelUrl: "https://www.instagram.com/reel/Dgdf_ngibUO/",
		views: 887,
		previewSrc: "/videos/green-eat-4-preview.mp4",
	},
	{
		title: "Tea Connection",
		image: "/images/portfolio/tea-connection-1.jpg",
		reelUrl: "https://www.instagram.com/reel/Decq0URJ044/",
		views: 1994,
		previewSrc: "/videos/tea-connection-1-preview.mp4",
	},
	{
		title: "Tea Connection",
		image: "/images/portfolio/tea-connection-2.jpg",
		reelUrl: "https://www.instagram.com/reel/Dcy00Hgp77J/",
		views: 2082,
		previewSrc: "/videos/tea-connection-2-preview.mp4",
	},
	{
		title: "Tea Connection",
		image: "/images/portfolio/tea-connection-3.jpg",
		reelUrl: "https://www.instagram.com/reel/DaTgiuAlOn_/",
		views: 888,
		previewSrc: "/videos/tea-connection-3-preview.mp4",
	},
	{
		title: "Tea Connection",
		image: "/images/portfolio/tea-connection-4.jpg",
		reelUrl: "https://www.instagram.com/reel/DZK3_hEFDWb/",
		views: 3885,
		previewSrc: "/videos/tea-connection-4-preview.mp4",
	},
	{
		title: "Tea Connection",
		image: "/images/portfolio/tea-connection-5.jpg",
		reelUrl: "https://www.instagram.com/reel/DY4u2nBj6rI/",
		views: 4554,
		previewSrc: "/videos/tea-connection-5-preview.mp4",
	},
	{
		title: "Las Gracias",
		image: "/images/portfolio/las-gracias.jpg",
		reelUrl: "https://www.instagram.com/reel/DgQDwpIMyjH/",
		views: 152,
		previewSrc: "/videos/las-gracias-preview.mp4",
	},
	{
		title: "Nush",
		image: "/images/portfolio/nush-1.jpg",
		reelUrl: "https://www.instagram.com/reel/DR768X4kpHW/",
		views: 902,
		previewSrc: "/videos/nush-1-preview.mp4",
	},
	{
		title: "Nush",
		image: "/images/portfolio/nush-2.jpg",
		reelUrl: "https://www.instagram.com/reel/DL7qJ-QsK2y/",
		views: 562,
		previewSrc: "/videos/nush-2-preview.mp4",
	},
	{
		title: "Nush",
		image: "/images/portfolio/nush-3.jpg",
		reelUrl: "https://www.instagram.com/reel/DLI2cYhy2oW/",
		views: 981,
		previewSrc: "/videos/nush-3-preview.mp4",
	},
	{
		title: "McDonald’s",
		image: "/images/portfolio/mcdonalds.jpg",
		reelUrl: "https://www.instagram.com/reel/DYDVpmzvFKh/",
		views: 477,
		previewSrc: "/videos/mcdonalds-preview.mp4",
	},
];

const projectCompanies = [...new Set(projects.map((project) => project.title))];
const projectsByViews = [...projects].sort((first, second) => second.views - first.views);

function ReelCard({ project, active, preparePoster, onPreviewChange, onOpen }: {
	project: (typeof projects)[number];
	active: boolean;
	preparePoster: boolean;
	onPreviewChange: (active: boolean) => void;
	onOpen: () => void;
}) {
	const video = useRef<HTMLVideoElement>(null);
	const [playing, setPlaying] = useState(false);
	const showVideo = active && playing;

	useEffect(() => {
		const preview = video.current;
		if (!preview) return;

		if (active) {
			void preview.play().catch(() => {
				if (preview.paused) setPlaying(false);
			});
		} else {
			preview.pause();
			if (preview.currentTime !== 0) preview.currentTime = 0;
		}
	}, [active]);

	return (
		<article className="project">
			<Image src={project.image} alt="" fill sizes="(max-width: 560px) 82vw, clamp(250px, 21vw, 300px)" loading={preparePoster ? "eager" : "lazy"} draggable={false} />
			{project.previewSrc && (
				<video
					ref={video}
					className={showVideo ? "project-preview is-playing" : "project-preview"}
					src={project.previewSrc}
					preload="metadata"
					playsInline
					muted
					loop
					aria-hidden="true"
					onPlaying={(event) => setPlaying(!event.currentTarget.paused)}
					onPause={(event) => {
						if (event.currentTarget.paused) setPlaying(false);
					}}
					onError={() => onPreviewChange(false)}
				/>
			)}
			<div className="project-overlay">
				<h3>{project.title}</h3>
			</div>
			<button
				className="project-button"
				type="button"
				aria-label={`Abrir video de ${project.title}`}
				aria-haspopup="dialog"
				onClick={onOpen}
				onPointerEnter={(event) => {
					if (project.previewSrc && event.pointerType === "mouse" && event.buttons === 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
						onPreviewChange(true);
					}
				}}
				onPointerLeave={() => onPreviewChange(false)}
			>
				<span className="project-preview-toggle"><Play size={15} aria-hidden="true" /></span>
			</button>
		</article>
	);
}

function ReelDialog({ project, onClose }: { project: (typeof projects)[number]; onClose: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const videoSrc = project.previewSrc?.replace(/-preview\.mp4$/, ".mp4");

	useEffect(() => {
		const modal = dialog.current;
		if (!modal) return;
		if (!modal.open) modal.showModal();
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => { document.body.style.overflow = previousOverflow; };
	}, []);

	return (
		<dialog
			ref={dialog}
			className="reel-dialog"
			aria-labelledby="reel-dialog-title"
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) event.currentTarget.close();
			}}
		>
			<div className="reel-dialog-content">
				<div className="reel-dialog-header">
					<h3 id="reel-dialog-title">{project.title}</h3>
					<button type="button" className="reel-dialog-close" aria-label="Cerrar video" onClick={() => dialog.current?.close()}>
						<X size={20} aria-hidden="true" />
					</button>
				</div>
				{videoSrc ? (
					<video className="reel-dialog-video" src={videoSrc} poster={project.image} controls autoPlay playsInline aria-label={`Video de ${project.title}`} />
				) : (
					<div className="reel-dialog-poster">
						<Image src={project.image} alt={`Portada de ${project.title}`} fill sizes="(max-width: 460px) 90vw, 420px" />
					</div>
				)}
				<a className="reel-dialog-link" href={project.reelUrl} target="_blank" rel="noopener noreferrer">
					Ver en Instagram <ArrowUpRight size={14} aria-hidden="true" />
				</a>
			</div>
		</dialog>
	);
}

const steps = [
	["Descubrimos", "Cafecito en mano y nos ponemos a charlar sobre tu negocio para entenderlo en profundidad", "descubrimos"],
	["Planificamos", "Definimos qué, cómo y cuándo comunicar", "planificamos"],
	["Producimos", "Spoiler: la parte más divertida (; nos ponemos manos a la obra y le damos play", "producimos"],
	["Publicamos", "Editamos y dejamos todo listo para distribuir el contenido según lo que planificamos", "publicamos"],
	["Evolucionamos", "Lo que no se mide no se mejora (: es la parte más aburrida pero la más importante porque nos ayuda a ajustar la estrategia", "evolucionamos"],
] as const;

const manifesto = [
	"No perseguimos la viralidad por la viralidad misma. Creemos que una marca no se construye a partir de un contenido que explota un día, sino de una presencia constante, una comunidad activa y una comunicación que genera confianza.",
	"Porque las redes sociales no son solamente una vidriera: son una oportunidad para construir relaciones, mostrar lo que una marca tiene para ofrecer y acompañar su crecimiento a lo largo del tiempo.",
];

const showCustomPlan = false;

const plans = [
	{
		tone: "plata",
		name: "Plata",
		tag: "Esencial",
		tip: "Necesito ordenar y profesionalizar mis redes.",
		monthly: "8 contenidos mensuales",
		formats: [
			"2 reels editados a partir de material proporcionado por el cliente.",
			"2 carruseles o publicaciones gráficas.",
			"4 secuencias de stories.",
		],
		items: [
			"Planificación estratégica y búsqueda de ideas de contenido.",
			"Guionado, edición y diseño de piezas.",
			"Redacción de copies y publicación.",
			"Moderación de comentarios y mensajes.",
		],
	},
	{
		tone: "oro",
		name: "Oro",
		tag: "En crecimiento",
		tip: "Quiero mostrar más, generar contenido propio y crecer.",
		monthly: "12 contenidos mensuales",
		formats: [
			"3 reels.",
			"3 carruseles o publicaciones gráficas.",
			"6 secuencias de stories.",
		],
		items: [
			"Planificación estratégica y búsqueda de ideas de contenido.",
			"Producción de contenido audiovisual: 1 jornada de hasta 2 horas.",
			"Guionado, grabación, edición y diseño de piezas.",
			"Redacción de copies y publicación.",
			"Moderación de comentarios y mensajes.",
			"Reporte trimestral de métricas.",
		],
	},
	{
		tone: "diamante",
		name: "Diamante",
		tag: "Experiencia completa",
		tip: "Quiero delegar y tener una estrategia integral.",
		monthly: "16 contenidos mensuales",
		formats: [
			"4 reels.",
			"4 carruseles o publicaciones gráficas.",
			"8 secuencias de stories.",
		],
		items: [
			"Planificación estratégica y búsqueda de ideas de contenido.",
			"Producción de contenido audiovisual: hasta 2 jornadas de 2 horas cada una.",
			"Guionado, grabación, edición y diseño de piezas.",
			"Redacción de copies y publicación.",
			"Moderación de comentarios y mensajes.",
			"Creación y configuración de respuestas rápidas.",
			"Optimización de biografía y perfil de Instagram.",
			"Reporte mensual de métricas.",
		],
	},
] as const;

const workingGuide = [
	{
		title: "Primero, nos conocemos.",
		paragraphs: [
			"Todo empieza con un formulario para que podamos conocer tu negocio, entender tus necesidades y empezar a entrar en terreno. Después coordinamos una meet para conversar, definir objetivos y establecer los lineamientos de trabajo.",
		],
	},
	{
		title: "Planificamos antes de crear.",
		paragraphs: [
			"Trabajamos con un mes de anticipación. Durante el mes en curso desarrollamos la estrategia y el calendario de contenidos del mes siguiente.",
			"Te presentamos las ideas, los formatos, los enfoques y los objetivos de cada pieza para que sepas qué vamos a comunicar y por qué. Una vez aprobado el calendario, pasamos a la siguiente etapa.",
		],
	},
	{
		title: "¡Manos a la obra!",
		paragraphs: [
			"Con las ideas aprobadas, comenzamos la producción. Según el pack que hayas elegido, podemos encargarnos de las grabaciones presenciales o trabajar con el material que nos proporciones.",
			"Después viene la edición de los videos, el diseño de las piezas gráficas y el desarrollo de los copies. Cada contenido contempla hasta dos rondas de correcciones.",
		],
	},
	{
		title: "Aprobamos y salimos a jugar.",
		paragraphs: [
			"Te presentamos los contenidos terminados para su revisión y aprobación final. Una vez aprobados y con el servicio abonado, dejamos todo listo para su publicación.",
		],
	},
	{
		title: "¿Cómo trabajamos con los pagos?",
		paragraphs: [
			"El primer mes trabajamos con una modalidad 50/50: abonás el 50% al comenzar y el 50% restante antes de la entrega final o publicación de los contenidos.",
			"A partir del segundo mes, trabajamos con pago anticipado. Cada vez que presentamos el calendario de contenidos del período siguiente, se abona el 100% del servicio para dar comienzo a la producción.",
			"Así podemos organizar los tiempos, reservar los espacios de trabajo y dedicarnos a crear sin dejar nada librado a último momento.",
		],
	},
	{
		title: "Si tu pack incluye gestión de comunidad…",
		paragraphs: [
			"¡También estamos del otro lado de la pantalla!",
			"La moderación de comentarios y mensajes directos se realiza de lunes a viernes, de 11 a 13 h y de 16 a 18 h. Los mensajes recibidos fuera de esos horarios se responden durante el próximo bloque de moderación disponible.",
			"Eso sí: no realizamos atención al cliente. Los reclamos, las reservas, las consultas comerciales y las ventas se derivan al equipo correspondiente de tu negocio.",
		],
	},
	{
		title: "Para que todo fluya, necesitamos trabajar en equipo.",
		paragraphs: [
			"Los tiempos de entrega de materiales, revisiones y aprobaciones son fundamentales para cumplir con el calendario.",
			"Si el material o las aprobaciones no llegan en los plazos acordados, las publicaciones afectadas podrán reprogramarse según nuestra disponibilidad. Esto no modifica el compromiso de pago del servicio contratado, ya que la planificación y el trabajo correspondiente se realizaron en tiempo y forma.",
			"Los contenidos pendientes no se trasladan automáticamente al período siguiente.",
			"Si contrataste gestión de comunidad, la moderación continúa durante todo el período acordado, independientemente de que haya publicaciones nuevas o demoras en la producción.",
		],
	},
	{
		title: "Cada marca tiene su propia voz.",
		paragraphs: [
			"Queremos que la comunicación se sienta auténtica y represente a tu negocio. Por eso, si todavía no tenés un manual de tono y voz, vamos a construir uno juntos.",
			"También vamos a necesitar que nos compartas las preguntas frecuentes de tu negocio y sus respectivas respuestas. Nadie conoce mejor tu producto o servicio que vos, y queremos que esa información llegue a tu comunidad de la manera correcta.",
		],
	},
];

const faqs: ReadonlyArray<readonly [question: string, answer: string, link?: string]> = [
	["¿Con qué tipo de negocios trabajan?", "Nos especializamos hace tres años en el rubro de la gastronomía, pero si nos definimos nos limitamos (como dijo el poeta contemporáneo Chino Darín), así que no tengas miedo en escribirnos y lo vemos juntos!"],
	["¿Hacen grabaciones presenciales?", "¡Claro que siiii! (Y es lo que más nos divierte)."],
	["¿Puedo contratar solo producción de contenido?", "Obvio, podés pedirnos contenido UGC y utilizarlo a tu gusto."],
	["¿Los planes incluyen publicidad paga?", "No ): No trabajamos con pauta, todo el contenido es orgánico (y por ende sus resultados)."],
	["¿Puedo pedir un servicio personalizado?", "Pensamos packs cerrados que consideramos funcionales, pero si no se ajustan a tus necesidades obvio podés pedirnos tu servicio personalizado (;"],
	["¿En qué zonas trabajan?", "Por el momento solo CABA."],
	["¿Cómo empezamos?", "Nos mandás un mensajito, coordinamos una primera llamada para conocer tus necesidades, establecemos los lineamientos de trabajo y ¡le damos para adelante!"],
	["¿Emiten factura?", "¡Claro que siiii!"],
	["¿Con qué equipamiento cuentan?", "iPhone 16 Pro Max, micrófono DJI Mic 2, trípode Ulanzi Mt84 y flash.", "https://meli.la/2u8BCy9"],
];

function TitleDot() {
	return <span className="title-dot"><span className="sr-only">.</span></span>;
}

function ServiceCard({ group, index }: { group: (typeof serviceGroups)[number]; index: number }) {
	return (
		<article className="service" data-service-scroll>
			<div className="service-head">
				<span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
				<h3>{group.title[0]}<br />{group.title[1]}</h3>
			</div>
			<ul role="list">{group.items.map((item) => <li key={item.id}>{item.label}</li>)}</ul>
		</article>
	);
}

function PlanCard({ plan, index, href }: { plan: (typeof plans)[number]; index: number; href: string }) {
	return (
		<article className="plan pack">
			<div className="pack-header">
				<span className="pack-index">{String(index + 1).padStart(2, "0")} · Pack</span>
				<div className="pack-labels">
					<span className="pack-tag">{plan.tag}</span>
					<PlanTip name={plan.name}>{plan.tip}</PlanTip>
				</div>
			</div>
			<div className="plan-heading">
				<PlanPita tone={plan.tone} />
				<div>
					<h3 className="pack-name">{plan.name}</h3>
					<p>{plan.monthly}</p>
				</div>
			</div>
			<ul className="pack-formats" role="list">
				{plan.formats.map((format) => <li key={format}>{format}</li>)}
			</ul>
			<ul className="plan-features" role="list">
				{plan.items.map((item) => <li key={item}>{item}</li>)}
			</ul>
			<a
				className="plan-button"
				href={href}
				target="_blank"
				rel="noreferrer"
			>
				Consultar este plan{" "}
				<ArrowUpRight size={17} />
			</a>
		</article>
	);
}

function WorkGuideCard({ title, paragraphs, index, active, onOpen }: (typeof workingGuide)[number] & {
	index: number;
	active: boolean;
	onOpen: () => void;
}) {
	const [hovered, setHovered] = useState(false);
	const number = String(index + 1).padStart(2, "0");
	const flipped = hovered || active;

	return (
		<article
			className="work-guide-card"
			data-flipped={flipped}
			onPointerEnter={(event) => {
				if (event.pointerType === "mouse") setHovered(true);
			}}
			onPointerLeave={() => setHovered(false)}
			onKeyDown={(event) => {
				if (event.key === "Escape") setHovered(false);
			}}
		>
			<div className="work-guide-flip" aria-hidden="true">
				<div className="work-guide-face work-guide-front" aria-hidden={flipped}>
					<span className="work-guide-index">{number}.</span>
					<div>
						<h3>{title}</h3>
						<p className="work-guide-action">Ver detalles <ArrowUpRight size={15} aria-hidden="true" /></p>
					</div>
				</div>
				<div className="work-guide-face work-guide-back" aria-hidden={!flipped}>
					<div className="work-guide-card-title"><span>{number}.</span><h3>{title}</h3></div>
					<p className="work-guide-excerpt">{paragraphs[0]}</p>
					<p className="work-guide-action">Leer completo <ArrowUpRight size={15} aria-hidden="true" /></p>
				</div>
			</div>
			<button
				className="work-guide-toggle"
				type="button"
				aria-haspopup="dialog"
				aria-label={`Leer completo ${number}. ${title}`}
				onClick={onOpen}
			/>
		</article>
	);
}

function WorkGuideDialog({ index, onClose }: { index: number; onClose: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const titleId = useId();
	const { title, paragraphs } = workingGuide[index];

	useEffect(() => {
		const modal = dialog.current;
		if (modal && !modal.open) modal.showModal();
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => { document.body.style.overflow = previousOverflow; };
	}, []);

	return (
		<dialog ref={dialog} className="work-guide-dialog" aria-labelledby={titleId} onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) event.currentTarget.close();
			}}>
			<div className="work-guide-dialog-content">
				<div className="work-guide-dialog-heading">
					<div>
						<p className="work-guide-dialog-index">{String(index + 1).padStart(2, "0")}.</p>
						<h3 id={titleId}>{title}</h3>
					</div>
					<button type="button" className="work-guide-dialog-close" aria-label="Cerrar detalles" onClick={() => dialog.current?.close()}>
						<X size={20} aria-hidden="true" />
					</button>
				</div>
				{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
			</div>
		</dialog>
	);
}

export default function Home() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [winking, setWinking] = useState(false);
	const [companyFilter, setCompanyFilter] = useState<string | null>(null);
	const [preparePosters, setPreparePosters] = useState(false);
	const [activePreview, setActivePreview] = useState<string | null>(null);
	const [openedReel, setOpenedReel] = useState<(typeof projects)[number] | null>(null);
	const [openedGuide, setOpenedGuide] = useState<number | null>(null);

	const whatsapp = (message: string) => `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;

	const planLink = (name: string) => whatsapp(`Hola, ${siteConfig.brand}. Quiero consultar por el plan ${name}.`);

	const portfolioRailRef = useRef<HTMLDivElement>(null);
	const portfolioRef = useRef<HTMLElement>(null);
	const pageRef = useRef<HTMLElement>(null);
	const menuToggle = useRef<HTMLButtonElement>(null);
	const mobileMenu = useRef<HTMLElement>(null);
	const winkTimer = useRef<number | null>(null);
	const { scrollY } = useScroll();
	const heroDrift = useTransform(scrollY, [0, 520], [0, -64]);
	const heroLine = useTransform(scrollY, [0, 520], [0.07, 1]);
	const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
	const visibleProjects = companyFilter ? projects.filter((project) => project.title === companyFilter) : projectsByViews;

	useSectionMotion(pageRef, scrollY);

	useEffect(() => () => {
		if (winkTimer.current !== null) window.clearTimeout(winkTimer.current);
	}, []);

	function exploreWork(event: MouseEvent<HTMLAnchorElement>) {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		if (winkTimer.current !== null) return;

		const destination = event.currentTarget.hash;
		setWinking(true);
		winkTimer.current = window.setTimeout(() => {
			winkTimer.current = null;
			setWinking(false);
			if (window.location.hash === destination) {
				portfolioRef.current?.scrollIntoView();
			} else {
				window.location.hash = destination;
			}
		}, 440);
	}

	useEffect(() => {
		const portfolio = portfolioRef.current;
		if (!portfolio || !("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setPreparePosters(true);
			observer.disconnect();
		}, { rootMargin: "650px 0px" });
		observer.observe(portfolio);
		return () => observer.disconnect();
	}, []);

	function movePortfolio(direction: number) {
		const rail = portfolioRailRef.current;
		if (!rail) return;
		const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		rail.scrollBy({ left: rail.clientWidth * 0.85 * direction, behavior: instant ? "instant" : "smooth" });
	}

	function handleMenuKeys(event: KeyboardEvent<HTMLElement>) {
		if (!menuOpen) return;

		if (event.key === "Escape") {
			event.preventDefault();
			setMenuOpen(false);
			menuToggle.current?.focus();
		}

		if (event.key !== "Tab") return;
		const toggle = menuToggle.current;
		const lastLink = mobileMenu.current?.querySelector<HTMLAnchorElement>("a:last-of-type");
		const current = document.activeElement;
		if (event.shiftKey && current === toggle && lastLink) {
			event.preventDefault();
			lastLink.focus();
		} else if (!event.shiftKey && current === lastLink && toggle) {
			event.preventDefault();
			toggle.focus();
		}
	}

	return (
		<MotionConfig reducedMotion="user">
		<main ref={pageRef} onKeyDown={handleMenuKeys}>
			<a className="skip-link" href="#contenido">Saltar al contenido</a>
			<header className="nav">
				<a className="brand" href="#top" aria-label={`${siteConfig.brand}, ir al inicio`}>
					<picture>
						<source media="(max-width: 440px)" srcSet="/brand/icons/budare-b-dark.svg" width="476" height="476" />
						<Image className="nav-logo" src="/brand/logos/budare-logotipo-dark.svg" alt="" width={800} height={290} loading="eager" />
					</picture>
				</a>
				<nav className="nav-links" aria-label="Navegación principal">{navItems.map(([label, href], index) => <a key={`nav-${href}-${index}`} href={href}>{label}</a>)}</nav>
				<a className="nav-cta" href={whatsapp(`Hola, ${siteConfig.brand}. Estoy interesado en conocer sus servicios.`)} target="_blank" rel="noreferrer">Charlemos <ArrowUpRight size={15} /></a>
				<button ref={menuToggle} type="button" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls={menuOpen ? "mobile-navigation" : undefined} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>{menuOpen ? <X /> : <Menu />}</button>
			</header>

			<AnimatePresence>
				{menuOpen && (
					<motion.nav
						ref={mobileMenu}
						id="mobile-navigation"
						className="mobile-menu"
						aria-label="Navegación móvil"
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
					>
						<div className="mobile-menu-links">
							{navItems.map(([label, href], index) => (
								<a key={`mobile-nav-${href}-${index}`} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
							))}
						</div>
						<div className="mobile-menu-pita" aria-hidden="true">
							<PitaCharacter pose="menu" />
						</div>
					</motion.nav>
				)}
			</AnimatePresence>

			<section className="hero" id="top">
				<motion.div className="hero-texture" aria-hidden="true" style={{ y: heroDrift }} />
				<div className="hero-scroll-line" aria-hidden="true">
					<motion.span style={{ scaleX: heroLine }} />
				</div>
				<div className="hero-content" id="contenido" tabIndex={-1} data-scroll-reveal>
					<p className="eyebrow light">DIGITAL &amp; CREATIVE STUDIO - CIUDAD AUTÓNOMA DE BUENOS AIRES</p>
					<h1>Acá se cocinan <em>grandes ideas<TitleDot /></em></h1>
					<p className="hero-subtitle">Combinamos estrategia, creatividad y producción audiovisual para acercar tu negocio a la comunidad en línea.</p>
					<div className="hero-actions">
						<a className="button button-accent" href={whatsapp(`Hola, ${siteConfig.brand}. Quiero potenciar mi marca con sus servicios.`)} target="_blank" rel="noreferrer">Charlemos <ArrowUpRight size={18} /></a>
						<a className="text-link light-link" href="#trabajo" onClick={exploreWork}>Chusmeá nuestro laburo <ArrowDownRight size={17} /></a>
					</div>
				</div>
				<PitaWelcome winking={winking} />
			</section>

			<section className="manifesto section-pad" id="servicios" data-scene>
				<div className="pita-section-heading">
					<header className="services-heading">
						<p className="eyebrow">01 / Servicios</p>
						<h2 data-scene-title>Nos ocupamos de tus redes, <br />de principio a fin<TitleDot /></h2>
					</header>
					<PitaInSection section="servicios" label="Servicios" message="Acá vas a ver cómo unimos estrategia, contenido y producción para darle forma a tu marca." />
				</div>
				<MobileCardRail label="Servicios" className="services-grid">
					{serviceGroups.map((group, index) => <ServiceCard key={group.title[0]} group={group} index={index} />)}
				</MobileCardRail>
			</section>

			<section className="portfolio section-pad" id="trabajo" ref={portfolioRef} data-scene>
				<div className="portfolio-heading">
					<div className="portfolio-story">
						<div className="portfolio-copy">
							<p className="eyebrow">02 / Selección</p>
							<h2 data-scene-title>Ideas que toman forma<TitleDot /></h2>
						</div>
						<PitaInSection section="seleccion" label="Selección" message="Estos son algunos de nuestros reels. Deslizá para explorar o elegí una marca." />
					</div>
					<div className="portfolio-filters" role="group" aria-label="Filtrar proyectos por empresa">
						{[null, ...projectCompanies].map((company) => (
							<button
								key={company ?? "all"}
								type="button"
								aria-pressed={companyFilter === company}
								onClick={() => {
									portfolioRailRef.current?.scrollTo({ left: 0, behavior: "instant" });
									setCompanyFilter(company);
									setActivePreview(null);
								}}
							>
								{company ?? "Todos"}
							</button>
						))}
					</div>
					<div className="portfolio-controls">
						<button type="button" aria-label="Ver proyectos anteriores" onClick={() => movePortfolio(-1)}>←</button>
						<button type="button" aria-label="Ver siguientes proyectos" onClick={() => movePortfolio(1)}>→</button>
					</div>
				</div>
				<div className="portfolio-grid">
					<div
						ref={portfolioRailRef}
						className="portfolio-rail" data-scroll-reveal data-scene-items
						onClickCapture={(event) => {
							if (event.detail !== 0 && dragRef.current.moved) {
								event.preventDefault();
								event.stopPropagation();
							}
						}}
						onPointerDown={(event) => {
							dragRef.current.moved = false;
							if (event.pointerType === "touch" || event.button !== 0) return;
							const rail = event.currentTarget;
							dragRef.current = { active: true, startX: event.clientX, scrollLeft: rail.scrollLeft, moved: false };
						}}
						onPointerMove={(event) => {
							if (!dragRef.current.active) return;
							const delta = event.clientX - dragRef.current.startX;
							if (!dragRef.current.moved) {
								if (Math.abs(delta) <= 6) return;
								dragRef.current.moved = true;
								event.currentTarget.setPointerCapture(event.pointerId);
								event.currentTarget.classList.add("is-dragging");
							}
							event.currentTarget.scrollLeft = dragRef.current.scrollLeft - delta;
						}}
						onPointerLeave={() => {
							if (!dragRef.current.moved) dragRef.current.active = false;
						}}
						onPointerUp={(event) => {
							dragRef.current.active = false;
							event.currentTarget.classList.remove("is-dragging");
						}}
						onPointerCancel={(event) => {
							dragRef.current.active = false;
							event.currentTarget.classList.remove("is-dragging");
						}}
					>
						{visibleProjects.map((project) => (
							<div className="project-slot" key={project.reelUrl}>
								<ReelCard
									project={project}
									preparePoster={preparePosters}
									active={!openedReel && activePreview === project.reelUrl}
									onPreviewChange={(active) => {
										setActivePreview((current) => {
											if (active) return project.reelUrl;
											return current === project.reelUrl ? null : current;
										});
									}}
									onOpen={() => {
										setActivePreview(null);
										setOpenedReel(project);
									}}
								/>
							</div>
						))}
					</div>
				</div>
				{openedReel && <ReelDialog project={openedReel} onClose={() => setOpenedReel(null)} />}
			</section>

			<section className="process section-pad" id="proceso" data-scene>
				<MethodJourney steps={steps}>
					<div className="process-heading">
						<p className="eyebrow">03 / Método</p>
						<h2>Toda gran idea tiene su receta<TitleDot /></h2>
					</div>
				</MethodJourney>
			</section>

			<section className="about section-pad" id="nosotros" data-scene>
				<div className="pita-section-heading">
					<div className="about-title">
						<p className="eyebrow">04 / Manifiesto</p>
						<h2 data-scene-title>El valor de las buenas ideas<TitleDot /></h2>
					</div>
					<PitaInSection section="nosotros" label="Manifiesto" message={`Acá podés leer en qué creemos y conocer a Alex y Agus, las dos personas detrás de ${siteConfig.editorialName}`} />
				</div>
				<div className="manifesto-editorial">
					<h3 className="manifesto-lead">En {siteConfig.editorialName} apostamos por las ideas propias, la creatividad y las conexiones reales.</h3>
					<div className="manifesto-image" data-scroll-reveal>
						<Image src={manifestoPhoto} alt="Agus y Alex en una mesa de restaurante" fill sizes="(max-width: 930px) 94vw, 860px" />
					</div>
					<div className="manifesto-copy" data-scene-items>
						<p>Nuestra forma de trabajar parte de la <span className="brand-underline">inteligencia artesanal</span>: darle tiempo a las ideas, cuidar los detalles y encontrar aquello que hace que cada marca tenga algo propio para contar.</p>
						{manifesto.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
					</div>
				</div>
				<p className="manifesto-closing">
					<span>Menos contenido por inercia.</span>
					<span>Más ideas con intención.</span>
					<span>Más humanidad en lo que creamos.</span>
				</p>
				<div className="team-grid" data-scene-items data-horizontal-reveal>
					<article className="team-card" data-scroll-reveal>
						<div className="portrait portrait--alex">
							<Image src="/images/team/alex.webp" alt="Alex" fill sizes="(max-width: 680px) 94vw, 46vw" />
							<div className="portrait-details" aria-hidden="true">
								<span className="portrait-orbit" />
								<span className="portrait-burst" />
								<span className="portrait-checker" />
							</div>
						</div>
						<div>
							<h3>Alex</h3>
							<p className="team-role">Co-Founder | Business &amp; Client Relations Lead</p>
							<p>Desarrollo comercial, vínculo con clientes, reuniones, coordinación de proyectos, presentación de propuestas y entregas. También participa como talento frente a cámara en las producciones del estudio.</p>
						</div>
					</article>
					<article className="team-card" data-scroll-reveal>
						<div className="portrait portrait--agus">
							<Image src="/images/team/agustina.webp" alt="Agus" fill sizes="(max-width: 680px) 94vw, 46vw" />
							<div className="portrait-details" aria-hidden="true">
								<span className="portrait-orbit" />
								<span className="portrait-burst" />
								<span className="portrait-checker" />
							</div>
						</div>
						<div>
							<h3>Agus</h3>
							<p className="team-role">Co-Founder | Content &amp; Social Media Lead</p>
							<p>Estrategia de redes sociales, planificación editorial, desarrollo de ideas y conceptos, producción audiovisual, grabación, edición, publicación, gestión de comunidad y análisis de métricas.</p>
						</div>
					</article>
				</div>
			</section>

			<section className="plans section-pad" id="planes" data-scene>
				<header className="plans-heading">
					<p className="eyebrow">05 / Planes</p>
					<h2 data-scene-title>Una estrategia para cada etapa de tu negocio<TitleDot /></h2>
				</header>
				<div className="plans-grid plans-grid--desktop" data-scroll-reveal data-scene-items data-horizontal-reveal>
					{plans.map((plan, index) => (
						<PlanCard key={plan.name} plan={plan} index={index} href={planLink(plan.name)} />
					))}
				</div>
				<div className="plans-mobile">
					<MobileCardRail label="Planes" className="plans-grid">
						{plans.map((plan, index) => (
							<PlanCard key={plan.name} plan={plan} index={index} href={planLink(plan.name)} />
						))}
					</MobileCardRail>
				</div>
				{showCustomPlan && <CustomPlan />}
			</section>

			<section className="work-guide section-pad" id="asi-trabajamos" aria-labelledby="work-guide-title" data-scene>
				<div className="pita-section-heading">
					<header className="work-guide-heading">
						<p className="eyebrow">06 / Guía de trabajo</p>
						<h2 id="work-guide-title" data-scene-title>Así trabajamos<TitleDot /></h2>
						<p className="work-guide-intro" data-scroll-reveal>Las buenas ideas necesitan organización para convertirse en grandes proyectos.</p>
					</header>
					<PitaInSection section="asi-trabajamos" label="Así trabajamos" message="Tocá una tarjeta para ver cómo trabajamos, desde la primera charla hasta la publicación." />
				</div>
				<MobileCardRail label="Así trabajamos" className="work-guide-grid" animate>
					{workingGuide.map((entry, index) => (
						<WorkGuideCard key={entry.title} {...entry} index={index} active={openedGuide === index} onOpen={() => setOpenedGuide(index)} />
					))}
				</MobileCardRail>
				<p className="work-guide-closing" data-scroll-reveal>Y ahora sí, ¡a crear!</p>
				{openedGuide !== null && <WorkGuideDialog index={openedGuide} onClose={() => setOpenedGuide(null)} />}
			</section>

			<section className="faq section-pad" id="preguntas" data-scene>
				<div className="faq-intro">
					<div className="faq-heading">
						<p className="eyebrow">Preguntas frecuentes</p>
						<h2 data-scene-title>Antes de empezar<TitleDot /></h2>
					</div>
					<PitaInSection section="preguntas" label="Preguntas frecuentes" message="Tocá una pregunta para abrir la respuesta." showMark={false} />
				</div>
				<div className="faq-list accordion-list" data-scroll-reveal data-scene-items>
					{faqs.map(([question, answer, link]) => (
						<details className="faq-item accordion-item" name="budare-faq" key={question}>
							<summary>
								<span>{question}</span>
								<ChevronDown size={17} aria-hidden="true" />
							</summary>
							<p>{answer}</p>
							{link && (
								<p className="faq-equipment-link">
									Como la buena data se comparte, acá te dejamos <a href={link} target="_blank" rel="noreferrer">nuestros elegidos</a>.
								</p>
							)}
						</details>
					))}
				</div>
			</section>

			<section className="final-cta" id="contacto" data-scene>
				<ContactBackground />
				<div>
					<p className="eyebrow light" data-scroll-reveal>Contacto</p>
					<h2 data-scene-title>Tu próximo proyecto empieza acá<TitleDot /></h2>
					<p data-scroll-reveal>Contanos sobre tu negocio y descubramos cómo podemos potenciarlo juntos.</p>
					<a className="button button-accent" data-scroll-reveal href={whatsapp(`Hola, ${siteConfig.brand}. Quiero conversar sobre un proyecto para mi negocio.`)} target="_blank" rel="noreferrer">
						Hablemos por WhatsApp <ArrowUpRight size={18} />
					</a>
				</div>
			</section>

			<footer data-scroll-reveal>
				<div className="footer-main">
					<a className="footer-brand" href="#top" aria-label={`${siteConfig.brand}, volver al inicio`}>
						<Image src="/brand/logos/budare-logotipo-light.svg" alt="" width={800} height={290} />
					</a>
					<div className="footer-contact">
						<p>{siteConfig.location}</p>
						<div className="footer-contact-links">
							<a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
							<a href={whatsapp(`Hola, ${siteConfig.brand}. Quiero conversar sobre un proyecto.`)} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
							<a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
						</div>
					</div>
				</div>
				<div className="footer-bottom">
					<nav className="footer-nav" aria-label="Navegación del pie de página">
						{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
					</nav>
					<div className="footer-attribution">
						<small>© 2026 <span className="brand-name">{siteConfig.brand}</span></small>
						<DeveloperCredit />
					</div>
				</div>
			</footer>
		</main>
		</MotionConfig>
	);
}
