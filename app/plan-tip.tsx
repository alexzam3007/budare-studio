"use client";

import { Info } from "lucide-react";
import { useId, useState } from "react";

export function PlanTip({ name, children }: { name: string; children: string }) {
	const id = useId();
	const [hovered, setHovered] = useState(false);
	const [pinned, setPinned] = useState(false);
	const open = hovered || pinned;

	function close() {
		setHovered(false);
		setPinned(false);
	}

	return (
		<div className="plan-tip"
			onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
			onPointerLeave={() => setHovered(false)}>
			<button type="button" aria-label={`Cuándo elegir Pack ${name}`} aria-expanded={open} aria-controls={id}
				onClick={() => { if (pinned) close(); else setPinned(true); }}
				onBlur={close}
				onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
				<Info size={18} aria-hidden="true" />
			</button>
			<p className="plan-tip-copy" id={id} hidden={!open}>{children}</p>
		</div>
	);
}
