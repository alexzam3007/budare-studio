"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function MobileCardRail({
	label,
	className,
	animate = false,
	children,
}: {
	label: string;
	className: string;
	animate?: boolean;
	children: ReactNode;
}) {
	const id = useId();
	const rail = useRef<HTMLDivElement>(null);
	const [edges, setEdges] = useState({ start: true, end: false });

	useEffect(() => {
		const element = rail.current;
		if (!element) return;

		function updateEdges() {
			if (!element?.clientWidth) return;
			const position = element.scrollLeft;
			const limit = element.scrollWidth - element.clientWidth;
			const start = position <= 1;
			const end = position >= limit - 1;
			setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
		}

		const resize = new ResizeObserver(updateEdges);
		resize.observe(element);
		Array.from(element.children).forEach((card) => resize.observe(card));
		element.addEventListener("scroll", updateEdges, { passive: true });
		updateEdges();
		return () => {
			resize.disconnect();
			element.removeEventListener("scroll", updateEdges);
		};
	}, []);

	function move(direction: -1 | 1) {
		const element = rail.current;
		if (!element || (direction < 0 ? edges.start : edges.end)) return;

		const position = element.scrollLeft;
		const stops = Array.from(element.children, (card) => (card as HTMLElement).offsetLeft);
		const target = direction < 0
			? stops.filter((stop) => stop < position - 2).pop() ?? 0
			: stops.find((stop) => stop > position + 2) ?? element.scrollWidth;

		const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
		element.scrollTo({ left: target, behavior });
	}

	return (
		<>
			<div className="mobile-rail-controls" role="group" aria-label={`Navegar por ${label}`}>
				<button type="button" aria-label={`Anterior en ${label}`} aria-controls={id} aria-disabled={edges.start} onClick={() => move(-1)}>
					<ArrowLeft size={19} aria-hidden="true" />
				</button>
				<button type="button" aria-label={`Siguiente en ${label}`} aria-controls={id} aria-disabled={edges.end} onClick={() => move(1)}>
					<ArrowRight size={19} aria-hidden="true" />
				</button>
			</div>
			<div ref={rail} id={id} className={`${className} mobile-rail`} role="region" aria-label={label} data-scene-items={animate ? "" : undefined} data-horizontal-reveal={animate ? "" : undefined}>
				{children}
			</div>
		</>
	);
}
