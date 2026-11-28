"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "./site-config";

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
		title: "Serie domingo",
		category: "Gastronomía",
		description:
			"Proyecto conceptual: contenido editorial para una propuesta de cocina local.",
		image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85",
		size: "large",
		note: "Proyecto demostrativo",
	},
	{
		title: "Rituales AM",
		category: "Cafeterías",
		description: "Proyecto conceptual: una mirada cercana a los momentos que acompañan el día.",
		image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85",
		size: "tall",
		note: "Proyecto demostrativo",
	},
	{
		title: "Mesa abierta",
		category: "Negocios locales",
		description: "Proyecto conceptual: relato audiovisual de encuentros y detalles.",
		image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85",
		size: "small",
		note: "Proyecto demostrativo",
	},
	{
		title: "Objeto común",
		category: "Marcas",
		description: "Proyecto conceptual: sistema visual para una marca con carácter propio.",
		image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
		size: "small",
		note: "Proyecto demostrativo",
	},
	{
		title: "Después de horas",
		category: "Producción audiovisual",
		description: "Proyecto conceptual: atmósferas nocturnas pensadas para el contenido digital.",
		image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85",
		size: "wide",
		note: "Proyecto demostrativo",
	},
];

const steps = [
	["Descubrimos", "Conocemos tu negocio, tus objetivos y aquello que te hace diferente."],
	["Planificamos", "Diseñamos una estrategia y definimos qué queremos comunicar."],
	["Creamos", "Desarrollamos conceptos, ideas, guiones y propuestas visuales."],
	["Producimos", "Transformamos las ideas en fotografías, videos y contenido digital."],
	["Publicamos", "Gestionamos y distribuimos el contenido según la estrategia acordada."],
	["Evolucionamos", "Analizamos oportunidades y mejoramos continuamente."],
];

