"use client";

import { useState } from "react";
import { PitaEngine, type PitaEngineState } from "../../pita-engine";

const actions: { state: PitaEngineState; label: string }[] = [
	{ state: "idle", label: "Reposo" },
	{ state: "blink", label: "Parpadeo" },
	{ state: "wave", label: "Saludo" },
	{ state: "walk", label: "Caminata" },
	{ state: "celebrate", label: "Celebración" },
];

export function PitaReview() {
	const [playback, setPlayback] = useState<{ state: PitaEngineState; take: number }>({ state: "idle", take: 0 });

	function play(state: PitaEngineState) {
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		setPlayback((current) => ({ state: reduceMotion ? "idle" : state, take: current.take + 1 }));
	}

	return (
		<>
			<div className="pita-review-stage">
				<PitaEngine
					key={playback.take}
					state={playback.state}
					onComplete={() => setPlayback((current) => ({ ...current, state: "idle" }))}
				/>
			</div>
			<div className="pita-review-actions" role="group" aria-label="Animaciones de PITA">
				{actions.map(({ state, label }) => (
					<button key={state} type="button" aria-pressed={playback.state === state} onClick={() => play(state)}>
						{label}
					</button>
				))}
			</div>
			<p className="pita-review-pointer">Mové el cursor sobre PITA para probar el seguimiento de la mirada.</p>
			<p className="pita-review-reduced">La preferencia de movimiento reducido está activa.</p>
		</>
	);
}
