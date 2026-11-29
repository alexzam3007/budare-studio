"use client";

import { AnimatePresence, motion, MotionConfig, useScroll } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Menu, Play, X } from "lucide-react";
import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import mobileContactBackground from "../img/vertical principal.jpg";
import { DeveloperCredit } from "./developer-credit";
import { PitaCompanion, PitaFaq, PitaWelcome, usePitaChapter } from "./pita-guide";
import { useSectionMotion } from "./scroll-effects";
import { siteConfig } from "./site-config";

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
	["Nosotros", "#nosotros"],
	["Planes", "#planes"],
	["Contacto", "#contacto"],
];

const serviceGroups = [
	{
		number: "01",
		title: "Budare Strategy",
		subtitle: "Estrategia digital",
		items: [
			"Auditoría de redes sociales",
			"Análisis de marca",
			"Definición de objetivos",
			"Pilares de contenido",
			"Planificación estratégica",
			"Calendarios editoriales",
		],
	},
	{
		number: "02",
		title: "Budare Content",
		subtitle: "Creatividad y contenido",
		items: [
			"Desarrollo de ideas",
			"Storytelling",
			"Guiones para Reels",
			"Copywriting",
			"Diseño de carruseles",
			"Contenido para historias",
		],
	},
	{
		number: "03",
		title: "Budare Production",
		subtitle: "Producción audiovisual",
		items: [
			"Grabación presencial",
			"Fotografía de productos",
			"Dirección creativa",
			"Producción de Reels",
			"Edición audiovisual",
			"Adaptación de formatos",
		],
	},
	{
		number: "04",
		title: "Budare Social",
		subtitle: "Gestión de redes",
		items: [
			"Programación de contenido",
			"Publicación",
			"Community Management",
			"Gestión de comentarios",
			"Moderación de mensajes",
			"Seguimiento de la comunidad",
		],
	},
	{
		number: "05",
		title: "Budare Insights",
		subtitle: "Análisis y optimización",
		items: [
			"Métricas de rendimiento",
			"Alcance e interacciones",
			"Análisis de contenido",
			"Informes",
			"Oportunidades",
			"Optimización de estrategias",
		],
	},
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
	["Descubrimos", "Conocemos tu negocio y tus objetivos."],
	["Planificamos", "Definimos qué comunicar y cuándo."],
	["Producimos", "Creamos ideas y guiones para tus fotos y videos."],
	["Publicamos", "Distribuimos el contenido según el plan."],
	["Evolucionamos", "Medimos resultados y ajustamos la estrategia."],
];

const plans = [
	{
		name: "Esencial",
		description: "Para negocios que buscan comenzar a profesionalizar su presencia digital.",
		monthly: "8 piezas mensuales",
		formats: ["4 Reels", "2 carruseles", "2 publicaciones estáticas"],
		items: [
			"Planificación y guiones",
			"Diseño y edición",
			"Programación y publicación",
			"Moderación básica",
			"Seguimiento de métricas",
		],
	},
	{
		name: "Growth",
		description: "Para negocios que quieren fortalecer su presencia digital con una estrategia constante.",
		monthly: "12 piezas mensuales",
		formats: ["6 Reels", "3 carruseles", "3 publicaciones estáticas"],
		items: [
			"Calendario estratégico",
			"Guiones y copies",
			"Jornadas de producción acordadas",
			"Diseño y edición",
			"Gestión de comunidad",
			"Seguimiento de métricas",
		],
	},
	{
		name: "Integral",
		description: "Para marcas que necesitan una gestión digital más completa.",
		monthly: "16 piezas mensuales",
		formats: ["8 Reels", "4 carruseles", "4 publicaciones estáticas"],
		items: [
			"Estrategia integral",
			"Jornadas de producción acordadas",
			"Dirección creativa",
			"Diseño y edición",
			"Gestión de comunidad",
			"Informe mensual",
			"Reunión de seguimiento",
		],
	},
];

