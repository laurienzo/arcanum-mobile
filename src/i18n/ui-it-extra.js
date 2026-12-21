/* Traduzioni aggiuntive per le schede (requisiti, attacchi, titoli, righe degli effetti). */

export const TITLES = {
	"Abyssal Spelunker": "Speleologo dell'abisso", "Cabal Breaker": "Distruttore della cabala", Certified: "Certificato",
	Chakravarti: "Chakravarti", Cheater: "Imbroglione", "Dhrunic Wayfarer": "Viandante di Dhrune", Dragon: "Drago",
	Endslayer: "Uccisore della fine", Faceless: "Senza volto", "Fae-tested": "Messo alla prova dalle fate",
	"Fazbit's Legacy": "Eredità di Fazbit", "Fetid Pathfinder": "Esploratore fetido", Foredoomed: "Predestinato",
	"Forest Scourge": "Flagello della foresta", "Goblin Slayer": "Ammazzagoblin", "Guild Breaker": "Distruttore della gilda",
	"Hallowed Defender": "Difensore consacrato", "Harvest reveller": "Festaiolo del raccolto", Historian: "Storico",
	"Holy Defiler": "Profanatore sacro", Lich: "Lich", Lightless: "Senza luce", "Lock Slayer": "Ammazzaserrature",
	"Mark of Ages": "Marchio delle ere", "Master of Winter": "Signore dell'inverno", "Master of the Cellar": "Signore della cantina",
	Mountaineer: "Alpinista", "Nixifer's Disciple": "Discepolo di Nixifer", Nomad: "Nomade",
	"Planar Cartographer": "Cartografo dei piani", Sealord: "Signore dei mari", "Shepherd of the Dead": "Pastore dei morti",
	"Spider Slayer": "Ammazzaragni", "Sunny Champion": "Campione solare", "Tamer of Wilds": "Domatore delle terre selvagge",
	Troubleshooter: "Risolviproblemi", "Twice Born": "Nato due volte", Uncrowned: "Senza corona", Waif: "Trovatello",
	"Wild Compiler": "Compilatore selvaggio", "Winter's Heart": "Cuore d'inverno",
};

const LORES = {
	aeromancy: "Aeromanzia", aquamancy: "Acquamanzia", divination: "Divinazione", geomancy: "Geomanzia",
	lumenology: "Lumenologia", "nature studies": "Studi della natura", pyromancy: "Piromanzia",
	"spirit communion": "Comunione con gli spiriti", umbramancy: "Umbramanzia", necromancy: "Negromanzia", Crafting: "Artigianato",
};
const MASTERS = {
	air: "dell'aria", divination: "della divinazione", earth: "della terra", fire: "del fuoco", light: "della luce",
	nature: "della natura", shadow: "dell'ombra", spirit: "degli spiriti", water: "dell'acqua", elements: "degli elementi",
	knowledge: "della conoscenza", necromancy: "della negromanzia", spirits: "degli spiriti",
};
const SOURCES = {
	firesource: "una fonte di fuoco", lightsource: "una fonte di luce", plantsource: "una fonte vegetale",
	shadowsource: "una fonte d'ombra", spiritsource: "una fonte di spirito", starsource: "una fonte stellare",
	wardsource: "una fonte di protezioni", watersource: "una fonte d'acqua", workspace: "uno spazio di lavoro",
	airsource: "una fonte d'aria", earthsource: "una fonte di terra", summonsource: "una fonte d'evocazione",
	"bottomless pit": "un pozzo senza fondo",
};
const MORAL = {
	respectable: "rispettabile", scrupulous: "scrupoloso", sinister: "sinistro", vile: "vile", virtuous: "virtuoso",
	wicked: "malvagio", irredeemable: "irredimibile", immoral: "immorale", decent: "onesto",
};
const STATES = {
	Silence: "Silenzio", Paralysis: "Paralisi", Charmed: "Ammaliato", Defensive: "Difensiva", Inferno_block: "Blocco infernale",
	engagement: "Ingaggio", "dark bolt": "Dardo oscuro", venom: "veleno", hex: "maleficio", jinx: "malocchio",
	confuse: "confusione", "hot drink": "bevanda calda", tracking: "inseguimento", "commanding presence": "presenza autorevole",
	"life drain": "risucchio vitale", "death bolt": "dardo di morte", "blasting curse": "maledizione esplosiva",
	"body preparation": "preparazione del corpo", "holding breath": "trattenere il respiro", drowning: "annegamento",
	Flammability: "Infiammabilità", "stolen time": "tempo rubato", branding: "marchio",
	"having their valuables stolen": "furto dei loro oggetti di valore",
};
const st = list => list.split(/, | or /).map(w => STATES[w] || w).join(", ");
const m = w => MORAL[w.toLowerCase()] || w;