const plans = [
	{
		name: "Esencial",
		description: "Para negocios que buscan comenzar a profesionalizar su presencia digital.",
		items: [
			"8 piezas mensuales",
			"4 Reels",
			"2 carruseles",
			"2 publicaciones estáticas",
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
		items: [
			"12 piezas mensuales",
			"6 Reels",
			"3 carruseles",
			"3 publicaciones estáticas",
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
		items: [
			"16 piezas mensuales",
			"8 Reels",
			"4 carruseles",
			"4 publicaciones estáticas",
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
	["¿Realizan grabaciones presenciales?", "Sí. Las jornadas de producción pueden incluirse en planes acordados y se coordinan según las necesidades de cada proyecto."],
	["¿Puedo contratar únicamente producción de contenido?", "Sí. Los servicios pueden contratarse de forma personalizada según el alcance requerido."],
	["¿Cómo funciona la aprobación de las publicaciones?", "Presentamos los contenidos para revisión y aplicamos los ajustes acordados antes de programar y publicar."],
	["¿Los planes incluyen publicidad paga?", "No. La pauta publicitaria y los servicios adicionales se cotizan por separado, salvo acuerdo específico."],
	["¿Puedo solicitar un servicio personalizado?", "Sí. Diseñamos propuestas ajustadas a objetivos, tiempos y necesidades particulares."],
	["¿En qué zonas trabajan?", "Tenemos base en Buenos Aires y coordinamos proyectos presenciales y trabajo remoto según corresponda."],
	["¿Cómo podemos comenzar?", "Escribinos contándonos qué hace especial a tu negocio y qué objetivo querés alcanzar."],
];

const reveal = {
	initial: { opacity: 0, y: 24 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: "-80px" },
	transition: { duration: 0.7, ease: "easeOut" as const },
};

export default function Home() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [openFaq, setOpenFaq] = useState<number | null>(0);
	const [filter, setFilter] = useState("Todos");
	const [formStatus, setFormStatus] = useState<"idle" | "ready">("idle");
	const categories = ["Todos", "Gastronomía", "Cafeterías", "Negocios locales", "Marcas", "Producción audiovisual", "Proyectos creativos"];
	const visibleProjects = filter === "Todos" ? projects : projects.filter((project) => project.category === filter);

	const whatsapp = (message: string) => `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;

	return (
		<main>
			<header className="nav">
				<a className="brand" href="#top" aria-label="Budare Studio, ir al inicio">
					<Image className="nav-logo" src="/brand/logos/budare-logotipo-dark.svg" alt="budare. STUDIO — Digital & Creative Studio" width={190} height={69} priority />
				</a>
				<nav className="nav-links" aria-label="Navegación principal">{navItems.map(([label, href], index) => <a key={`nav-${href}-${index}`} href={href}>{label}</a>)}</nav>
				<a className="nav-cta" href={whatsapp("Hola, Budare Studio. Estoy interesado en conocer sus servicios.")} target="_blank" rel="noreferrer">Hablemos de tu marca <ArrowUpRight size={15} /></a>
				<button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>{menuOpen ? <X /> : <Menu />}</button>
			</header>

			<AnimatePresence>
				{menuOpen && (
					<motion.div
						className="mobile-menu"
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
					>
						{navItems.map(([label, href], index) => (
							<a key={`mobile-nav-${href}-${index}`} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
						))}
					</motion.div>
				)}
			</AnimatePresence>

			<section className="hero" id="top">
				<div className="hero-media">
					<Image src="/images/foto-principal.png" alt="Producción audiovisual gastronómica y creativa de Budare Studio" fill priority sizes="100vw" />
					<div className="hero-overlay" />
				</div>
				<motion.div className="hero-content" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>
					<p className="eyebrow light">DIGITAL &amp; CREATIVE STUDIO — BUENOS AIRES</p>
					<h1>Aquí se cocinan <em>grandes ideas.</em></h1>
					<p className="hero-subtitle">Combinamos estrategia, creatividad y producción audiovisual para transformar la esencia de tu negocio en contenido que conecta.</p>
					<div className="hero-actions">
						<a className="button button-accent" href={whatsapp("Hola, Budare Studio. Quiero potenciar mi marca con sus servicios.")} target="_blank" rel="noreferrer">Potenciemos tu marca <ArrowUpRight size={18} /></a>
						<a className="text-link light-link" href="#trabajo">Explorar nuestro trabajo <ArrowDownRight size={17} /></a>
					</div>
				</motion.div>
				<Image className="hero-symbol" src="/brand/icons/budare-b-lime.svg" alt="" width={170} height={170} />
			</section>

			<section className="concept section-pad">
				<motion.div {...reveal} className="concept-copy">
					<p className="eyebrow">Ideas con sabor propio</p>
					<h2>Ideas con sabor propio.</h2>
					<p>Cada negocio tiene una esencia, una personalidad y algo que lo hace diferente. En Budare Studio combinamos estrategia, creatividad y producción audiovisual para convertir esa esencia en contenido que conecta con las personas.</p>
					<p><strong>Dos perspectivas. Una misma pasión por crear.</strong></p>
				</motion.div>
				<motion.div {...reveal} className="formula" aria-label="Estrategia más creatividad igual a Budare">
					<span>ESTRATEGIA</span><b>+</b><span>CREATIVIDAD</span><b>=</b><strong>b<span>.</span></strong>
				</motion.div>
			</section>

			<section className="manifesto section-pad" id="servicios">
				<motion.div
					{...reveal}
					className="section-heading"
				>
					<p className="eyebrow">01 / Servicios</p>
					<h2>Los ingredientes de una gran estrategia.</h2>
					<p>Unimos estrategia, creatividad y ejecución para construir una presencia digital coherente con tu negocio.</p>
				</motion.div>
				<div className="services-grid">
					{serviceGroups.map((group) => (
						<article key={group.number} className="service">
							<div className="service-head"><span>{group.number}</span><h3>{group.title}</h3><p className="service-subtitle">{group.subtitle}</p></div>
							<ul>{group.items.map((item, itemIndex) => <li key={`${group.number}-${itemIndex}-${item}`}>{item}</li>)}</ul>
						</article>
					))}
				</div>
			</section>

			<section className="portfolio section-pad" id="trabajo">
				<motion.div
					{...reveal}
					className="portfolio-heading"
				>
					<div>
						<p className="eyebrow">02 / Selección</p>
						<h2>Ideas que toman forma.</h2>
					</div>
					<div
						className="filters"
						role="group"
						aria-label="Filtrar proyectos"
					>
						{categories.map((category, index) => (
	<button key={`category-${category}-${index}`} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>
))}
					</div>
				</motion.div>
				<motion.div layout className="portfolio-grid">
					<AnimatePresence mode="popLayout">
						{visibleProjects.map((project, projectIndex) => (
							<article className={`project ${project.size}`} key={`project-${project.title}-${projectIndex}`}>
								<Image src={project.image} alt={`Contenido demostrativo para ${project.category}`} fill sizes="(max-width: 900px) 50vw, 40vw" />
								<div className="project-overlay"><div><p>{project.category}</p><h3>{project.title}</h3><span>{project.description}</span></div><ArrowUpRight /></div>
							</article>
						))}
					</AnimatePresence>
				</motion.div>
			</section>

			<section className="process section-pad" id="proceso">
				<motion.div
					{...reveal}
					className="section-heading process-heading"
				>
					<p className="eyebrow">03 / Método</p>
					<h2>Toda gran idea tiene su receta.</h2>
				</motion.div>
				<div className="timeline">
					{steps.map(([title, text], index) => (
						<article key={`step-${index}-${title}`}>
							<span className="step-number">0{index + 1}</span>
							<div className="step-dot" />
							<h3>{title}</h3>
							<p>{text}</p>
						</article>
					))}
				</div>
			</section>

			<section className="about section-pad" id="nosotros">
				<motion.div {...reveal} className="about-title">
					<p className="eyebrow">04 / Nosotros</p>
					<h2>Dos perspectivas. Una misma pasión por crear.</h2>
					<p>Budare Studio nace de la unión de dos perspectivas complementarias: la estrategia, la creatividad y las ganas de construir algo diferente. Creemos en las marcas que tienen historias para contar y en la manera correcta de hacerlo.</p>
				</motion.div>
				<div className="team-grid">
					<motion.article {...reveal} className="team-card"><div className="portrait"><Image src="/brand/social/avatar.png" alt="Fotografía o avatar pendiente para Alex" width={150} height={150} /></div><p>Alex · Co-Founder | Business &amp; Creative Lead</p><h3>Desarrollo comercial, relación con clientes, coordinación de proyectos, dirección creativa y producción audiovisual.</h3></motion.article>
					<motion.article {...reveal} className="team-card"><div className="portrait portrait-two"><Image src="/brand/social/avatar.png" alt="Fotografía o avatar pendiente para Agustina" width={150} height={150} /></div><p>Agustina · Co-Founder | Social Media &amp; Content Manager</p><h3>Estrategia de redes sociales, planificación editorial, desarrollo de contenido, diseño, comunidad y análisis.</h3></motion.article>
				</div>
			</section>

			<section className="plans section-pad" id="planes">
				<motion.div
					{...reveal}
					className="section-heading"
				>
					<p className="eyebrow">05 / Planes</p>
					<h2>Una estrategia para cada etapa de tu negocio.</h2>
				</motion.div>
				<div className="plans-grid">
					{plans.map((plan, index) => (
						<article
							className={`plan ${index === 1 ? "featured" : ""}`}
							key={`plan-${plan.name}-${index}`}
						>
							<div>
								<span className="plan-index">0{index + 1}</span>
								<h3>{plan.name}</h3>
							</div>
							<p>{plan.description}</p>
							<ul>
								{plan.items.map((item, itemIndex) => (
										<li key={`plan-${plan.name}-item-${itemIndex}-${item}`}>{item}</li>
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
				<motion.div {...reveal} className="faq-heading"><p className="eyebrow">Preguntas frecuentes</p><h2>Antes de empezar.</h2></motion.div>
				<div className="faq-list">
					{faqs.map(([question, answer], index) => (
						<div className="faq-item" key={`faq-${index}-${question}`}><button aria-expanded={openFaq === index} aria-controls={`faq-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><span>{openFaq === index ? "−" : "+"}</span></button><AnimatePresence initial={false}>{openFaq === index && <motion.div id={`faq-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>
					))}
				</div>
			</section>

			<section className="contact section-pad" id="contacto">
				<motion.div {...reveal} className="contact-heading"><p className="eyebrow">Contacto</p><h2>¿Cocinamos algo juntos?</h2><p>Contanos sobre tu negocio y descubramos cómo podemos potenciarlo juntos.</p><a className="button button-accent" href={whatsapp("Hola, Budare Studio. Quiero conversar sobre un proyecto para mi negocio.")} target="_blank" rel="noreferrer">Hablemos por WhatsApp <ArrowUpRight size={18} /></a></motion.div>
				<form className="contact-form" onSubmit={(event) => {
					event.preventDefault();
					const data = new FormData(event.currentTarget);
					const message = `Hola, Budare Studio. Consulta comercial:\nNombre: ${data.get("name")}\nNegocio: ${data.get("business")}\nCorreo: ${data.get("email")}\nWhatsApp: ${data.get("phone")}\nInstagram: ${data.get("instagram")}\nServicio: ${data.get("service")}\nMensaje: ${data.get("message")}`;
					setFormStatus("ready");
					window.open(whatsapp(message), "_blank", "noopener,noreferrer");
				}}>
					<label>Nombre<input name="name" required autoComplete="name" /></label>
					<label>Nombre del negocio<input name="business" required /></label>
					<label>Correo electrónico<input name="email" type="email" required autoComplete="email" /></label>
					<label>WhatsApp<input name="phone" type="tel" required autoComplete="tel" /></label>
					<label>Instagram del negocio<input name="instagram" placeholder="@tu_negocio" /></label>
					<label>Tipo de servicio<select name="service" required><option value="">Seleccionar</option><option>Estrategia</option><option>Producción audiovisual</option><option>Gestión de redes</option><option>Plan Esencial</option><option>Plan Growth</option><option>Plan Integral</option><option>Servicio personalizado</option></select></label>
					<label className="full">Mensaje<textarea name="message" required rows={4} /></label>
					<div className="form-actions full"><button className="button button-accent" type="submit">Enviar por WhatsApp <ArrowUpRight size={18} /></button>{formStatus === "ready" && <p role="status">Tu consulta quedó preparada en WhatsApp.</p>}</div>
				</form>
			</section>

			<section className="final-cta" id="final">
				<motion.div {...reveal}><p className="eyebrow light">Contacto</p><h2>¿Cocinamos algo juntos?</h2><p>Contanos sobre tu negocio y descubramos cómo podemos potenciarlo juntos.</p><a className="button button-accent" href={whatsapp("Hola, Budare Studio. Quiero conversar sobre un proyecto para mi negocio.")} target="_blank" rel="noreferrer">Hablemos por WhatsApp <ArrowUpRight size={18} /></a></motion.div>
			</section>

			<footer>
				<div className="footer-main"><a className="brand footer-brand" href="#top" aria-label="Budare Studio, volver al inicio"><Image src="/brand/logos/budare-horizontal-light.svg" alt="budare. STUDIO — Digital & Creative Studio" width={310} height={112} /></a><div><p>{siteConfig.tagline}</p><span>{siteConfig.descriptor}</span></div></div>
				<div className="footer-links"><div><p>Social</p><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram ↗</a><a href={whatsapp("Hola, Budare Studio. Quiero conversar sobre un proyecto.")} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><div><p>Contacto</p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><span>{siteConfig.location}</span></div><div><p>Navegación</p>{navItems.slice(1).map(([label, href], index) => <a key={`footer-nav-${href}-${index}`} href={href}>{label}</a>)}</div></div>
				<div className="copyright"><span>© {2026} Budare Studio</span><a href="#top">Volver arriba ↑</a></div>
			</footer>
		</main>
	);
}