const faqs = [
	["¿Con qué tipo de negocios trabajan?", "Trabajamos con gastronomía, restaurantes, cafeterías, comercios locales y marcas que buscan una comunicación digital estratégica y consistente."],
	["¿Hacen grabaciones presenciales?", "Sí. Las jornadas de producción pueden incluirse en los planes acordados y se coordinan según las necesidades de cada proyecto."],
	["¿Podés contratar solo producción de contenido?", "Sí. Podés contratar los servicios de forma personalizada según el alcance que necesites."],
	["¿Cómo funciona la aprobación de las publicaciones?", "Presentamos los contenidos para que los revises y aplicamos los ajustes acordados antes de programar y publicar."],
	["¿Los planes incluyen publicidad paga?", "No. La pauta publicitaria y los servicios adicionales se cotizan por separado, salvo acuerdo específico."],
	["¿Podés pedir un servicio personalizado?", "Sí. Diseñamos propuestas ajustadas a tus objetivos, tiempos y necesidades particulares."],
	["¿En qué zonas trabajan?", "Tenemos base en Buenos Aires y coordinamos proyectos presenciales y trabajo remoto según corresponda."],
	["¿Cómo empezamos?", "Escribinos contándonos qué hace especial a tu negocio y qué objetivo querés alcanzar."],
];

