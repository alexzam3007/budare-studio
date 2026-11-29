"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { ArrowDownRight, Minus, Plus, Volume2 } from "lucide-react";
import { PitaCharacter } from "./pita-character";

const chapters = [
	{ id: "servicios", title: "Servicios", message: "Acá vas a ver cómo unimos estrategia, contenido y producción para darle forma a tu marca." },
	{ id: "trabajo", title: "Selección", message: "Estos son algunos de nuestros reels. Deslizá para explorar o elegí una marca." },
	{ id: "proceso", title: "Método", message: "Te cuento cómo pasamos de conocer tu negocio a publicar y medir lo que funciona." },
	{ id: "nosotros", title: "Nosotros", message: "Te presento a Alex y Agus, las dos personas detrás de Budare." },
	{ id: "planes", title: "Planes", message: "Acá podés comparar qué incluye cada plan y ver cuál va mejor con tu negocio." },
	{ id: "preguntas", title: "Preguntas frecuentes", message: "Llegamos. Tocá una pregunta para abrir la respuesta. Me quedo acá por si te sirve volver." },
] as const;

const faqIndex = chapters.length - 1;

function speak(text: string) {
	if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
	window.speechSynthesis.cancel();
	const utterance = new SpeechSynthesisUtterance(text);
	utterance.lang = "es-AR";
	utterance.rate = 0.95;
	utterance.pitch = 1.12;
	window.speechSynthesis.speak(utterance);
}

function PitaSpeakButton({ text, label = "Escuchar a PITA" }: { text: string; label?: string }) {
	return (
		<button className="pita-speak" type="button" onClick={() => speak(text)} aria-label={label}>
			<Volume2 size={15} aria-hidden="true" />
			<span>Escuchar</span>
		</button>
	);
}

function chapterInView(sections: (HTMLElement | null)[]) {
	const readingLine = Math.min(96, window.innerHeight * 0.15);
	return sections.findLastIndex((section) =>
		section !== null && section.getBoundingClientRect().top <= readingLine
	);
}

export function usePitaChapter(scrollY: MotionValue<number>) {
	const sections = useRef<(HTMLElement | null)[]>([]);
	const [chapter, setChapter] = useState(-1);

	useEffect(() => {
		sections.current = chapters.map(({ id }) => document.getElementById(id));
		const update = () => setChapter(chapterInView(sections.current));
		const frame = requestAnimationFrame(update);
		window.addEventListener("resize", update);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("resize", update);
		};
	}, []);

	useMotionValueEvent(scrollY, "change", () => {
		const next = chapterInView(sections.current);
		if (next !== chapter) setChapter(next);
	});

	return chapter;
}

export function PitaWelcome({ traveling }: { traveling: boolean }) {
	const welcome = "¡Hola! Soy PITA. Te doy la bienvenida a Budare Studio. Somos un estudio creativo de Buenos Aires. Hacemos estrategia, contenido, producción audiovisual y redes sociales.";
	return (
		<section className="pita-intro" data-traveling={traveling} aria-labelledby="pita-title">
			<div className="pita-stage"><PitaCharacter /></div>
			<div className="pita-caption">
				<h2 id="pita-title">¡Hola! Soy PITA.</h2>
				<p>Te doy la bienvenida a Budare Studio. Somos un estudio creativo de Buenos Aires. Hacemos estrategia, contenido, producción audiovisual y redes sociales.</p>
				<div className="pita-caption-actions">
					<PitaSpeakButton text={welcome} />
					<a className="pita-link" href="#servicios">Vení, te muestro <ArrowDownRight size={15} aria-hidden="true" /></a>
				</div>
			</div>
		</section>
	);
}

export function PitaCompanion({ chapter, progress, hidden }: { chapter: number; progress: MotionValue<number>; hidden: boolean }) {
	const [minimized, setMinimized] = useState(false);
	const y = useTransform(progress, [0.12, 0.8], [0, -36]);
	const current = chapters[chapter];

	useEffect(() => {
		window.speechSynthesis?.cancel();
	}, [chapter, hidden, minimized]);

	if (!current || chapter === faqIndex || hidden) return null;

	return (
		<motion.aside className="pita-companion" data-minimized={minimized} aria-label="PITA, tu guía" style={{ y }}>
			<div className="pita-companion-art"><PitaCharacter alt="" sizes="68px" /></div>
			<div id="pita-guide-message" className="pita-companion-message" hidden={minimized}>
				<div className="pita-message-enter" key={current.id}>
					<p className="eyebrow">PITA · {current.title}</p>
					<p>{current.message}</p>
					<PitaSpeakButton text={`PITA. ${current.title}. ${current.message}`} label={`Escuchar explicación de ${current.title}`} />
				</div>
			</div>
			<button type="button" className="pita-companion-toggle" aria-label={minimized ? "Mostrar el mensaje de PITA" : "Minimizar a PITA"} aria-expanded={!minimized} aria-controls="pita-guide-message" onClick={() => setMinimized(!minimized)}>
				{minimized ? <Plus size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
			</button>
		</motion.aside>
	);
}

export function PitaFaq() {
	return (
		<aside className="pita-faq" aria-label="PITA en preguntas frecuentes">
			<div className="pita-faq-art"><PitaCharacter alt="" sizes="120px" /></div>
			<div className="pita-faq-message">
				<p className="eyebrow">PITA</p>
				<p>{chapters[faqIndex].message}</p>
				<PitaSpeakButton text={chapters[faqIndex].message} label="Escuchar a PITA en preguntas frecuentes" />
			</div>
		</aside>
	);
}
