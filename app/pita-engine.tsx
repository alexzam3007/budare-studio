"use client";

import { useEffect, useId, useRef, useState, type AnimationEvent, type PointerEvent } from "react";

export type PitaEngineState = "idle" | "blink" | "wave" | "walk" | "celebrate";

const arepa = "M80 96C91 65 118 48 151 47C183 45 214 61 226 88C239 112 239 144 228 168C217 196 187 213 153 214C119 216 87 204 74 181C60 156 64 118 80 96Z";
const completedActions = { blink: "pita-engine-blink-once", wave: "pita-engine-wave", celebrate: "pita-engine-celebrate" };

function Leg({ side }: { side: "left" | "right" }) {
	const left = side === "left";

	return (
		<g transform={left ? "translate(126 199)" : "translate(177 199)"}>
			<g className={`engine-leg engine-leg--${side}`} data-part={`leg-${side}`}>
				<path d="M0 0Q-3 12 0 24" fill="none" strokeWidth="14" />
				<g transform="translate(0 23)">
					<g className="engine-knee" data-part={`knee-${side}`}>
						<path d="M0 0Q2 9-1 17" fill="none" strokeWidth="12" />
						<g transform={left ? "translate(-1 16)" : "translate(-1 16) scale(-1 1)"}>
							<g className="engine-shoe" data-part={`shoe-${side}`}>
								<path className="engine-salmon" d="M-4-7C-14-9-20-4-25 3C-31 8-34 13-33 20C-22 26 1 26 16 21L15 5Q9-6-4-7Z" />
								<path className="engine-cream" d="M-33 16Q-12 22 16 17V24Q-13 30-33 24Z" />
								<path d="M-20 1Q-11-2-5 0M-24 6Q-15 3-9 5" fill="none" stroke="var(--brand-secondary)" strokeWidth="2.5" />
							</g>
						</g>
					</g>
				</g>
			</g>
		</g>
	);
}

