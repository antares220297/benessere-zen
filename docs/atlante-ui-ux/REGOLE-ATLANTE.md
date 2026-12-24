# Regole dell'Atlante

Pagina unica di gusto e divieti. Si legge tutta prima di proporre, disegnare o costruire qualsiasi cosa.
Aggiornata il 24/12/2026. Le schede si trovano con `INDICE.md`; le regole già approvate di Benessere Zen e Don't Mind the Gap restano sopra queste.

## Come si usa
1. Leggi questa pagina.
2. In `INDICE.md` trova le 1–3 schede che risolvono il problema e apri solo quelle righe.
3. Progetta dentro quelle schede. In consegna dichiara quali hai usato (vedi in fondo).

## Sì
- Craft tattile: materiali, luce e proporzioni credibili, dettagli curati che si notano solo se mancano.
- Foto vere del prodotto o del luogo. Per Benessere Zen le foto prodotto partono sempre dal prodotto reale.
- Gerarchia editoriale chiara: un titolo concreto, un ordine di lettura evidente, spazi che raggruppano ciò che sta insieme.
- Movimento solo con `transform` e `opacity`, fluido a 60 fps, che mostra cosa è cambiato e non decora. Durate dei token: 100 / 150 / 250 / 400 ms.
- Al massimo 1 firma interattiva memorabile per sezione.
- Una sola idea forte per pagina, 1 solo elemento dominante per vista, 1 solo bottone primario pieno per vista.
- Meno elementi, meglio fatti: prima di consegnare, guarda la schermata con occhio critico e togli ancora qualcosa.
- Verifica reale su 430 px, 360 px e 320 px, e con `prefers-reduced-motion` attivo. Controlla il file vero a grandezza piena, mai solo miniature.
- Riusa componenti e token esistenti; un miglioramento vale per tutte le pagine sorelle.

## Mai (bloccanti)
Aspetto
- Font, libri, oggetti di scena, texture o effetti dall'aria finta o da immagine generata con IA.
- Glow, bagliori, shimmer, particelle, coriandoli, pallini pulsanti.
- Gradient decorativi, vetro fumé, riflessi, scintille.
- `IconSparkles` e icone decorative; usa icone letterali.
- Tilt, magnetic, flip 3D, parallax, marquee infiniti, caroselli automatici, sfondi WebGL.
- Cliché di settore: foglie verdi, gradienti viola, font fantasy, fondi neri piatti dove il prodotto sparisce.
- Bordi annidati (card dentro card dentro bordo) e bordo sinistro colorato come accento.
- Badge per stati normali: il badge serve solo per le eccezioni (Esaurito, Ultimi pezzi).
- Layout da template o da dashboard fredda dove serve calore di brand.

Testo
- Eyebrow sopra i titoli, blocchi TUTTO MAIUSCOLO, numerazioni `01` / `02` decorative.
- Muri di testo, sublabel che spiegano l'ovvio, la stessa informazione ripetuta nella stessa schermata.
- Copy costruito come «X, non Y», slogan o titoli «simpatici» nelle etichette dell'interfaccia.
- Bottoni generici («Invia», «Conferma»): il bottone dice l'azione reale.
- Concetti incollati con separatori (`parola · parola`, `a | b`).
- Monospace fuori da codice, comandi e ID.

Comportamento
- Layout shift: riserva lo spazio di immagini, caricamenti, hover e selezione.
- Cambio di `font-weight` quando un elemento viene selezionato.
- Modali annidate (una modale dentro un'altra).
- Più di un bottone primario pieno nella stessa vista.

Processo
- Soluzioni inventate a gusto che contraddicono una scheda approvata dell'Atlante.
- Proporre senza aver guardato l'Atlante, o scostarsi da una scheda senza dirlo.
- Dire «verificato» senza aver aperto l'anteprima reale alle larghezze previste.

## Calibrazione per contesto
- **Benessere Zen (e-commerce caldo, editoriale, esoterico):** tutte le regole anti-slop, ma con calore visivo, fotografia reale e gerarchia editoriale del brand, mai un look da gestionale. L'estetica scelta da Simona e le sue collocazioni sul catalogo live si rispettano.
- **Attività locali tattili (stile SiteKeep Studio):** craft fisico, materiali e movimento fluido; niente preloader a schermo intero né transizioni pesanti tra pagine su cataloghi grandi.
- **Portali e dashboard (Don't Mind the Gap):** checklist anti-slop applicata alla lettera: densità bassa, testo asciutto, zero decorazioni.
- **Immagini BZ (foto prodotto):** prodotto fedele al reale, un solo sfondo per categoria, linea muro/piano e base del prodotto allineate in griglia (scarto misurato e riportato), niente prop estranei né bagliori finti. Le soglie precise sono nella skill `foto-prodotto-bz`.

## Citazione obbligatoria in consegna
Ogni proposta, mockup o consegna di design apre con una riga così:
`Atlante: «Nome esatto scheda 1», «Nome esatto scheda 2»` (da 1 a 3 schede).
Se una scelta non viene dall'Atlante, scrivi: `Fuori Atlante perché: ...`.
Nessuno scostamento silenzioso: una consegna senza riferimenti, o che viola un «Mai», torna indietro prima di arrivare a Michael.

## Aggiornamento
@Atlante UI/UX aggiorna questo file ogni volta che Michael approva un nuovo principio o boccia uno stile: aggiunge la regola in «Sì» o in «Mai» in una riga, toglie quelle superate e aggiorna la data. Quando aggiunge una scheda a `libreria.md`, aggiunge anche la sua riga in `INDICE.md` con il numero di riga giusto.
