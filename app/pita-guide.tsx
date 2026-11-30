"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import { PitaCharacter, type PitaPose, type PitaSection } from "./pita-character";
import { siteConfig } from "./site-config";

const greeting = "¡Hola, soy Pita!";
const welcome = "Te doy la bienvenida a ";
const question = ". ¿Necesitás ayuda?";
const prompt = "Hacé clic o tocá mi imagen en la sección que quieras explorar.";
const welcomeStart = greeting.length + 35;
const questionOffset = welcome.length + siteConfig.brand.length;
const welcomeDuration = questionOffset + question.length + 49;
const promptStart = welcomeStart + welcomeDuration;

function TypedText({ text, offset = 0 }: { text: string; offset?: number }) {
	return Array.from(text, (letter, index) => (
		<span key={index} className="pita-typed-letter" style={{ "--letter-index": offset + index } as CSSProperties}>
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
				<p className="sr-only">{welcome}{siteConfig.brand}{question} {prompt}</p>
				<div className="pita-caption-screens" aria-hidden="true">
					<p className="pita-caption-message pita-caption-greeting"
						style={{ "--message-length": welcomeStart } as CSSProperties}>
						<TypedText text={greeting} />
					</p>
					<p className="pita-caption-message"
						style={{ "--message-start": welcomeStart, "--message-length": welcomeDuration } as CSSProperties}>
						<TypedText text={welcome} />
						<span className="brand-name"><TypedText text={siteConfig.brand} offset={welcome.length} /></span>
						<TypedText text={question} offset={questionOffset} />
					</p>
					<p className="pita-caption-message pita-caption-prompt"
						style={{ "--message-start": promptStart } as CSSProperties}>
						<TypedText text={prompt} />
					</p>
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