export const EXACT_EXTRA = {
	"'I thought the moors too wild for decent folk,' said Eledin in surprise. 'Oh?' replied Gildella, 'I hadn't noticed.'":
		"«Credevo che le brughiere fossero troppo selvagge per la gente perbene», disse Eledin sorpreso. «Ah sì?» rispose Gildella. «Non me n'ero accorta.»",
	"Achieve the fallen thief's mission.": "Porta a termine la missione del ladro caduto.",
	"Finish the fallen warrior's quest.": "Completa l'impresa del guerriero caduto.",
	"Sate the fallen mage's hunger.": "Sazia la fame del mago caduto.",
	"Arrow of light": "Freccia di luce", "Arrow of mana": "Freccia di mana", "Arrow of nature": "Freccia della natura",
	"At least ten ghost compilers": "Almeno dieci compilatori fantasma", "At least ten unseen scribes": "Almeno dieci scribi invisibili",
	"Aura of benevolence": "Aura di benevolenza", "Burden of the giver": "Fardello di chi dona",
	"Be able to clear the distance": "Devi riuscire a coprire la distanza", "Be able to clear the distance.": "Devi riuscire a coprire la distanza.",
	"Be capable of enchanting": "Devi saper incantare",
	"Be either immoral AND decent or neither": "Devi essere sia immorale sia onesto, oppure nessuno dei due",
	"Be either vile AND virtuous or neither": "Devi essere sia vile sia virtuoso, oppure nessuno dei due",
	"Be either wicked AND respectable or neither": "Devi essere sia malvagio sia rispettabile, oppure nessuno dei due",
	"Be sinister or walk the path of corruption": "Devi essere sinistro o percorrere la via della corruzione",
	"Bleeding time": "Tempo di sanguinamento",
	"Cannot be sinister, or have redeemed yourself": "Non devi essere sinistro né esserti redento",
	"Cannot have positive evil": "Non devi avere malvagità positiva",
	"Cover of Longing": "Manto della nostalgia", "Sting of Sorrow": "Pungiglione del dolore", "Tide of Regret": "Marea del rimpianto",
	"Do not already possess Efreet's Chain.": "Non devi possedere già la Catena dell'efreet.",
	"Every least atom of your self must be suffused before you can surrender utterly to what is not.":
		"Ogni minimo atomo del tuo essere deve esserne pervaso prima che tu possa arrenderti del tutto a ciò che non è.",
	"Evil eye of entaglement": "Malocchio dell'intrappolamento", "Evil eye of paralysis": "Malocchio della paralisi",
	"Evil eye of silence": "Malocchio del silenzio", "Evil eye of torment": "Malocchio del tormento",
	"Flash of light": "Lampo di luce", "Flurry of Swipes": "Raffica di zampate", "Glimpse of the apocalypse": "Visione dell'apocalisse",
	"Glory of eschaton": "Gloria dell'eschaton", "Harassed by Spirits": "Tormentato dagli spiriti",
	"Have a summonsource.": "Devi avere una fonte d'evocazione.",
	"Have at least one lost soul to guide.": "Devi avere almeno un'anima perduta da guidare.",
	"Have ghostly assistants": "Devi avere assistenti spettrali", "Healing chant": "Canto curativo",
	"Lake of Lava": "Lago di lava", "Let's keep this party polite.": "Manteniamo una certa educazione.",
	"Longsword of highest quality": "Spada lunga di qualità eccelsa",
	"Must be a master of necromancy.": "Devi essere un maestro della negromanzia.",
	"Must be a master of spirits.": "Devi essere un maestro degli spiriti.",
	"Must be virtuous or have taken a vow of neutrality": "Devi essere virtuoso o aver fatto voto di neutralità",
	"Must have at least 1 inventory space free.": "Devi avere almeno 1 posto libero nell'inventario.",
	"Must have void contamination": "Devi avere contaminazione del vuoto", "Must live outdoors": "Devi vivere all'aperto",
	"Must not be devoted to the Shadow": "Non devi essere devoto all'Ombra", "Must not be tainted by the Light": "Non devi essere toccato dalla Luce",
	"Must not currently possess the absent crown.": "Non devi possedere ora la corona assente.",
	"Must not have done the Benevolent morality task": "Non devi aver svolto l'attività morale Benevolo",
	"Must not have done the Malevolent morality task": "Non devi aver svolto l'attività morale Malevolo",
	"Must not have done the Naturally Balanced morality task": "Non devi aver svolto l'attività morale Equilibrio naturale",
	"Must not have done the Spiritually Balanced morality task": "Non devi aver svolto l'attività morale Equilibrio spirituale",
	"Must have reached a commoner's limit by clearing edges of treffil's woods before making a spellbook":
		"Devi aver raggiunto il limite di una persona comune ripulendo i Margini del bosco di Treffil prima di creare un libro degli incantesimi",
	"Needs at least 100 total completions of all bulk sales tasks per level.":
		"Servono almeno 100 completamenti in totale delle vendite a ciclo (Commercia) per livello.",
	"Needs at least 20 completions of each bulk sales task.": "Servono almeno 20 completamenti di ogni vendita a ciclo (Commercia).",
	"No Spells Allowed": "Incantesimi non permessi", "Not currently available": "Non disponibile per ora",
	"On expiration": "Alla scadenza", "Perform the Wander task 100 times": "Svolgi l'attività Vagabonda 100 volte",
	"Priority target": "Bersaglio prioritario", "Progress Cost": "Costo durante l'avanzamento", "Rain of arrows": "Pioggia di frecce",
	"Reach tier 6.": "Raggiungi il livello 6.", "Restores much quicker if you are out of combat": "Si ricarica molto più in fretta fuori dal combattimento",
	"Search the Lost Menagerie.": "Esplora il Serraglio perduto.", "Search the skittering caverns.": "Esplora le caverne brulicanti.",
	"Second hand pierce": "Affondo della seconda mano", "Shields up": "Scudi alzati", "Slot: Rest": "Spazio: Riposo",
	"Tarred and feathered": "Catrame e piume", "The Claw": "L'Artiglio", "Time whiplash": "Contraccolpo temporale",
	"When applied": "Quando viene applicato", "When killed": "Quando viene ucciso", "When struck directly": "Quando vieni colpito direttamente",
	"When summoned in combat": "Quando viene evocato in combattimento", "After dodging an attack": "Dopo aver schivato un attacco",
	"You can do this once per master of knowledge class you have, to a maximum of thrice":
		"Puoi farlo una volta per ogni classe di maestro della conoscenza che hai, fino a un massimo di tre",
	"You cannot have used the study action at any point": "Non devi aver mai usato l'azione Studia",
	"You must have three Anatomy for every time you have already stretched your limits.":
		"Ti servono tre livelli di Anatomia per ogni volta che hai già superato i tuoi limiti.",
	"You must not be touched by the light of stars.": "Non devi essere toccato dalla luce delle stelle.",
	"Must have fewer than 2 master of elements classes": "Devi avere meno di 2 classi di maestro degli elementi",
};

