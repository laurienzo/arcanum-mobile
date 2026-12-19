/**
 * Supporto touch per telefoni (aggiunto per la versione mobile).
 * Sui dispositivi senza hover le schede informative non si aprono al tocco,
 * altrimenti iOS richiede un doppio tocco per ogni pulsante.
 * Con la modalità "Info" attiva, un tocco mostra la scheda e non esegue l'azione.
 */
import { reactive } from "vue";

export const TouchMode = reactive({ info: false });

const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(hover: none)") : null;
export const isTouch = () => !!(mq && mq.matches);

const SAFE = ".mob-tabs, .item-popup, .popup, .settings, .warn, .choice";

if (typeof document !== "undefined") {
	document.addEventListener(
		"click",
		e => {
			if (!TouchMode.info) return;
			if (e.target.closest && e.target.closest(SAFE)) return;
			e.preventDefault();
			e.stopPropagation();
		},
		true
	);
}
