import { useEffect, type RefObject } from "react";
import type { MotionValue } from "framer-motion";

const clampProgress = (value: number) => Math.min(1, Math.max(0, value));

export function useSectionMotion(page: RefObject<HTMLElement | null>, scrollY: MotionValue<number>) {
	useEffect(() => {
		const elements = page.current?.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
		if (!elements || !("IntersectionObserver" in window)) return;

		const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
		const nearby = new Set<HTMLElement>();
		const shifts = new WeakMap<HTMLElement, number>();
		function update() {
			if (!preference.matches) return;
			const height = window.innerHeight;

			const states = Array.from(nearby, (element) => {
				const shift = shifts.get(element) ?? 0;
				const top = element.getBoundingClientRect().top - (element.matches(":focus-within") ? 0 : shift);
				const timeline = element.classList.contains("timeline");
				const progress = clampProgress((height - top) / (height * (timeline ? 0.71 : 0.54)));
				const distance = timeline || element.matches(".timeline > li") ? 0 : Math.min(80, height * 0.1);
				return { element, progress, shift: (1 - progress) * distance };
			});

			for (const { element, progress, shift } of states) {
				shifts.set(element, shift);
				element.style.setProperty("--reveal", String(progress));
				element.style.setProperty("--reveal-shift", `${shift}px`);
			}
		}

		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) nearby.add(entry.target as HTMLElement);
			update();
			for (const entry of entries) {
				if (!entry.isIntersecting) nearby.delete(entry.target as HTMLElement);
			}
		}, { rootMargin: "160px 0px" });
		for (const element of elements) observer.observe(element);

		const unsubscribe = scrollY.on("change", update);
		window.addEventListener("resize", update);
		preference.addEventListener("change", update);
		return () => {
			observer.disconnect();
			unsubscribe();
			window.removeEventListener("resize", update);
			preference.removeEventListener("change", update);
		};
	}, [page, scrollY]);
}
