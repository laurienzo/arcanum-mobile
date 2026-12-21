/**
 * Traduzione italiana (aggiunta per la versione mobile).
 * - I testi del gioco arrivano da data/i18n/<lingua>.json, indicizzati per id,
 *   e sostituiscono nome, descrizione ecc. prima che i dati vengano letti.
 * - I testi dell'interfaccia sono tradotti nel DOM con il dizionario in ui-it.js.
 */
import { EXACT, PREFIX, REGEX } from "./ui-it.js";

const KEY = "arcanum-lang";

const pickLang = () => {
	try {
		const v = window.localStorage.getItem(KEY);
		if (v === "it" || v === "en") return v;
	} catch (e) {}
	const nav = (navigator.language || "").toLowerCase();
	return nav.startsWith("it") ? "it" : "en";
};

export const LANG = typeof window !== "undefined" ? pickLang() : "en";

export const setLang = v => {
	try {
		window.localStorage.setItem(KEY, v);
	} catch (e) {}
};

/* ---------- testi del gioco ---------- */

let overlay = null;

export const loadOverlay = async dir => {
	if (LANG === "en") return null;
	if (overlay) return overlay;
	try {
		const r = await window.fetch(dir + "i18n/" + LANG + ".json", { cache: "no-cache" });
		overlay = r.ok ? await r.json() : {};
	} catch (e) {
		console.warn("traduzione non caricata", e);
		overlay = {};
	}
	return overlay;
};

const applyTo = (obj, tr) => {
	for (const k in tr) {
		const v = tr[k];
		const dot = k.indexOf(".");
		if (dot > 0) {
			const head = k.slice(0, dot);
			const sub = obj[head];
			if (sub && typeof sub === "object") sub[k.slice(dot + 1)] = v;
		} else if (typeof obj[k] === "string" || k === "name") {
			obj[k] = v;
		}
	}
};

/** Applica le traduzioni a tutti gli oggetti con id nei file caricati. */
export const translateData = (data, depth = 0) => {
	if (!overlay || !data || typeof data !== "object" || depth > 6) return data;
	if (Array.isArray(data)) {
		for (const it of data) translateData(it, depth + 1);
		return data;
	}
	if (typeof data.id === "string" && overlay[data.id]) applyTo(data, overlay[data.id]);
	for (const p in data) {
		const v = data[p];
		if (v && typeof v === "object") translateData(v, depth + 1);
	}
	return data;
};

/* ---------- testi dell'interfaccia ---------- */

const exact = new Map(Object.entries(EXACT));
const lowerExact = new Map(Object.entries(EXACT).map(([k, v]) => [k.toLowerCase(), v]));
const prefixes = Object.entries(PREFIX).sort((a, b) => b[0].length - a[0].length);

export const translateText = s => {
	const t0 = s.trim();
	const t = t0.replace(/\s+/g, " ");
	if (!t || t.length > 300) return null;
	let r = exact.get(t);
	if (r === undefined) r = lowerExact.get(t.toLowerCase());
	if (r === undefined) {
		for (const [p, v] of prefixes) {
			if (t.startsWith(p)) {
				r = v + t.slice(p.length);
				break;
			}
		}
	}
	if (r === undefined) {
		for (const [re, fn] of REGEX) {
			const m = t.match(re);
			if (m) {
				r = fn(...m);
				break;
			}
		}
	}
	if (r === undefined || r === t) return null;
	return s.replace(t0, r);
};

const doNode = n => {
	if (n.nodeType === 3) {
		const r = translateText(n.data);
		if (r !== null) n.data = r;
	} else if (n.nodeType === 1) {
		if (n.tagName === "SCRIPT" || n.tagName === "STYLE" || n.tagName === "TEXTAREA") return;
		const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
		let t;
		while ((t = w.nextNode())) {
			const r = translateText(t.data);
			if (r !== null) t.data = r;
		}
	}
};

export const startUI = () => {
	if (LANG === "en" || typeof document === "undefined") return;
	document.documentElement.lang = LANG;
	const obs = new MutationObserver(list => {
		for (const m of list) {
			if (m.type === "characterData") doNode(m.target);
			else for (const n of m.addedNodes) doNode(n);
		}
	});
	const go = () => {
		doNode(document.body);
		obs.observe(document.body, { childList: true, subtree: true, characterData: true });
	};
	if (document.body) go();
	else document.addEventListener("DOMContentLoaded", go);
};

startUI();
