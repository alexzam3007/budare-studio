import { useEffect, type RefObject } from "react";
import type { MotionValue } from "framer-motion";

const clampProgress = (value: number) => Math.min(1, Math.max(0, value));

export function useSectionMotion(page: RefObject<HTMLElement | null>, scrollY: MotionValue<number>) {
	useEffect(() => {
		const root = page.current;
		if (!root || !("IntersectionObserver" in window)) return;

		const elements = root.querySelectorAll<HTMLElement>(
			"[data-scroll-reveal], [data-scene], [data-scene-title], [data-service-scroll], [data-scene-items]:not(.portfolio-rail) > *",
		);
		const sequence = new Map<Element, number>();
		for (const group of root.querySelectorAll("[data-scene-items]:not(.portfolio-rail)")) {
			Array.from(group.children).forEach((item, index) => sequence.set(item, index % 5));
		}

		const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
		const nearby = new Set<HTMLElement>();
		const shifts = new WeakMap<HTMLElement, number>();
		function update() {
			if (!preference.matches) return;
			const height = window.innerHeight;
			const staggerStep = window.innerWidth > 680 ? 0.09 : 0.04;
			const topClearance = Math.min(90, height * 0.12);

			const states = Array.from(nearby, (element) => {
				// Measure the layout position even while this element is translated.
				const shift = element.matches(":focus-within") ? 0 : (shifts.get(element) ?? 0);
				const bounds = element.getBoundingClientRect();
				const top = bounds.top - shift;
				const bottom = bounds.bottom - shift;
				const service = element.hasAttribute("data-service-scroll");
				const scene = element.hasAttribute("data-scene");
				const group = element.hasAttribute("data-scene-items");
				const travel = service
					? Math.min(200, height * 0.26)
					: Math.min(210, height * 0.27, Math.max(88, bounds.height * 0.85));
				const entrance = height - top;
				const exit = bottom - topClearance;
				const offset = (sequence.get(element) ?? 0) * staggerStep;
				const progress = clampProgress((Math.min(entrance, exit) / travel - offset) / (1 - offset * 0.55));
				const eased = progress * progress * (3 - 2 * progress);
				const horizontal = element.parentElement?.hasAttribute("data-horizontal-reveal");
				const distance = scene || group || service || horizontal ? 0 : Math.min(52, height * 0.07);
				const direction = entrance <= exit ? 1 : -1;
				return { element, progress: service ? progress : eased, scene, service, shift: (1 - eased) * distance * direction };
			});

			for (const state of states) {
				const { element, progress, scene, service, shift } = state;
				if (service) {
					element.style.setProperty("--service-progress", String(progress));
					continue;
				}
				if (scene) {
					element.style.setProperty("--scene-progress", String(progress));
					continue;
				}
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
