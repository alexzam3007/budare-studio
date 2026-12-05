"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import { PitaCharacter, type PitaPose, type PitaSection } from "./pita-character";
import { siteConfig } from "./site-config";

const greeting = "¡Hola, soy Pita!";
const welcome = `Te doy la bienvenida a ${siteConfig.editorialName}`;
const question = "¿Necesitás ayuda?";
const prompt = "Hacé clic o tocá mi imagen en la sección que quieras explorar.";
const dialogues = [
	{ text: greeting, pause: 35, className: "pita-caption-greeting" },
	{ text: welcome, pause: 49 },
	{ text: question, pause: 44 },
	{ text: prompt, pause: 0, className: "pita-caption-prompt" },
];
const dialogueScreens = dialogues.map(({ text, pause, className }, index) => ({
	text,
	className,
	timing: {
		"--message-start": dialogues.slice(0, index).reduce((start, previous) => start + previous.text.length + previous.pause, 0),
		"--message-length": text.length + pause,
	} as CSSProperties,
}));

function TypedText({ text }: { text: string }) {
	return Array.from(text, (letter, index) => (
		<span key={index} className="pita-typed-letter" style={{ "--letter-index": index } as CSSProperties}>
			{letter}
		</span>
	));
}

export function PitaWelcome({ winking }: { winking: boolean }) {
	const ref = useRef<HTMLElement>(null);
	const seen = useInView(ref, { once: true, amount: 0.2 });
	const inView = useInView(ref, { amount: 0.2 });
	const [waveReady, setWaveReady] = useState(false);

	return (
		<aside className="pita-intro" ref={ref} data-scroll-reveal data-seen={seen && waveReady} data-waving={inView && !winking} data-winking={winking} aria-labelledby="pita-title">
			<div className="pita-stage">
				<svg className="pita-orbits" viewBox="0 0 400 400" aria-hidden="true">
					<path className="pita-orbit" pathLength="1" d="M31 158C58 72 169 31 266 49C291 54 314 64 330 74" />
					<path className="pita-orbit" pathLength="1" d="M67 331C122 366 240 373 330 316C352 302 365 285 374 268" />
					<g className="pita-orbit-points">
						<rect x="28" y="155" width="6" height="6" />
						<rect x="326" y="70" width="8" height="8" />
						<rect x="67" y="327" width="8" height="8" />
						<rect x="370" y="265" width="8" height="8" />
					</g>
				</svg>
				<PitaCharacter pose="saludo" onWaveReady={() => setWaveReady(true)} />
			</div>
			<div className="pita-caption pita-dialogue">
				<h2 id="pita-title" className="sr-only">{greeting}</h2>
				<p className="sr-only">{welcome} {question} {prompt}</p>
				<div className="pita-caption-screens" aria-hidden="true">
					{dialogueScreens.map(({ text, className, timing }) => (
						<p key={text} className={`pita-caption-message ${className ?? ""}`} style={timing}>
							<TypedText text={text} />
						</p>
					))}
				</div>
			</div>
		</aside>
	);
}

export function PitaHelp({ pose, label, message, showMark }: { pose: PitaPose; label: string; message: string; showMark: boolean }) {
	const pinned = useRef(false);

	return (
		<details
			className="pita-help"
			name="pita-guide"
			onPointerEnter={(event) => {
				if (event.pointerType === "mouse") event.currentTarget.open = true;
			}}
			onPointerLeave={(event) => {
				if (event.pointerType === "mouse" && !pinned.current) event.currentTarget.open = false;
			}}
			onToggle={(event) => {
				if (!event.currentTarget.open) pinned.current = false;
			}}
			onKeyDown={(event) => {
				const disclosure = event.currentTarget;
				if (event.key === "Escape" && disclosure.open) {
					pinned.current = false;
					disclosure.open = false;
					disclosure.querySelector("summary")?.focus();
				}
			}}
		>
			<summary
				aria-label={`Ayuda de PITA en ${label}`}
				onClick={(event) => {
					const disclosure = event.currentTarget.closest("details");
					if (!disclosure) return;
					event.preventDefault();
					pinned.current = !(disclosure.open && pinned.current);
					disclosure.open = pinned.current;
				}}
			>
				<PitaCharacter pose={pose} />
				{showMark && <span className="pita-help-mark" aria-hidden="true">?</span>}
			</summary>
			<p className="pita-dialogue pita-section-dialogue">{message}</p>
		</details>
	);
}

export function PitaInSection({ section, label, message, showMark = true }: {
	section: PitaSection;
	label: string;
	message: string;
	showMark?: boolean;
}) {
	const ref = useRef<HTMLElement>(null);
	const seen = useInView(ref, { once: section !== "seleccion", amount: 0.25 });

	return (
		<aside className="pita-section-character" ref={ref} data-scroll-reveal={section === "seleccion" ? undefined : true} data-seen={seen} data-section={section}>
			<PitaHelp pose={section} label={label} message={message} showMark={showMark} />
		</aside>
	);
}
