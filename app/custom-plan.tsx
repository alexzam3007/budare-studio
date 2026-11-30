"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { PlanPita } from "./pita-character";
import { serviceGroups } from "./services";
import { siteConfig } from "./site-config";

export function CustomPlan() {
	const titleId = useId();
	const [items, setItems] = useState<string[]>([]);
	const [result, setResult] = useState<"sending" | "sent" | "unavailable" | "error">();
	const selectedServices = serviceGroups.flatMap(({ items: services }) =>
		services.filter(({ id }) => items.includes(id)).map(({ label }) => label)
	);
	const contactBody = ["Hola, quisiera consultar por un plan Personalizado.", "", ...selectedServices]
		.join("\n");
	const contactLink = `mailto:${siteConfig.email}?subject=Plan%20Personalizado&body=${encodeURIComponent(contactBody)}`;

	async function requestQuote(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!items.length || result === "sending") return;
		const email = new FormData(event.currentTarget).get("email");
		setResult("sending");
		try {
			const response = await fetch("/api/cotizaciones", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, items }),
			});
			setResult(response.ok ? "sent" : response.status === 503 ? "unavailable" : "error");
		} catch {
			setResult("error");
		}
	}

	return (
		<article className="plan plan-custom" aria-labelledby={titleId}>
			<div className="plan-heading">
				<div>
					<h3 id={titleId}>Personalizado</h3>
					<p>Elegí los servicios que necesita tu negocio y pedí una cotización por correo.</p>
				</div>
				<PlanPita tone="personalizado" />
			</div>
			<form onSubmit={requestQuote}>
				<fieldset className="quote-options" disabled={result === "sending"}>
					<legend>Elegí qué querés incluir</legend>
					<div className="quote-groups">
						{serviceGroups.map(({ title, items: services }) => (
							<fieldset className="quote-group" key={title[0]}>
								<legend>{title.join(" ")}</legend>
								{services.map(({ id, label }) => (
									<label key={id}>
										<input type="checkbox" checked={items.includes(id)} onChange={(event) => {
											const checked = event.currentTarget.checked;
											setItems((previous) => checked ? [...previous, id] : previous.filter((item) => item !== id));
											setResult(undefined);
										}} />
										{label}
									</label>
								))}
							</fieldset>
						))}
					</div>
				</fieldset>
				<div className="quote-request">
					<label className="quote-email">
						Tu correo electrónico
						<input type="email" name="email" autoComplete="email" required maxLength={254}
							readOnly={result === "sending"} onChange={() => setResult(undefined)} />
					</label>
					<button className="button button-accent quote-submit" type="submit"
						disabled={!items.length || result === "sending" || result === "sent"}>
						{result === "sending" ? "Enviando…" : "Recibir cotización"} <ArrowUpRight size={15} aria-hidden="true" />
					</button>
				</div>
				<div className="quote-status" role="status">
					{result === "sent" && "Enviamos la cotización a tu correo."}
					{result === "unavailable" && "La cotización automática todavía no está disponible."}
					{result === "error" && "No pudimos enviar tu cotización. Podés volver a intentarlo más tarde."}
				</div>
				{(result === "error" || result === "unavailable") && <a className="quote-contact" href={contactLink}>Consultar por correo</a>}
			</form>
		</article>
	);
}
