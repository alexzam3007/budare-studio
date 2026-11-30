"use client";

import Image, { type StaticImageData } from "next/image";
import openArmsPita from "../public/images/pita/contacto.webp";
import heroPita from "../public/images/pita/saludo-transparente-v2.webp";
import manifestoPita from "../public/images/pita/manifiesto-v2.webp";
import walkingPita from "../public/images/pita/metodo.webp";
import discoverPita from "../public/images/pita/metodo-descubrimos.webp";
import evolvePita from "../public/images/pita/metodo-evolucionamos.webp";
import publishPita from "../public/images/pita/metodo-publicamos.webp";
import plansPita from "../public/images/pita/planes-v2.webp";
import faqPita from "../public/images/pita/preguntas-v2.webp";
import selectionPita from "../public/images/pita/seleccion-rodaje-v3.png";
import servicesPita from "../public/images/pita/servicios-sentado-v3.png";

export type PitaSection = "servicios" | "seleccion" | "nosotros" | "asi-trabajamos" | "preguntas";
export type PitaPlanTone = "plata" | "oro" | "diamante" | "personalizado";
type MethodPose = "descubrimos" | "planificamos" | "producimos" | "publicamos" | "evolucionamos";
export type PitaPose = "saludo" | "caminata" | "planes" | PitaSection | MethodPose;

const artworkByPose: Record<PitaPose, StaticImageData> = {
	saludo: heroPita,
	caminata: walkingPita,
	servicios: servicesPita,
	seleccion: selectionPita,
	nosotros: manifestoPita,
	planes: plansPita,
	"asi-trabajamos": openArmsPita,
	preguntas: faqPita,
	descubrimos: discoverPita,
	planificamos: servicesPita,
	producimos: selectionPita,
	publicamos: publishPita,
	evolucionamos: evolvePita,
};

const planPose: Record<PitaPlanTone, PitaPose> = {
	plata: "planes",
	oro: "planes",
	diamante: "evolucionamos",
	personalizado: "planificamos",
};

export function PlanPita({ tone }: { tone: PitaPlanTone }) {
	return (
		<div className="plan-pita" data-tone={tone} aria-hidden="true">
			<PitaCharacter pose={planPose[tone]} />
		</div>
	);
}

export function PitaCharacter({ pose, onWaveReady }: { pose: PitaPose; onWaveReady?: () => void }) {
	const waving = pose === "saludo";
	const artwork = artworkByPose[pose];
	const sizeHint = waving ? "(max-width: 680px) 150px, (max-width: 1099px) 206px, 276px"
		: pose === "preguntas" ? "(max-width: 680px) 150px, 225px" : "120px";

	return (
		<span className="pita-character" data-pose={pose} aria-hidden="true">
			<Image
				className="pita-frame"
				src={artwork}
				alt=""
				sizes={sizeHint}
				loading={waving ? "eager" : "lazy"}
				unoptimized={waving}
				onLoad={waving ? onWaveReady : undefined}
			/>
		</span>
	);
}