export const REGEX_EXTRA = [
	[/^Title( Earned)?: (.+)$/, (x, e, t) => (e ? "Titolo ottenuto: " : "Titolo: ") + (TITLES[t] || t)],
	[/^Tier(\d), (.+)$/, (x, n, r) => "Livello " + n + ", " + r],
	[/^Titolo: (.+)$/, (x, t) => (TITLES[t] ? "Titolo: " + TITLES[t] : x)],
	[/^Be (respectable|scrupulous|sinister|vile|virtuous|wicked)$/i, (x, w) => "Devi essere " + m(w)],
	[/^Must be (\w+)$/, (x, w) => (MORAL[w.toLowerCase()] ? "Devi essere " + m(w) : x)],
	[/^Cannot be (\w+)$/i, (x, w) => "Non devi essere " + m(w)],
	[/^(?:Must )?[Bb]e tier (\d+) or higher$/, (x, n) => "Devi essere di livello " + n + " o superiore"],
	[/^Have at least (\d+) (virtue|evil)$/, (x, n, w) => "Devi avere almeno " + n + (w === "evil" ? " di malvagità" : " di virtù")],
	[/^Have no more than (\d+) (virtue|evil)$/, (x, n, w) => "Non devi avere più di " + n + (w === "evil" ? " di malvagità" : " di virtù")],
	[/^Must have at least (\d+) virtue$/, (x, n) => "Devi avere almeno " + n + " di virtù"],
	[/^Total virtue and evil must be at least (\d+)$/, (x, n) => "Virtù e malvagità insieme devono arrivare almeno a " + n],
	[/^(?:Have at least|At least) (\d+) levels in (.+)$/, (x, n, l) => "Almeno " + n + " livelli di " + (LORES[l] || l)],
	[/^Must have (at least|less than) (\d+) void contamination$/, (x, a, n) => "Devi avere " + (a === "at least" ? "almeno " : "meno di ") + n + " di contaminazione del vuoto"],
	[/^Must have taken the Mastery upgrade for (.+)$/, (x, l) => "Devi aver preso il potenziamento Maestria di " + (LORES[l] || l)],
	[/^Must not already have a master of (\w+) class$/, (x, w) => "Non devi avere già una classe di maestro " + (MASTERS[w] || w)],
	[/^Own an? (.+)$/, (x, s) => (SOURCES[s] ? "Devi possedere " + SOURCES[s] : x)],
	[/^Fewer than (\d+) needles$/, (x, n) => "Meno di " + n + " aghi"],
	[/^Your maximum (gold|light) is (\d+) or more$/, (x, w, n) => (w === "gold" ? "Il tuo oro massimo" : "La tua luce massima") + " è " + n + " o più"],
	[/^Deals damage equal to (\S+) of base weapon damage( to a non-primary enemy)?\.$/,
		(x, p, s) => "Infligge danni pari al " + p + " del danno base dell'arma" + (s ? " a un nemico non principale" : "") + "."],
	[/^Restituisce (\S+) of damage as healing$/, (x, p) => "Restituisce il " + p + " dei danni come cura"],
	[/^Up to (\S+) minions per cast$/, (x, n) => "Fino a " + n + " servitori per lancio"],
	[/^Cures up to (\S+) instances? of (.+)$/, (x, n, w) => "Cura fino a " + (n === "undefined" ? "1" : n) + " effetti di: " + st(w)],
	[/^Bersagli: (\w+), (prioritizing|only targeting) those (not )?affected by (at least one of )?(.+)$/,
		(x, who, how, not, one, what) =>
			"Bersagli: " + (WHO[who] || who) + (how === "prioritizing" ? ", con priorità a chi " : ", solo chi ") +
			(not ? "non è sotto " : "è sotto ") + (one ? "almeno uno tra " : "") + st(what)],
	[/^Bersagli: (Minion) with (lowest|highest) (.+?)( percentage)?$/,
		(x, w, lh, s, p) => "Bersagli: servitore con " + (p ? "la percentuale di " : "") + s + (lh === "lowest" ? " più bassa" : " più alta")],
	[/^Bersagli: (\w+)( \(.+\))?$/, (x, w, n) => (WHO[w] ? "Bersagli: " + WHO[w] + (n || "") : x)],
];

