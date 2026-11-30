"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { MotionValue } from "framer-motion";
import { PitaCharacter, type PitaPose } from "./pita-character";
import { PitaHelp } from "./pita-guide";

type MethodStep = readonly [title: string, description: string, pose: PitaPose];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function MethodJourney({ steps, scrollY, children }: {
	steps: readonly MethodStep[];
	scrollY: MotionValue<number>;
	children: ReactNode;
}) {
	const journey = useRef<HTMLDivElement>(null);
	const scene = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const wrapper = journey.current;
		const panel = scene.current;
		if (!wrapper || !panel) return;

		const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 420px)");
		const stops = panel.querySelectorAll<HTMLLIElement>(".method-step");
		const firstIllustration = stops[0]?.querySelector(".step-marker");
		const section = wrapper.closest("section");
		const last = stops.length - 1;
		if (!section || !firstIllustration || last < 1) return;

		let previousPosition = -1;
		let start = 0;
		let distance = 1;

		function update() {
			if (!wrapper || !panel || !preference.matches) return;

			const position = clamp((start - wrapper.getBoundingClientRect().top) / distance) * last;
			if (position === previousPosition) return;
			previousPosition = position;

			const from = Math.floor(position);
			const stride = clamp((position - from - .12) / .72);
			const walking = stride > 0 && stride < 1;
			const arrived = stride === 1 ? from + 1 : from;
			const current = walking ? from + 1 : arrived;
			const reveal = walking ? clamp(stride * 4) : 1;
			const stridePhase = stride * Math.PI * 6;

			panel.style.setProperty("--method-position", String((from + stride) / last));
			panel.style.setProperty("--method-hop", `${Math.abs(Math.sin(stridePhase)) * -7}px`);
			panel.style.setProperty("--method-tilt", `${Math.sin(stridePhase) * 8}deg`);
			panel.style.setProperty("--method-walker-opacity", String(clamp(Math.min(stride, 1 - stride) * 16)));
			panel.toggleAttribute("data-walking", walking);
			for (const [index, stop] of stops.entries()) {
				stop.toggleAttribute("data-arrived", index <= arrived);
				stop.toggleAttribute("data-revealed", index <= current);
				stop.toggleAttribute("data-current", index === current);
			}
			panel.style.setProperty("--method-reveal", String(reveal));
		}

		function measure() {
			if (!wrapper || !section || !firstIllustration || !preference.matches) return;
			const headerClearance = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
			const topPadding = Number.parseFloat(getComputedStyle(section).paddingBlockStart) || 0;
			const artOffset = firstIllustration.getBoundingClientRect().top - wrapper.getBoundingClientRect().top;
			start = headerClearance + topPadding;
			distance = Math.max(1, topPadding + artOffset - 8);
			previousPosition = -1;
			update();
		}

		function syncPreference() {
			wrapper?.toggleAttribute("data-guided", preference.matches);
			measure();
		}

		syncPreference();
		const unsubscribe = scrollY.on("change", update);
		const resize = new ResizeObserver(measure);
		resize.observe(wrapper);
		resize.observe(panel);
		window.addEventListener("resize", measure);
		preference.addEventListener("change", syncPreference);
		return () => {
			unsubscribe();
			resize.disconnect();
			window.removeEventListener("resize", measure);
			preference.removeEventListener("change", syncPreference);
		};
	}, [scrollY]);

	return (
		<div className="method-journey" ref={journey}>
			<div className="process-content" ref={scene}>
				{children}
				<ol className="method-steps" role="list">
					{steps.map(([title, description, pose], index) => (
						<li className="method-step" key={title}>
							<div className="step-marker">
								{index === 0
									? <PitaHelp pose={pose} label="Método" message="Te cuento cómo pasamos de conocer tu negocio a publicar y medir lo que funciona." />
									: <PitaCharacter pose={pose} />}
							</div>
							<span className="step-number" aria-hidden="true">{index + 1}</span>
							<div className="step-copy">
								<h3>{title}</h3>
								<p>{description}</p>
							</div>
						</li>
					))}
				</ol>
				<div className="method-walk-track" aria-hidden="true">
					<div className="method-walker"><PitaCharacter pose="caminata" /></div>
				</div>
			</div>
		</div>
	);
}
