import { createHash } from "node:crypto";
import { serviceGroups } from "../../services";
import { siteConfig } from "../../site-config";

const services = new Map(serviceGroups.flatMap(({ items }) => items.map(({ id, label }) => [id, label])));
const emailPattern = /^[^\s@,;<>"\\]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const bodyLimit = 4096;
const limitWindow = 10 * 60_000;
const requests = new Map<string, { count: number; expires: number }>();

function allowRequest(address: string, email: string) {
	const now = Date.now();
	for (const [key, entry] of requests) {
		if (entry.expires <= now) requests.delete(key);
	}
	const limits = [[`ip:${address}`, 20], [`email:${email.toLowerCase()}`, 3]] as const;
	if (requests.size >= 4000 || limits.some(([key, limit]) => (requests.get(key)?.count ?? 0) >= limit)) {
		return false;
	}
	for (const [key] of limits) {
		const entry = requests.get(key) ?? { count: 0, expires: now + limitWindow };
		entry.count += 1;
		requests.set(key, entry);
	}
	return true;
}

function readPriceTable() {
	try {
		const prices: unknown = JSON.parse(process.env.BUDARE_QUOTE_PRICES ?? "null");
		return prices && typeof prices === "object" && !Array.isArray(prices)
			? prices as Record<string, unknown>
			: null;
	} catch {
		return null;
	}
}

export async function POST(request: Request) {
	const origin = request.headers.get("origin");
	const canonicalOrigin = process.env.SITE_URL?.replace(/\/$/, "");
	if (origin !== new URL(request.url).origin && origin !== canonicalOrigin) {
		return Response.json({}, { status: 403 });
	}
	if (Number(request.headers.get("content-length")) > bodyLimit) {
		return Response.json({}, { status: 413 });
	}

	let submission: unknown;
	try {
		const body = await request.text();
		if (body.length > bodyLimit) return Response.json({}, { status: 413 });
		submission = JSON.parse(body);
	} catch {
		return Response.json({}, { status: 400 });
	}
	if (!submission || typeof submission !== "object") return Response.json({}, { status: 400 });
	const { email, items } = submission as Record<string, unknown>;
	if (typeof email !== "string" || email.length > 254 || !emailPattern.test(email) ||
		!Array.isArray(items) || !items.length || items.length > services.size ||
		!items.every((id): id is string => typeof id === "string" && services.has(id)) ||
		new Set(items).size !== items.length) {
		return Response.json({}, { status: 400 });
	}

	const prices = readPriceTable();
	const currency = process.env.BUDARE_QUOTE_CURRENCY;
	const apiKey = process.env.RESEND_API_KEY;
	const from = process.env.BUDARE_QUOTE_FROM;
	if (!prices || !currency || !/^[A-Z]{3}$/.test(currency) || !apiKey || !from) {
		return Response.json({}, { status: 503 });
	}
	const selected = [...services].filter(([id]) => items.includes(id));
	const amounts = selected.map(([id]) => prices[id]);
	if (!amounts.every((value): value is number =>
		typeof value === "number" && Number.isSafeInteger(value) && value >= 0)) {
		return Response.json({}, { status: 503 });
	}
	const total = amounts.reduce((sum, amount) => sum + amount, 0);
	if (!Number.isSafeInteger(total)) return Response.json({}, { status: 503 });

	const address = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
	if (!allowRequest(address, email)) return Response.json({}, { status: 429 });

	const money = new Intl.NumberFormat("es-AR", { style: "currency", currency, currencyDisplay: "code" });
	const scale = 10 ** (money.resolvedOptions().maximumFractionDigits ?? 2);
	const lines = selected.map(([, label], index) => `${label}: ${money.format(amounts[index] / scale)}`);
	const quote = [
		"Hola, acá está la cotización del plan que armaste.",
		"",
		...lines,
		"",
		`Total: ${money.format(total / scale)}`,
		"",
		"Si tenés preguntas, podés responder este correo.",
		siteConfig.brand,
	].join("\n");
	const key = createHash("sha256").update(JSON.stringify([email, quote, from])).digest("hex");

	try {
		const response = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
				"Idempotency-Key": `budare-quote/${key}`,
			},
			body: JSON.stringify({
				from,
				to: [email],
				reply_to: siteConfig.email,
				subject: `Tu cotización de ${siteConfig.brand}`,
				text: quote,
			}),
			signal: AbortSignal.timeout(8000),
		});
		if (response.ok) return Response.json({ sent: true });
	} catch {
		return Response.json({}, { status: 502 });
	}
	return Response.json({}, { status: 502 });
}