const WHO = { Enemy: "nemico", Enemies: "nemici", Ally: "alleato", Allies: "alleati", All: "tutti", Minion: "servitore", Minions: "servitori", Self: "te stesso" };

/* Parole che il gioco compone nelle righe degli effetti (es. "Riposo effect Vita"). */
const TOKENS = [
	[/\bMax Active Minions Levels\b/g, "Livelli massimi dei servitori attivi"],
	[/\bCrafted Spells\b/g, "Incantesimi creati"],
	[/\bFirst Invader\b/g, "Primo invasore"],
	[/ per (\S+) amount \(rounded down\) up to (\S+) \(resulting in (\S+)\)/g, " ogni $1 (per difetto) fino a $2 (ora $3)"],
	[/ per (\S+) amount up to (\S+) \(resulting in (\S+)\)/g, " ogni $1 fino a $2 (ora $3)"],
	[/ up to (\S+) \(resulting in (\S+)\)/g, " fino a $1 (ora $2)"],
	[/ at (\S+) slowly increasing to (\S+) total at (\S+)/g, " a $1, salendo piano fino a $2 in totale a $3"],
	[/^Tier(\d+) /, "Livello $1 · "],
	[/\bEnemies\b/g, "Nemici"], [/\bEnemy\b/g, "Nemico"], [/\bMinions\b/g, "Servitori"], [/\bminions\b/g, "servitori"],
	[/\bMinion\b/g, "Servitore"], [/\bAlly\b/g, "Alleato"], [/^All\b/, "Tutti"], [/ all Damage/g, " tutti Danni"],
	[/\beffect\b/g, "effetto"], [/\bresult\b/g, "risultato"], [/\bcost\b/g, "costo"], [/\brun\b/g, "consumo"],
	[/\battack\b/g, "attacco"], [/\bdamage\b/g, "danno"], [/\bdot\b/g, "effetto nel tempo"], [/\bduration\b/g, "durata"],
	[/\bresist\b/g, "resistenza"], [/\bimmunities\b/g, "immunità"], [/\bregen\b/g, "rigenerazione"],
	[/\brecharge\b/g, "ricarica"], [/\blength\b/g, "durata"], [/\bConditions\b/g, "Condizioni"], [/\bhealth\b/g, "salute"],
	[/\bDamage\/s\b/g, "Danni/s"], [/\bbonuses\b/g, "bonus"], [/\bphysical\b/g, "fisico"], [/\bblunt\b/g, "contundente"],
	[/\bslash\b/g, "taglio"], [/\bpierce\b/g, "perforante"], [/\bpuppet\b/g, "marionetta"], [/\bmachina\b/g, "macchina"],
	[/\bautomata\b/g, "automa"], [/\bspiritart\b/gi, "arte dello spirito"], [/\bSwordart\b/g, "Arte della spada"],
	[/\bSoulart\b/g, "Arte dell'anima"], [/\bMonster\b/g, "Mostro"], [/\bspelllist level\b/g, "livello lista incantesimi"],
	[/\bspellcraft level\b/g, "livello arte degli incantesimi"], [/\binventory\b/g, "inventario"], [/\bstress\b/g, "stress"],
	[/\btimer\b/g, "timer"], [/\bicelore\b/g, "Criomanzia"], [/\bFrost\b/g, "Gelo"], [/\belement\b/g, "elementi"],
	[/\bprismatic\b/g, "prismatico"], [/\bmorale\b/g, "morale"],
];

/** Ultima risorsa: traduce le parole note dentro le righe composte dal gioco. */
export const tokenize = t => {
	let r = t;
	for (const [re, v] of TOKENS) r = r.replace(re, v);
	return r === t ? undefined : r;
};
