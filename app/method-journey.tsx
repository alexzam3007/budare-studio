"use client";

import { animate, useMotionValue, useMotionValueEvent, type AnimationPlaybackControls } from "framer-motion";
import { useCallback, useEffect, useRef, type PointerEvent, type ReactNode, type WheelEvent } from "react";
import { PitaCharacter, type PitaPose } from "./pita-character";

type MethodStep = readonly [title: string, description: string, pose: PitaPose];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function MethodJourney({ steps, children }: {
	steps: readonly MethodStep[];
	children: ReactNode;
}) {
	const scene = useRef<HTMLDivElement>(null);
	const stepElements = useRef<(HTMLLIElement | null)[]>([]);
	const target = useRef(0);
	const animation = useRef<AnimationPlaybackControls>(null);
	const touchStart = useRef<{ x: number; y: number }>(null);
	const wheel = useRef({ distance: 0, time: 0, moved: false });
	const position = useMotionValue(0);
	const last = steps.length - 1;

	useEffect(() => () => animation.current?.stop(), []);

	useMotionValueEvent(position, "change", (value) => {
		const panel = scene.current;
		if (!panel) return;

		const from = Math.floor(value);
		const stride = value - from;
		const walking = stride > 0;
		const current = walking && target.current > value ? from + 1 : from;
		const phase = stride * Math.PI * 6;

		panel.style.setProperty("--method-position", String(value / last));
		panel.style.setProperty("--method-hop", `${Math.abs(Math.sin(phase)) * -7}px`);
		panel.style.setProperty("--method-tilt", `${Math.sin(phase) * 8}deg`);
		panel.style.setProperty("--method-walker-opacity", String(clamp(Math.min(stride, 1 - stride) * 16)));
		panel.toggleAttribute("data-walking", walking);

		for (const [index, step] of stepElements.current.entries()) {
			if (!step) continue;
			step.toggleAttribute("data-arrived", index <= from);
			step.toggleAttribute("data-revealed", index <= current);
			step.toggleAttribute("data-current", index === current);
			const number = step.querySelector("button");
			if (index === current) number?.setAttribute("aria-current", "step");
			else number?.removeAttribute("aria-current");
		}
	});

	const goTo = useCallback((index: number) => {
		const next = Math.max(0, Math.min(last, index));
		if (next === target.current) return;
		target.current = next;
		animation.current?.stop();

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			position.set(next);
			return;
		}

		animation.current = animate(position, next, {
			duration: Math.min(1.3, .46 * Math.abs(next - position.get())),
			ease: "linear",
		});
	}, [last, position]);

	useEffect(() => {
		const panel = scene.current;
		if (!panel) return;

		const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
		let pinnedAt: number | null = null;
		let travel = 0;
		let lastInput = 0;
		let lastGestureAt = -Infinity;
		let direction = 0;
		let previousY = window.scrollY;
		let finger: { startX: number; startY: number; y: number } | null = null;

		function getFrame(pageY: number) {
			if (!panel) return null;
			const bounds = panel.getBoundingClientRect();
			const header = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
			const space = window.innerHeight - header;
			if (bounds.height > space - 16) return null;
			return { top: bounds.top, header, y: pageY + bounds.top - header - (space - bounds.height) / 2 };
		}

		function routeVertical(event: Event, delta: number, approach = 0) {
			if (!motionAllowed.matches || event.defaultPrevented || !delta) return;
			if (document.querySelector("dialog[open]")) return;

			direction = Math.sign(delta);
			lastGestureAt = performance.now();
			const at = position.get();
			const pageY = window.scrollY;
			// Release only after the corresponding illustration has arrived.
			if ((direction > 0 && at >= last && target.current === last) ||
				(direction < 0 && at <= 0 && target.current === 0)) {
				pinnedAt = null;
				travel = 0;
				return;
			}

			if (pinnedAt === null) {
				if (direction < 0) return;
				const frame = getFrame(pageY);
				if (!frame || frame.y - pageY > delta + approach || frame.top < frame.header) return;
				pinnedAt = Math.max(pageY, frame.y);
			}

			if (event.cancelable) event.preventDefault();
			if (Math.abs(pinnedAt - pageY) > 1) window.scrollTo({ top: pinnedAt, behavior: "instant" });
			if (event.timeStamp - lastInput > 160 || Math.sign(travel) !== direction) travel = 0;
			lastInput = event.timeStamp;
			if (at !== target.current) return;
			travel += delta;
			if (Math.abs(travel) < 26) return;

			travel = 0;
			goTo(target.current + direction);
		}

		function onPageScroll() {
			const pageY = window.scrollY;
			const fromY = previousY;
			previousY = pageY;

			if (!panel || !motionAllowed.matches) return;
			const recentGesture = performance.now() - lastGestureAt < 240;
			if (!recentGesture) pinnedAt = null;

			if (pinnedAt === null && panel.getBoundingClientRect().top >= window.innerHeight) {
				if (target.current !== 0) {
					target.current = 0;
					animation.current?.stop();
					position.set(0);
				}
				return;
			}
			if (!recentGesture || (direction > 0 && position.get() >= last) ||
				(direction < 0 && position.get() <= 0 && target.current === 0)) return;

			// Momentum events may move the document even when the gesture began above Método.
			if (pinnedAt === null && direction > 0) {
				const frame = getFrame(pageY);
				if (!frame || fromY >= frame.y || pageY < frame.y) return;
				pinnedAt = frame.y;
				if (position.get() === target.current) goTo(target.current + 1);
			}
			if (pinnedAt !== null && Math.abs(pinnedAt - pageY) > 1) {
				window.scrollTo({ top: pinnedAt, behavior: "instant" });
			}
		}

		function releaseFrame() {
			pinnedAt = null;
			travel = 0;
			lastGestureAt = -Infinity;
		}

		function onWheel(event: globalThis.WheelEvent) {
			if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
			const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
			routeVertical(event, event.deltaY * scale);
		}

		function onTouchStart(event: TouchEvent) {
			const touch = event.touches[0];
			finger = event.touches.length === 1 ? { startX: touch.clientX, startY: touch.clientY, y: touch.clientY } : null;
		}

		function onTouchMove(event: TouchEvent) {
			if (!finger || event.touches.length !== 1) return;
			const { clientX, clientY } = event.touches[0];
			const delta = finger.y - clientY;
			finger.y = clientY;
			const vertical = Math.abs(finger.startY - clientY);
			if (vertical < 8 || vertical <= Math.abs(finger.startX - clientX)) return;
			// Claim an approaching swipe before the browser starts native touch momentum.
			routeVertical(event, delta, 48);
		}

		window.addEventListener("wheel", onWheel, { passive: false });
		window.addEventListener("touchstart", onTouchStart, { passive: true });
		window.addEventListener("touchmove", onTouchMove, { passive: false });
		window.addEventListener("scroll", onPageScroll, { passive: true });
		window.addEventListener("hashchange", releaseFrame);
		return () => {
			window.removeEventListener("wheel", onWheel);
			window.removeEventListener("touchstart", onTouchStart);
			window.removeEventListener("touchmove", onTouchMove);
			window.removeEventListener("scroll", onPageScroll);
			window.removeEventListener("hashchange", releaseFrame);
		};
	}, [goTo, last, position]);

	function scrollHorizontally(event: WheelEvent<HTMLDivElement>) {
		if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
		const gesture = wheel.current;
		if (event.timeStamp - gesture.time > 160) {
			gesture.distance = 0;
			gesture.moved = false;
		}
		gesture.time = event.timeStamp;
		if (gesture.moved) return;
		gesture.distance += event.deltaX * (event.deltaMode === 1 ? 16 : 1);
		if (Math.abs(gesture.distance) < 28) return;
		gesture.moved = true;
		goTo(target.current + Math.sign(gesture.distance));
	}

	function startSwipe(event: PointerEvent<HTMLDivElement>) {
		if (event.pointerType !== "mouse") touchStart.current = { x: event.clientX, y: event.clientY };
	}

	function endSwipe(event: PointerEvent<HTMLDivElement>) {
		const start = touchStart.current;
		touchStart.current = null;
		if (!start) return;
		const x = start.x - event.clientX;
		const y = start.y - event.clientY;
		if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y)) goTo(target.current + Math.sign(x));
	}

	return (
		<div className="method-journey">
			<div className="process-content" ref={scene}>
				{children}
				<div className="method-interaction" onWheel={scrollHorizontally} onPointerDown={startSwipe}
					onPointerUp={endSwipe} onPointerCancel={() => { touchStart.current = null; }}>
					<ol className="method-steps" role="list">
						{steps.map(([title, description, pose], index) => (
							<li className="method-step" key={title} ref={(step) => { stepElements.current[index] = step; }}
								data-arrived={index === 0 ? "" : undefined} data-revealed={index === 0 ? "" : undefined}
								data-current={index === 0 ? "" : undefined}>
								<div className="step-marker"><PitaCharacter pose={pose} /></div>
								<button type="button" className="step-number" aria-label={`Paso ${index + 1}: ${title}`}
									aria-current={index === 0 ? "step" : undefined} onClick={() => goTo(index)}>{index + 1}</button>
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
		</div>
	);
}
