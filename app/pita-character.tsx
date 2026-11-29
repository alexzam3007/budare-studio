"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import artwork from "../docs/Budare_Logo_Kit_V5/PITA_Cartoon_Toon_web.png";

export function PitaCharacter({
	alt = "PITA, una arepa reina pepiada con delantal de Budare, guiña un ojo y hace el gesto de paz.",
	sizes = "(max-width: 560px) 112px, 276px",
}: { alt?: string; sizes?: string }) {
	const character = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const element = character.current;
		if (!element || !("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver(([entry]) => {
			element.toggleAttribute("data-in-view", entry.intersectionRatio >= 0.15);
		}, { threshold: 0.15 });
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	return (
		<div className="pita-character" ref={character}>
			<div className="pita-artwork">
				<Image
					src={artwork}
					alt={alt}
					width={artwork.width}
					height={artwork.height}
					sizes={sizes}
				/>
			</div>
			<span className="pita-shadow" aria-hidden="true" />
		</div>
	);
}
