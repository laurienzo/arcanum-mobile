/**
 * Supporto touch per telefoni (aggiunto per la versione mobile).
 * Sui dispositivi senza hover le schede informative non si aprono al semplice tocco,
 * altrimenti iOS richiede un doppio tocco per ogni pulsante. Invece:
 *  - toccando un'azione non disponibile si apre la sua scheda (costi, requisiti, effetti);
 *  - tenendo premuto qualsiasi elemento si apre la sua scheda senza eseguirlo;
 *  - con la modalità "Info" attiva, ogni tocco mostra la scheda e non esegue l'azione;
 *  - un tocco fuori dalla scheda la chiude.
 */
import { reactive } from "vue";

export const TouchMode = reactive({ info: false, force: false });

const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(hover: none)") : null;
export const isTouch = () => !!(mq && mq.matches);

const SAFE = ".mob-tabs, .item-popup, .popup, .settings, .warn, .choice";
const UNAVAILABLE = ".disabled, .locked, [disabled]";
const LONG_MS = 450;

let closer = null;
let isOpen = () => false;
/** Registrato da itemPopup.vue per evitare un import circolare. */
export const registerPopup = (close, open) => {
	closer = close;
	isOpen = open;
};

/** Apre la scheda dell'elemento toccato simulando il passaggio del mouse. */
const showFor = target => {
	TouchMode.force = true;
	try {
		target.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
	} finally {
		TouchMode.force = false;
	}
};

if (typeof document !== "undefined") {
	let timer = null;
	let start = null;
	let suppressClick = false;
	let opened = false;

	const cancel = () => {
		if (timer) clearTimeout(timer);
		timer = null;
	};

	document.addEventListener(
		"touchstart",
		e => {
			if (!isTouch() || e.touches.length !== 1) return;
			const t = e.target;
			const inSafe = t.closest && t.closest(SAFE);
			if (!inSafe && !TouchMode.info && isOpen() && closer) {
				closer();
				// il tocco serve solo a chiudere la scheda, salvo su un'altra azione non disponibile
				if (!(t.closest && t.closest(UNAVAILABLE))) suppressClick = true;
			}
			if (inSafe) return;
			start = { x: e.touches[0].clientX, y: e.touches[0].clientY, t };
			opened = false;
			cancel();
			timer = setTimeout(() => {
				timer = null;
				opened = true;
				suppressClick = true;
				showFor(t);
				if (navigator.vibrate) navigator.vibrate(15);
			}, LONG_MS);
		},
		{ capture: true, passive: true }
	);
	document.addEventListener(
		"touchmove",
		e => {
			if (!start) return;
			const p = e.touches[0];
			if (Math.abs(p.clientX - start.x) > 10 || Math.abs(p.clientY - start.y) > 10) {
				cancel();
				start = null;
			}
		},
		{ capture: true, passive: true }
	);
	document.addEventListener(
		"touchend",
		e => {
			cancel();
			const s = start;
			start = null;
			if (!s || opened || TouchMode.info) return;
			// i pulsanti con l'attributo disabled non ricevono il click: apri qui la scheda
			const d = s.t.closest && s.t.closest("[disabled]");
			if (d && !d.closest(SAFE)) {
				showFor(s.t);
				suppressClick = true;
			}
		},
		{ capture: true, passive: true }
	);
	document.addEventListener("contextmenu", e => {
		if (isTouch() && !(e.target.closest && e.target.closest("input, textarea"))) e.preventDefault();
	});

	document.addEventListener(
		"click",
		e => {
			const inSafe = e.target.closest && e.target.closest(SAFE);
			if (suppressClick) {
				suppressClick = false;
				if (!inSafe) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
			}
			if (inSafe) return;
			if (TouchMode.info) {
				e.preventDefault();
				e.stopPropagation();
				return;
			}
			// azione non disponibile: mostra perché, invece di non fare nulla
			if (isTouch() && e.target.closest && e.target.closest(UNAVAILABLE)) {
				showFor(e.target);
				e.preventDefault();
				e.stopPropagation();
			}
		},
		true
	);
}
