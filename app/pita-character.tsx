"use client";

import Image, { type StaticImageData } from "next/image";
import openArmsPita from "../public/images/pita/brand/guia.webp";
import heroPita from "../public/images/pita/brand/saludo.webp";
import menuPita from "../public/images/pita/brand/menu.webp";
import manifestoPita from "../public/images/pita/brand/manifiesto.webp";
import walkingPita from "../public/images/pita/brand/caminata.webp";
import discoverPita from "../public/images/pita/brand/descubrimos.webp";
import evolvePita from "../public/images/pita/brand/evolucionamos.webp";
import planPita from "../public/images/pita/brand/planificamos.webp";
import producePita from "../public/images/pita/brand/producimos.webp";
import publishPita from "../public/images/pita/brand/publicamos.webp";
import faqPita from "../public/images/pita/brand/preguntas.webp";
import selectionPita from "../public/images/pita/brand/seleccion.webp";
import servicesPita from "../public/images/pita/brand/servicios.webp";
import silverPita from "../public/images/pita/brand/plata.webp";
import goldPita from "../public/images/pita/brand/oro.webp";
import diamondPita from "../public/images/pita/brand/diamante.webp";

export type PitaSection = "servicios" | "seleccion" | "nosotros" | "asi-trabajamos" | "preguntas";
export type PitaPlanTone = "plata" | "oro" | "diamante" | "personalizado";
type MethodPose = "descubrimos" | "planificamos" | "producimos" | "publicamos" | "evolucionamos";
export type PitaPose = "saludo" | "menu" | "caminata" | Exclude<PitaPlanTone, "personalizado"> | PitaSection | MethodPose;

const artworkByPose: Record<PitaPose, StaticImageData> = {
	saludo: heroPita,
	menu: menuPita,
	caminata: walkingPita,
	servicios: servicesPita,
	seleccion: selectionPita,
	nosotros: manifestoPita,
	plata: silverPita,
	oro: goldPita,
	diamante: diamondPita,
	"asi-trabajamos": openArmsPita,
	preguntas: faqPita,
	descubrimos: discoverPita,
	planificamos: planPita,
	producimos: producePita,
	publicamos: publishPita,
	evolucionamos: evolvePita,
};

const planPose: Record<PitaPlanTone, PitaPose> = {
	plata: "plata",
	oro: "oro",
	diamante: "diamante",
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
		: pose === "preguntas" ? "(max-width: 680px) 185px, 280px" : "120px";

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
