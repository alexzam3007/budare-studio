import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import reference from "../../../public/images/pita/brand/saludo.webp";
import { PitaEngine } from "../../pita-engine";
import { PitaReview } from "./pita-review";
import "./pita-engine.css";

export const metadata: Metadata = {
	title: "PITA Engine | Vista previa",
	robots: { index: false, follow: false },
};

export default function PitaPreview() {
	return (
		<main className="pita-review">
			<div className="pita-review-inner">
				<Link className="pita-review-back" href="/">← <span className="brand-name">Budare STUDIO</span></Link>
				<h1>PITA Engine<span className="title-dot"><span className="sr-only">.</span></span></h1>
				<p>Prototipo vectorial V6 para aprobación visual.</p>
				<div className="pita-review-grid">
					<section className="pita-review-panel" aria-labelledby="reference-title">
						<h2 id="reference-title">Pita · ilustración del manual</h2>
						<div className="pita-review-stage">
							<Image src={reference} alt="PITA, la arepa reina pepiada, sonríe y saluda con anteojos de sol." />
						</div>
						<p>Ilustración oficial</p>
					</section>
					<section className="pita-review-panel" aria-labelledby="prototype-title">
						<h2 id="prototype-title">Prototipo animado</h2>
						<PitaReview />
					</section>
				</div>
				<section className="pita-review-small" aria-labelledby="scale-title">
					<h2 id="scale-title">Escala de sección</h2>
					<PitaEngine follow={false} />
				</section>
			</div>
		</main>
	);
}
