# Arcanum mobile

Fork di [Arcanum / Theory of Magic](https://gitlab.com/arcanumtesting/arcanum) con un layout pensato per il telefono.
Licenza MIT, Copyright (c) 2020 Justin Lacy (vedi `LICENSE`).

**Gioca:** https://laurienzo.github.io/arcanum-mobile/

## Modifiche rispetto all'originale
- Sotto gli 820 px: un pannello alla volta con barra in basso (Risorse, Gioco, Stato, Registro).
- Barra in alto e menu scorrono in orizzontale, pulsanti più grandi da toccare.
- Pulsante "Info": un tocco mostra la scheda dell'elemento invece di eseguire l'azione
  (le schede al passaggio del mouse sono disattivate sui touch screen).
- Su computer il gioco è invariato.
- Interfaccia in italiano (in automatico se il telefono è in italiano). Si cambia lingua con il pulsante IT/EN in alto o da ⚙ → Lingua. Le traduzioni dei testi del gioco sono in `data/i18n/it.json`, quelle dell'interfaccia in `src/i18n/ui-it.js`.

File toccati: `css/mobile.css`, `src/ui/touch.js`, `src/ui/main.vue`, `src/ui/popups/itemPopup.vue`, `index.html`.

## Compilare
    npm install
    npx vite build --base ./

Il push su `main` ricompila il gioco nel ramo `gh-pages`, servito da GitHub Pages (`.github/workflows/pages.yml`).