export function PitaEngine({
	state = "idle",
	follow = true,
	onComplete,
}: {
	state?: PitaEngineState;
	follow?: boolean;
	onComplete?: () => void;
}) {
	const container = useRef<HTMLSpanElement>(null);
	const [visible, setVisible] = useState(false);
	const bodyClip = `pita-body-${useId()}`;

	useEffect(() => {
		const element = container.current;
		if (!element || !("IntersectionObserver" in window)) return;

		const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	function followPointer(event: PointerEvent<HTMLSpanElement>) {
		if (!follow || !visible || event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const element = event.currentTarget;
		const bounds = element.getBoundingClientRect();
		element.style.setProperty("--eye-x", `${(event.clientX - bounds.left) / bounds.width * 6 - 3}px`);
		element.style.setProperty("--eye-y", `${(event.clientY - bounds.top) / bounds.height * 4 - 2}px`);
	}

	function resetEyes(event: PointerEvent<HTMLSpanElement>) {
		event.currentTarget.style.removeProperty("--eye-x");
		event.currentTarget.style.removeProperty("--eye-y");
	}

	function completeAction(event: AnimationEvent<SVGSVGElement>) {
		if (state !== "idle" && state !== "walk" && event.animationName === completedActions[state]) onComplete?.();
	}

	return (
		<span className="pita-engine" ref={container} data-state={state} data-visible={visible} onPointerMove={followPointer} onPointerLeave={resetEyes}>
			<svg viewBox="-9 -18 318 318" role="img" aria-label="Prototipo de PITA, una arepa reina pepiada con guiño y sonrisa" onAnimationEnd={completeAction}>
				<defs><clipPath id={bodyClip}><path d={arepa} /></clipPath></defs>
				<g className="engine-rig" stroke="var(--brand-primary)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
					<g data-part="legs">
						<Leg side="left" />
						<Leg side="right" />
					</g>
					<g data-part="torso">
						<g transform="translate(218 150)">
							<g className="engine-arm engine-arm--right" data-part="arm-right">
								<path d="M-4 0C16-2 30 12 21 29L13 37" fill="none" strokeWidth="17" />
								<path className="engine-cream" d="M10 25Q19 19 27 26C32 32 27 44 20 49Q11 55 6 47C-1 43-3 33 2 29Q5 25 10 25Z" />
								<path d="M6 30q7-1 10 7" fill="none" strokeWidth="2.4" />
							</g>
						</g>
						<g transform="translate(82 151)">
							<g className="engine-arm engine-arm--left" data-part="arm-left">
								<path d="M6 5C-13 1-26-10-32-25" fill="none" strokeWidth="17" />
								<path className="engine-cream" d="M-29-21C-37-20-44-24-50-30Q-57-37-51-41Q-46-44-39-38L-47-54Q-50-61-45-63Q-41-65-37-59L-28-45L-30-61Q-31-68-26-69Q-20-70-19-63L-17-42Q-11-46-7-42Q-3-37-9-32L-17-24Q-22-20-29-21Z" />
								<path d="M-39-38Q-34-32-29-35M-17-42Q-24-40-25-34" fill="none" strokeWidth="2.2" />
							</g>
						</g>
						<path data-part="body" className="engine-dough" d={arepa} strokeWidth="4.4" />
						<g clipPath={`url(#${bodyClip})`} strokeWidth="2.5">
							<path d="M64 135Q72 180 113 194Q172 213 228 171L229 226H62Z" fill="var(--brand-hazelnut)" stroke="none" opacity=".56" />
							<path d="M83 111Q93 83 119 71Q109 80 102 96Q94 114 90 129Q82 126 83 111Z" fill="var(--brand-secondary)" opacity=".62" stroke="none" />
							<path d="M90 154l7-4m18 13 5-4m81-12 8-4m-6 18 5-4" fill="none" stroke="#D7983F" />
							<path data-part="ribbon-band" className="engine-salmon" d="M68 173Q148 197 231 171L231 185Q152 205 68 188Z" />
							<g data-part="apron">
								<path className="engine-cream" d="M108 168Q115 160 122 173Q154 182 185 171Q193 160 201 168L207 226L98 227Z" strokeWidth="3.4" />
								<circle className="engine-salmon" cx="116" cy="176" r="5" />
								<circle className="engine-salmon" cx="194" cy="175" r="5" />
								<path fill="var(--brand-primary)" stroke="none" fillRule="evenodd" d="M143 183h6v10q5-5 10-2 7 4 4 12-3 7-14 3v2h-6Zm6 14q0 5 4 5t4-4-4-4-4 3Z" />
								<rect fill="var(--brand-accent)" stroke="none" x="166" y="200" width="5" height="5" />
							</g>
						</g>
						<path d={arepa} fill="none" strokeWidth="4.4" />
						<g className="engine-salmon" data-part="ribbon-knot">
							<path d="M90 179Q72 181 59 198Q73 199 88 190Q75 201 67 216Q82 214 96 191Z" />
							<path d="M83 177Q88 172 96 178Q101 185 94 190Q85 191 83 183Z" />
							<path d="M75 193l10-7" fill="none" strokeWidth="1.7" />
						</g>
						<g data-part="filling">
							<path fill="var(--brand-sweet-lime)" d="M75 101Q64 91 71 79Q68 63 88 59Q90 42 109 43Q109 27 132 27Q132 10 156 11Q179 11 186 31Q202 25 214 39Q234 41 237 57Q248 65 243 79L232 94Q219 73 199 67Q168 57 142 67Q100 76 75 101Z" />
							<path fill="var(--brand-accent)" stroke="none" d="M137 26Q155 12 172 25Q158 23 149 35ZM78 78Q85 65 99 68L88 78ZM213 44Q227 44 233 59L220 54Z" />
							<path className="engine-cream" d="M72 98Q69 89 83 83Q77 77 92 69Q92 62 108 57Q109 49 127 48Q132 36 151 37Q162 29 178 37Q195 31 210 42Q223 41 227 48Q234 52 225 57Q238 60 242 70Q244 78 235 79Q224 75 214 67Q200 65 189 62Q175 67 164 63Q149 61 135 72Q122 82 109 79Q98 89 87 88Q81 102 72 98Z" />
							<path d="M104 71q11 1 20-7m5-8q11-1 16-7m25 2q11-6 25-4m17 8 11 5" fill="none" stroke="#D7983F" strokeWidth="2" />
						</g>
						<g data-part="face">
							<path d="M108 105Q119 95 132 103m48-4q11-12 24-5" fill="none" strokeWidth="4.5" />
							<path data-part="wink" d="M112 119l22 6-19 7" fill="none" strokeWidth="5.3" />
							<g className="engine-eye-target" data-part="eye-target">
								<g className="engine-blink" data-part="eye">
									<path d="M179 117Q186 105 199 108L194 113Q199 116 196 123Q192 131 184 128Q176 126 179 117Z" fill="var(--brand-primary)" />
								</g>
							</g>
							<path d="M145 138Q165 144 190 130Q192 158 174 166Q155 174 145 138Z" fill="var(--brand-primary)" />
							<path className="engine-salmon" stroke="none" d="M157 157Q166 148 180 155Q174 169 165 164Z" />
							<path d="M99 143l11-4m91-1 11-5" fill="none" stroke="var(--brand-salmon)" strokeWidth="5" />
						</g>
					</g>
				</g>
			</svg>
		</span>
	);
}