export default function Home() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [companyFilter, setCompanyFilter] = useState<string | null>(null);
	const [preparePosters, setPreparePosters] = useState(false);
	const [activePreview, setActivePreview] = useState<string | null>(null);
	const [openedReel, setOpenedReel] = useState<(typeof projects)[number] | null>(null);

	const whatsapp = (message: string) => `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;

	const portfolioRailRef = useRef<HTMLDivElement>(null);
	const portfolioRef = useRef<HTMLElement>(null);
	const pageRef = useRef<HTMLElement>(null);
	const menuToggle = useRef<HTMLButtonElement>(null);
	const mobileMenu = useRef<HTMLElement>(null);
	const { scrollY, scrollYProgress } = useScroll();
	const pitaChapter = usePitaChapter(scrollY);
	const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
	const visibleProjects = companyFilter ? projects.filter((project) => project.title === companyFilter) : projectsByViews;

	useSectionMotion(pageRef, scrollY);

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
		const lastLink = mobileMenu.current?.querySelector<HTMLAnchorElement>("a:last-child");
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
				<a className="brand" href="#top" aria-label="Budare Studio, ir al inicio">
					<picture>
						<source media="(max-width: 440px)" srcSet="/brand/icons/budare-b-dark.svg" width="476" height="476" />
						<Image className="nav-logo" src="/brand/logos/budare-logotipo-dark.svg" alt="" width={800} height={290} loading="eager" />
					</picture>
				</a>
				<nav className="nav-links" aria-label="Navegación principal">{navItems.map(([label, href], index) => <a key={`nav-${href}-${index}`} href={href}>{label}</a>)}</nav>
				<a className="nav-cta" href={whatsapp("Hola, Budare Studio. Estoy interesado en conocer sus servicios.")} target="_blank" rel="noreferrer">Hablemos de tu marca <ArrowUpRight size={15} /></a>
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
						{navItems.map(([label, href], index) => (
							<a key={`mobile-nav-${href}-${index}`} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
						))}
					</motion.nav>
				)}
			</AnimatePresence>

			<section className="hero" id="top">
				<div className="hero-content" id="contenido" tabIndex={-1}>
					<p className="eyebrow light">DIGITAL &amp; CREATIVE STUDIO - CIUDAD AUTÓNOMA DE BUENOS AIRES</p>
					<h1>Aquí se cocinan <em>grandes ideas.</em></h1>
					<p className="hero-subtitle"><strong>{siteConfig.positioning}</strong> Combinamos estrategia, creatividad y producción audiovisual para transformar la esencia de tu negocio en contenido que conecta.</p>
					<div className="hero-actions">
						<a className="button button-accent" href={whatsapp("Hola, Budare Studio. Quiero potenciar mi marca con sus servicios.")} target="_blank" rel="noreferrer">Potenciemos tu marca <ArrowUpRight size={18} /></a>
						<a className="text-link light-link" href="#trabajo">Explorá nuestro trabajo <ArrowDownRight size={17} /></a>
					</div>
				</div>
				<PitaWelcome traveling={pitaChapter >= 0} />
			</section>

			<section className="manifesto section-pad" id="servicios">
				<header className="services-heading" data-scroll-reveal>
					<p className="eyebrow">01 / Servicios</p>
					<h2>Los ingredientes de una gran estrategia.</h2>
					<p>Unimos estrategia, creatividad y ejecución para construir una presencia digital coherente con tu negocio.</p>
				</header>
				<div className="services-grid">
					{serviceGroups.map((group) => (
						<article key={group.number} className="service" data-scroll-reveal>
							<div className="service-head">
								<p className="service-subtitle">{group.subtitle}</p>
								<span aria-hidden="true">{group.number}</span>
								<h3>{group.title}</h3>
							</div>
							<ul role="list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
						</article>
					))}
				</div>
			</section>

			<section className="portfolio section-pad" id="trabajo" ref={portfolioRef}>
				<div className="portfolio-heading" data-scroll-reveal>
					<p className="eyebrow">02 / Selección</p>
					<h2>Ideas que toman forma.</h2>
					<div className="portfolio-filters" role="group" aria-label="Filtrar proyectos por empresa">
						{[null, ...projectCompanies].map((company) => (
							<button
								key={company ?? "all"}
								type="button"
								aria-pressed={companyFilter === company}
								onClick={() => {
									if (company === companyFilter) portfolioRailRef.current?.scrollTo({ left: 0, behavior: "instant" });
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
						key={companyFilter ?? "all"}
						ref={portfolioRailRef}
						className="portfolio-rail"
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
							<ReelCard
								key={project.reelUrl}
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
						))}
					</div>
				</div>
				{openedReel && <ReelDialog project={openedReel} onClose={() => setOpenedReel(null)} />}
			</section>

			<section className="process section-pad" id="proceso">
				<div className="process-content">
					<div className="process-heading" data-scroll-reveal>
						<p className="eyebrow">03 / Método</p>
						<h2>Toda gran idea tiene su receta.</h2>
					</div>
					<ol className="timeline" role="list" data-scroll-reveal>
						{steps.map(([title, text], index) => (
							<li key={title} data-scroll-reveal>
								<span className="step-number" aria-hidden="true">{index + 1}</span>
								<span className="step-dot" aria-hidden="true" />
								<div>
									<h3>{title}</h3>
									<p>{text}</p>
								</div>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="about section-pad" id="nosotros">
				<div className="about-title" data-scroll-reveal>
					<p className="eyebrow">04 / Nosotros</p>
					<h2>Dos perspectivas. Una misma pasión por crear.</h2>
					<p>Budare Studio nace de la unión de dos perspectivas complementarias: la estrategia, la creatividad y las ganas de construir algo diferente. Creemos en las marcas que tienen historias para contar y en la manera correcta de hacerlo.</p>
				</div>
				<div className="team-grid">
					<article className="team-card" data-scroll-reveal>
						<div className="portrait">
							<Image src="/images/team/alex.webp" alt="Alex" fill sizes="(max-width: 680px) 94vw, 46vw" />
						</div>
						<div>
							<h3>Alex</h3>
							<p className="team-role">Co-Founder | Business &amp; Creative Lead</p>
							<p>Desarrollo comercial, relación con clientes, coordinación de proyectos, dirección creativa y producción audiovisual.</p>
						</div>
					</article>
					<article className="team-card" data-scroll-reveal>
						<div className="portrait">
							<Image src="/images/team/agustina.webp" alt="Agus" fill sizes="(max-width: 680px) 94vw, 46vw" />
						</div>
						<div>
							<h3>Agus</h3>
							<p className="team-role">Co-Founder | Social Media &amp; Content Manager</p>
							<p>Estrategia de redes sociales, planificación editorial, desarrollo de contenido, diseño, comunidad y análisis.</p>
						</div>
					</article>
				</div>
			</section>

			<section className="plans section-pad" id="planes">
				<div className="plans-heading" data-scroll-reveal>
					<p className="eyebrow">05 / Planes</p>
					<h2>Una estrategia para cada etapa de tu negocio.</h2>
				</div>
				<div className="plans-grid">
					{plans.map((plan) => (
						<article className="plan" key={plan.name} data-scroll-reveal>
							<h3>{plan.name}</h3>
							<p>{plan.description}</p>
							<div className="plan-deliverables">
								<p>{plan.monthly}</p>
								<ul role="list">
									{plan.formats.map((format) => <li key={format}>{format}</li>)}
								</ul>
							</div>
							<ul className="plan-features" role="list">
								{plan.items.map((item) => (
									<li key={item}>{item}</li>
									))}
							</ul>
							<a
								className="plan-button"
								href={whatsapp(
									`Hola, Budare Studio. Quiero consultar por el plan ${plan.name}.`
								)}
								target="_blank"
								rel="noreferrer"
							>
								Consultar este plan{" "}
								<ArrowUpRight size={17} />
							</a>
						</article>
					))}
				</div>
				<p className="plans-note">Los servicios pueden personalizarse según las necesidades de cada negocio. La grabación presencial, la pauta publicitaria y los servicios adicionales se cotizan según el alcance acordado.</p>
			</section>

			<section className="faq section-pad" id="preguntas">
				<div>
					<div className="faq-heading" data-scroll-reveal>
						<p className="eyebrow">Preguntas frecuentes</p>
						<h2>Antes de empezar.</h2>
					</div>
					<PitaFaq />
				</div>
				<div className="faq-list">
					{faqs.map(([question, answer]) => (
						<details className="faq-item" name="budare-faq" key={question} data-scroll-reveal>
							<summary>
								<span>{question}</span>
								<ChevronDown size={17} aria-hidden="true" />
							</summary>
							<p>{answer}</p>
						</details>
					))}
				</div>
			</section>

			<section className="final-cta" id="contacto">
				<ContactBackground />
				<div data-scroll-reveal>
					<p className="eyebrow light">Contacto</p>
					<h2>Tu próximo proyecto empieza acá.</h2>
					<p>Contanos sobre tu negocio y descubramos cómo podemos potenciarlo juntos.</p>
					<a className="button button-accent" href={whatsapp("Hola, Budare Studio. Quiero conversar sobre un proyecto para mi negocio.")} target="_blank" rel="noreferrer">
						Hablemos por WhatsApp <ArrowUpRight size={18} />
					</a>
				</div>
			</section>

			<PitaCompanion chapter={pitaChapter} progress={scrollYProgress} hidden={menuOpen || Boolean(openedReel)} />

			<footer>
				<div className="footer-main">
					<a className="footer-brand" href="#top" aria-label="Budare Studio, volver al inicio">
						<Image src="/brand/logos/budare-logotipo-light.svg" alt="" width={800} height={290} />
					</a>
					<div className="footer-contact">
						<p>{siteConfig.location}</p>
						<div className="footer-contact-links">
							<a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
							<a href={whatsapp("Hola, Budare Studio. Quiero conversar sobre un proyecto.")} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
							<a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
						</div>
					</div>
				</div>
				<div className="footer-bottom">
					<div className="footer-attribution">
						<small>© 2026 Budare Studio</small>
						<DeveloperCredit />
					</div>
					<nav className="footer-nav" aria-label="Navegación del pie de página">
						{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
					</nav>
				</div>
			</footer>
		</main>
		</MotionConfig>
	);
}
