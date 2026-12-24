# Libreria interna UI/UX

Si consulta prima di decidere un movimento, un feedback, un bersaglio o una gerarchia.
Le regole già approvate di Benessere Zen e di Don't Mind the Gap restano sopra queste voci.

Regole che vincono sempre, dai token e dal bagaglio già approvato:
- solo transform e opacity;
- prefers-reduced-motion: le durate dei token vanno a 0 o 150 ms;
- durate: `--bz-dur-press` 100 ms, `--bz-dur-hover` 150 ms, `--bz-dur-ui` 250 ms, `--bz-dur-large` 400 ms;
- curve: `--bz-ease-standard` cubic-bezier(.2,0,0,1), `--bz-ease-enter` cubic-bezier(.2,.7,.1,1), `--bz-ease-exit` cubic-bezier(.3,0,.8,.15);
- niente bagliori, glow, shimmer, particelle, coriandoli;
- niente tilt o magnetic sulle card;
- l'altezza dell'accordion non si anima;
- una sola idea forte per pagina: il movimento mostra cosa è cambiato, non decora.

Stato di una voce:
- **tenere**: compatibile, si può usare quando il problema lo chiede;
- **solo se serve**: la tecnica esiste, ma su Benessere Zen non si aggiunge se il problema non la chiede;
- **non portare**: esclusa dalle regole già approvate. Resta in libreria come riferimento, non come soluzione da applicare.

## Fonti

| Data | Fonte | Cosa contiene |
|---|---|---|
| 16/12/2026 | charles.unemployed, «10 Niche Animation Hacks», https://www.instagram.com/reel/Df2jIVJxcTM/ | movimento |
| 16/12/2026 | theecommguy, «10 High Craft Transitions AI Won't Do Unless You Ask», https://www.instagram.com/reel/Dg_YniKNg2k/ | transizioni |
| 17/12/2026 mattina | li.on.ai, «10 design tips for better UI/UX», https://www.instagram.com/reel/Dgsuu7HOfMY/ | feedback, continuità, leggi UX. Il punto 10 non è mostrato |
| 17/12/2026 pomeriggio | bendoescareer, «19 Principles of UX & Animation», https://www.instagram.com/reel/Df7ehKURrLy/ | 19 principi, tutti mostrati |
| 17/12/2026 sera | ali.builds.things, «Smoked Optical Glass», https://www.instagram.com/reel/DghuhtEvqoZ/ | 9 micro-interazioni, con il codice a schermo |
| 17/12/2026 16:11 | arshan.adili, «Here's how to elevate your tab bar», https://www.instagram.com/reel/Dgtu1cRyLXi/ | 10 navigazioni, senza codice a schermo |
| 17/12/2026 16:14 | theecommguy, «10 more high-craft transitions», https://www.instagram.com/reel/DhB18uut7Kn/ | altre 10 transizioni, senza codice a schermo |

Note di partenza: `/workspace/designer-spunti/reel-animazioni-2026-12-16.md`, `/workspace/designer-spunti/reel-design-2026-12-17.md`.

## Indice per categoria

1. Feedback e conferma
2. Origine e continuità
3. Ingressi e sequenza
4. Fisica del movimento
5. Tempo e frequenza
6. Bersagli e numero di scelte
7. Gerarchia e attenzione
8. Profondità
9. Brand Identity, Logo & Sistemi Visivi

---

## 1. Feedback e conferma

### Esagerazione
Fonte: 17/12 pomeriggio, punto 1.
Cosa mostra: codice sbagliato. Prima i pallini si svuotano e basta. Dopo il lucchetto, i pallini e la scritta «Wrong Passcode» diventano rossi, e trema tutto il blocco.
Come ricrearla: sull'errore, oltre al colore, sposta il gruppo in orizzontale con transform, poche oscillazioni che si smorzano, e scrivi il motivo. Il colore non resta l'unico segnale. Con reduced-motion niente scossa.
Benessere Zen: **tenere**. È la scossa sull'errore di un campo, già tenuta il 16/12.

### Conferma con impulso
Fonte: 17/12 mattina, punto 1, «Pulse to confirm».
Cosa mostra: il successo passa da uno scambio istantaneo a una spunta che si disegna, con un impulso breve.
Come ricrearla: disegna la spunta una volta, con stroke, e fermati. Niente impulso ripetuto.
Benessere Zen: **tenere** la spunta che si disegna una volta. L'impulso ripetuto e il bagliore no.

### Azione secondaria
Fonte: 17/12 pomeriggio, punto 16.
Cosa mostra: un cuore che si riempie. Dopo, il cuore scoppia in un piccolo extra mentre il conteggio passa da 2.481 a 2.482.
Come ricrearla: l'azione principale cambia stato. Un dettaglio vicino fa un movimento breve che la conferma, poi si ferma.
Benessere Zen: **solo se serve**. Il cambio di stato basta. Lo scoppio è un vezzo, e non si aggiunge se il problema non lo chiede.

### Tenere premuto per confermare
Fonte: 16/12.
Cosa mostra: un'azione distruttiva si conferma tenendo premuto. Se si lascia prima, il riempimento torna indietro.
Come ricrearla: il riempimento cresce con transform (scaleX), non animando la larghezza. Al rilascio anticipato torna a zero.
Benessere Zen: **tenere**, solo per azioni distruttive.

### Regola del picco e della fine
Fonte: 17/12 pomeriggio, punto 19.
Cosa mostra: un flusso che «just ends» con il bottone Ready, contro uno che chiude su una spunta e i coriandoli. «People remember the best part and the ending. End on a win.»
Come ricrearla: chiudi un flusso riuscito con uno stato chiaro di successo, fermo, leggibile. Non lasciare la persona sul bottone di prima.
Benessere Zen: **tenere** la chiusura chiara. I coriandoli no: sono particelle.

---

## 2. Origine e continuità

### Consapevolezza dell'origine
Fonte: 17/12 pomeriggio, punto 2. Anche 16/12, menu che cresce dal bottone.
Cosa mostra: un menu. Prima «scales from its centre». Dopo «grows from the button» che è stato toccato.
Come ricrearla: `transform-origin` sul punto del controllo toccato, non al centro del pannello. Scala da circa 0.97 a 1, con opacità da 0 a 1. Durata `--bz-dur-ui` 250 ms, curva `--bz-ease-enter`.
Benessere Zen: **tenere**. Già regola.

### Allargare lo stesso elemento
Fonte: 17/12 mattina, punto 2.
Cosa mostra: uno scambio scollegato, contro lo stesso oggetto che si allarga.
Come ricrearla: l'elemento toccato resta, e cresce fino a diventare il pannello. Non far comparire un pannello nuovo altrove.
Benessere Zen: **tenere**.

### Cambio di icona
Fonte: 17/12 mattina, punto 3.
Cosa mostra: scambio secco, contro incrocio con scala e sfocatura.
Come ricrearla: le due icone si incrociano in opacità, con una piccola scala.
Benessere Zen: **tenere** l'incrocio con la scala. La sfocatura no.

### Transizione card → pagina (Shared-Element / View Transitions) e menu ancorato al bottone
Fonte: @theglidestudio (The Glide Studio), https://www.instagram.com/reel/DfwhC1riuuO/, 15/11/2026 (inviato da Michael il 21/12/2026, video di 29,6 s analizzato tutto con watchVideo).
Cosa mostra: confronto tra hard cut («Tap. Cut. Lost.») e transizione continua: la card della griglia si trasforma nella pagina dettaglio, il tasto indietro la riporta nello slot esatto della griglia, e il menu si espande partendo dall'icona hamburger.
Perché funziona: continuità spaziale, niente appare dal nulla. L'occhio segue lo stesso oggetto dalla griglia al dettaglio e ritorno, quindi non c'è disorientamento.
Quando usarla: navigazione griglia → dettaglio (prodotti, schede, articoli) e menu/pannelli aperti da un bottone.
Quando evitarla / avvertenza critica: nel reel è rallentata a ~700–900 ms per farla capire; in produzione così crea frizione (sito che sembra lento, tap bloccati). Usarla **solo a 220–260 ms**, animando **solo la foto/contenitore** con la Cross-Document View Transitions API nativa CSS (zero JS, zero layout thrashing, niente morph del testo né width/height), con @media (prefers-reduced-motion: reduce) che la spegne; i browser non supportati fanno da soli una navigazione istantanea normale.
Come ricrearla: @view-transition { navigation: auto; } + view-transition-name uguale su foto card e hero PDP (product-img-{{ product.id }}), 240ms cubic-bezier(0.22, 1, 0.36, 1); menu con transform-origin: top right, scale(0.92) → 1 + opacity in 180ms. Codice: codice/transizione-card-to-page-view-transitions.md
Benessere Zen: **ottima** (Shopify MPA: solo foto prodotto card → PDP + menu con transform-origin, zero librerie JS).
Don't Mind the Gap: **ottima** (menu e transizioni tra schede).

---

## 3. Ingressi e sequenza

### Scaglionamento
Fonte: 17/12 pomeriggio, punto 3.
Cosa mostra: una pila di notifiche. «Bring things in one after another, not all at once.»
Come ricrearla: ogni voce entra con lo stesso movimento, con un ritardo piccolo e crescente. Il totale resta entro `--bz-dur-large` 400 ms. Solo opacity e transform.
Benessere Zen: **solo se serve**, e solo alla prima comparsa di una lista corta. Non sulle azioni che si ripetono.

### Rivelazione con maschera
Fonte: 17/12 mattina, punto 5.
Cosa mostra: una dissolvenza semplice, contro una rivelazione a maschera.
Come ricrearla: una maschera scopre il contenuto in una direzione.
Benessere Zen: **non portare** sulle foto prodotto, se è solo decorativa.

### Passi di un flusso
Fonte: 16/12.
Cosa mostra: il contenuto entra dalla direzione in cui si va.
Come ricrearla: translateX nella direzione del passo, non una dissolvenza. Entro 400 ms.
Benessere Zen: **tenere**.

### Ingresso di un pannello
Fonte: 16/12.
Cosa mostra: il pannello parte da scale 0.97 con opacità 0, mai da scale 0.
Come ricrearla: durata `--bz-dur-ui` 250 ms, curva `--bz-ease-enter`.
Benessere Zen: **tenere**.

---

## 4. Fisica del movimento

### Schiaccia e allunga
Fonte: 17/12 pomeriggio, punto 4.
Cosa mostra: la pillola di un selettore Day / Week / Month / Year. Prima «rigid slide». Dopo «stretches, then lands»: si allunga nella direzione del movimento e poi si posa.
Come ricrearla: durante lo spostamento, scaleX leggermente sopra 1 e scaleY leggermente sotto, poi ritorno a 1. Solo transform.
Benessere Zen: **non portare**. Il 16/12 lo squash del toggle è già stato escluso.

### Resistenza oltre il bordo
Fonte: 17/12 pomeriggio, punto 5. Anche 16/12 e 17/12 mattina.
Cosa mostra: la libreria foto tirata oltre la fine. Il contenuto segue con resistenza, poi torna.
Come ricrearla: oltre il limite, translate pari a una frazione della distanza tirata, e la frazione cala mentre si tira. Al rilascio, ritorno senza rimbalzo vistoso.
Benessere Zen: **tenere**.

### Anticipazione
Fonte: 17/12 pomeriggio, punto 7.
Cosa mostra: una card. Prima «flies off instantly». Dopo «pulls back first»: si ritrae un poco, poi parte.
Come ricrearla: un piccolo movimento contrario, breve, prima del movimento principale.
Benessere Zen: **solo se serve**. È un preavviso, utile solo se spiega cosa sta per succedere. Non si aggiunge di default.

### Partenza lenta e arrivo lento
Fonte: 17/12 pomeriggio, punto 9.
Cosa mostra: un interruttore. Prima «same speed», lineare. Dopo «slows at both ends».
Come ricrearla: non usare linear. Usa le curve dei token: `--bz-ease-standard` per un cambio di stato, `--bz-ease-enter` in ingresso, `--bz-ease-exit` in uscita.
Benessere Zen: **tenere**.

### Prosecuzione
Fonte: 17/12 pomeriggio, punto 11.
Cosa mostra: una pillola di riproduzione. Prima «stops dead». Dopo «follow through»: quando la pillola si ferma, le barre dell'equalizzatore continuano un attimo.
Come ricrearla: il pezzo principale si ferma. Un dettaglio collegato finisce un poco dopo, e poi sta fermo.
Benessere Zen: **solo se serve**, e solo se il dettaglio dice uno stato, per esempio che qualcosa sta suonando. Non come decorazione.

### Archi
Fonte: 17/12 pomeriggio, punto 12.
Cosa mostra: icone che escono da un bottone. Prima «slides straight out». Dopo «swings out», su percorsi curvi.
Come ricrearla: combina translateX e translateY con curve diverse, così il percorso è un arco.
Benessere Zen: **non portare** se è solo un effetto di apertura. Il menu che cresce dal bottone basta.

### Movimento interrompibile
Fonte: 17/12 pomeriggio, punto 15.
Cosa mostra: un foglio di condivisione. «Let people change their mind mid-animation. A tap reverses it.»
Come ricrearla: usa una transizione che riparte dal valore attuale, non un'animazione a fotogrammi che deve finire. Non bloccare il tocco mentre il movimento è in corso.
Benessere Zen: **tenere**.

### Rilascio di un trascinamento
Fonte: 16/12.
Cosa mostra: una molla che conserva la velocità del gesto, senza rimbalzo.
Come ricrearla: al rilascio, continua dalla velocità del dito e fermati. Con reduced-motion, cambio breve o immediato.
Benessere Zen: **tenere**.

---

## 5. Tempo e frequenza

### Tempi sotto i 300 ms
Fonte: 17/12 pomeriggio, punto 14.
Cosa mostra: un menu account. Prima 206 ms, poi nello stesso esempio 806 ms. Dopo 160 ms. «Too slow feels laggy, too fast feels jumpy. Keep it under 300ms.»
Come ricrearla: menu e cambi piccoli stanno tra `--bz-dur-hover` 150 ms e `--bz-dur-ui` 250 ms. Non allungarli.
Benessere Zen: **tenere**. I pannelli grandi possono arrivare a `--bz-dur-large` 400 ms, che è il limite della soglia di Doherty, non il tempo di un menu.

### Soglia di Doherty
Fonte: 17/12 pomeriggio, punto 6. Anche 17/12 mattina.
Cosa mostra: una ricerca. Prima «results lag behind». Dopo «results as you type». «Answer in under 400ms.»
Come ricrearla: mostra subito una risposta visibile, anche parziale, entro 400 ms.
Benessere Zen: **tenere**.

### Frequenza d'uso
Fonte: 17/12 pomeriggio, punto 18. Anche 17/12 mattina, dove compare come punto 7 e poi viene riscritto come legge di Fitts.
Cosa mostra: una lista di notifiche. Prima «plays every archive». Dopo «none on keypress». «If people do it 50 times a day, skip the animation.»
Come ricrearla: se l'azione si ripete spesso, togli l'animazione di ingresso.
Benessere Zen: **tenere**.

### Cambio tema
Fonte: 16/12.
Cosa mostra: durante il cambio tema si spengono le transizioni, così non partono tutte insieme.
Benessere Zen: **tenere**.

### Tooltip
Fonte: 16/12.
Cosa mostra: ritardo solo sul primo tooltip. I successivi, se si passa subito all'icona accanto, compaiono subito.
Benessere Zen: **tenere** col puntatore. Non è un gesto da telefono.

---

## 6. Bersagli e numero di scelte

### Legge di Fitts
Fonte: 17/12 pomeriggio, punto 8. Anche 17/12 mattina.
Cosa mostra: un play piccolo e lontano, contro un play grande e vicino. Il tempo a schermo passa da 0.87 s a 0.70 s. «Bigger and closer is faster to hit.»
Come ricrearla: allarga l'area da toccare, anche se il segno visibile è più piccolo, e metti il controllo vicino a ciò a cui si riferisce. Area minima 44×44 px.
Benessere Zen: **tenere**. Vale per il + delle card: il cerchio può ridursi, l'area resta 44×44 px.

### Legge di Hick
Fonte: 17/12 pomeriggio, punto 10. Anche 17/12 mattina.
Cosa mostra: un foglio di condivisione con molte app, contro tre scelte. Il tempo passa da 0.50 s a 0.40 s. «Fewer choices, faster picks.»
Come ricrearla: mostra poche scelte principali. Il resto sta dietro un «altro».
Benessere Zen: **tenere**, senza togliere voci che Simona ha messo.

### Form mobile a card calme, disclosure progressiva e controlli in zona pollice
Fonte: @uidesignmahsa (Mahsa Nasiri), 11/12/2026. Scheda completa nella sezione «19/12/2026: reel Instagram inviato da Michael (@uidesignmahsa)».
Benessere Zen: solo il principio (rail 1 riga, drawer filtri a gruppi calmi, opzioni secondarie richiudibili). Don't Mind the Gap: **tenere** per form e calendario lezioni.

---

## 7. Gerarchia e attenzione

### Effetto Von Restorff
Fonte: 17/12 pomeriggio, punto 13.
Cosa mostra: tre piani tutti uguali, contro uno solo evidenziato, «Duo», con fondo verde e l'etichetta «Most popular». «The one that looks different gets noticed.»
Come ricrearla: una sola opzione cambia fondo, contrasto e ha un'etichetta. Le altre restano uguali tra loro.
Benessere Zen: **tenere**, con i colori già in palette e senza bagliore. Una sola scelta in evidenza.

### Mettere in scena il fuoco
Fonte: 17/12 mattina, punto 6.
Cosa mostra: dietro un dialogo lo sfondo si attenua.
Come ricrearla: attenua lo sfondo, così il fuoco resta sul dialogo.
Benessere Zen: **tenere**.

### Griglia di Fibonacci (1, 1, 2, 3, 5, 8, 13) per composizioni editoriali, poster e hero
Fonte: @luiginunesbiz, 14/12/2026. Scheda completa nella sezione «19/12/2026: reel Instagram inviato da Michael (@luiginunesbiz)».
Benessere Zen: **tenere** per hero e creatività editoriali.

### Product card allineate a sinistra con raggruppamento e prezzo-CTA sulla stessa riga
Fonte: @luiginunesbiz, 18/12/2026. Scheda completa nella sezione «19/12/2026: secondo reel Instagram inviato da Michael (@luiginunesbiz)».
Benessere Zen: **tenere** allineamento a sinistra, gerarchia titolo/prezzo e via i link superflui. Galleria swipeabile solo su card grandi.

### Modale promo/voucher scansionabile in 6 passi (offerta in apertura, regole in chip, scadenza sopra la CTA)
Fonte: @luiginunesbiz, 20/12/2026. Scheda completa nella sezione «21/12/2026: terzo reel Instagram inviato da Michael (@luiginunesbiz)».
Benessere Zen: **tenere** per drawer promo e soglia spedizione gratuita non bloccanti (dark #201E1B + oro #C9A96E).

### Opzioni di consegna «date first» (data reale invece di giorni lavorativi, prezzi su un bordo, default intelligente)
Fonte: @luiginunesbiz, 21/12/2026. Scheda completa nella sezione «22/12/2026: quarto reel Instagram inviato da Michael (@luiginunesbiz)».
Benessere Zen: **tenere** le prime 3 regole per micro-fiducia spedizione in PDP e Cart Drawer (checkout nativo ridisegnabile solo con Shopify Plus).

### Sidebar densa con contatori, micro-dati e gerarchia neutra
Fonte: @dobroslav_dev, 18/12/2026. Scheda completa nella sezione «19/12/2026: post X segnalato da Michael (@dobroslav_dev)».
Atlante Board: **riferimento diretto**. Benessere Zen: solo il principio (drawer filtri/menu collezione).

### Regola cromatica 60-30-10 (ogni colore ha un mestiere)
Fonte: @designs_by_max, 06/08/2026. Scheda completa nella sezione «19/12/2026: terzo reel Instagram inviato da Michael (@designs_by_max)».
Benessere Zen: **tenere** come disciplina cromatica (60 fondo, 30 contenuti, 10 accento solo su CTA e highlight). Don't Mind the Gap: **tenere**.

### Tab servizi con indicatore verticale scorrevole + crossfade immagine (Origine e continuità)
Fonte: @veloxthemes, 11/12/2026. Scheda completa nella sezione «23/12/2026: reel Instagram inviato da Michael (@veloxthemes)».
Benessere Zen: **tenere** per pagina negozio di Cento/servizi; su 430 px tap, non hover. Don't Mind the Gap: **tenere**.

### CTA «Tu + Io» con avatar che si incontrano (Feedback e conferma)
Fonte: @veloxthemes, 11/12/2026. Scheda completa nella sezione «23/12/2026: reel Instagram inviato da Michael (@veloxthemes)».
Benessere Zen: **evitare** su CTA transazionali; solo per consulenze. Don't Mind the Gap: **tenere** per prenotare lezioni con Annalisa.


---

## 8. Profondità

### Disegno solido
Fonte: 17/12 pomeriggio, punto 17.
Cosa mostra: una copertina piatta, contro la stessa copertina che «tilts toward your cursor». «Give flat UI some depth.»
Come ricrearla: prospettiva e rotazione seguono la posizione del puntatore, con un'ombra che si sposta.
Benessere Zen: **non portare**. Il tilt delle card è già escluso. Su telefono non c'è il puntatore.

---

## Voci escluse, tenute solo come riferimento

- Squash del toggle e schiaccia e allunga.
- Tilt, magnetic, inclinazione in base alla velocità, disegno solido col puntatore.
- Bagliori, shimmer, particelle, coriandoli, scoppio del cuore.
- Sfocatura nel cambio icona.
- Maschere decorative sulle foto prodotto.
- Animare l'altezza dell'accordion.
- Il punto 10 del reel del 17/12 mattina, perché non è mostrato.
- Vetro fumé, riflessi e scintille del reel del 17/12 sera.

## Don't Mind the Gap

Le voci compatibili valgono come bagaglio generale. Non cambiano le regole già approvate della scuola.

---

## 17/12/2026 sera: ali.builds.things, 9 micro-interazioni

Fonte: ali.builds.things, «Smoked Optical Glass», https://www.instagram.com/reel/DghuhtEvqoZ/
Michael, 16:06: questo reel ha anche il codice, e anche altri. Il codice visto a schermo è salvato in `/workspace/designer-spunti/libreria-ui-ux/codice/reel-ali-builds-2026-12-17.md`.

Stile comune, da non portare: vetro scuro lucido, riflessi, bagliori e scintille alla conferma. Le forme si fondono con `smin`. Su Benessere Zen il vetro e le scintille sono decorazione. Si tiene solo il comportamento, quando il problema lo chiede.

### Copia liquida
Categoria: feedback e conferma.
Cosa mostra: la pillola con «zerowing.in/v2». Dal bordo alto si stacca una seconda pillola, «Clipboard ready», con lo stesso indirizzo. Poi la pillola grande diventa blu e si accorcia in «Copied», con la spunta.
Come ricrearla, dal codice: la pillola piccola sale da `PILL_Y` a `PILL_Y - 54` con `ease.inOutCubic`, poi uno scatto `ease.outBack` la sposta ancora di 34. `k` scende da 40 a 9, così il collo tra le due forme si assottiglia e si staccano. Le due forme sono una capsula e un rettangolo arrotondato, unite con `smin`.
Benessere Zen: **non portare** lo stacco liquido, il vetro e le scintille. La conferma «Copied» con la spunta resta la chiusura chiara già tenuta.

### Tenere premuto per eliminare
Categoria: feedback e conferma.
Cosa mostra: «Hold to delete». Tenendo premuto, un riempimento rosso avanza da sinistra e mostra 40%, poi 83%. Alla fine la pillola diventa «Deleted» con la spunta e si accorcia.
Come ricrearla, dal codice: il progresso è una molla, `progSpr`. Il fronte sta a `(CX - w * 0.5) + w * p`. Un cerchio sul fronte si gonfia di `sin(p * π) * 5.8` e si fonde nella pillola con `smin`.
Benessere Zen: **tenere** il tenere premuto per un'azione distruttiva, già regola, con il riempimento in `scaleX` e il ritorno se si lascia prima. **Non portare** il fronte liquido, il vetro e le scintille.

### Scorri per pagare
Categoria: feedback e conferma.
Cosa mostra: «Slide to pay · $48». Si trascina il pomello verso destra, la scia si riempie di verde, in fondo compare «Release to confirm». Al rilascio: «Paid», poi «Paid · $48», e la pillola si accorcia.
Come ricrearla, dal codice: il pomello segue la molla `puckX`. Si gonfia di `sin(frac * π) * 5.8` a metà corsa. La scia ha larghezza `px - left + 4`.
Benessere Zen: **solo se serve**, come conferma di un'azione che non si deve fare per sbaglio. Non è un nuovo pagamento: il checkout resta quello del negozio. Senza vetro e senza pomello che si gonfia.

### Nota vocale
Categoria: origine e continuità.
Cosa mostra: un cerchio con il microfono si allarga in una pillola lunga, con «Listening», le barre della voce e il tempo da 0:00 a 0:02. Poi diventa «Sent · 0:02».
Come ricrearla, dal codice: l'altezza delle barre è `6 + wave * bell * 26 * env`, con `env = 0.55 + 0.45 * sin(t * 2.8)`. Un cerchio pulsa con l'energia di picco e si fonde nel corpo.
Benessere Zen: **non portare**. Non c'è una nota vocale, e le barre che respirano sono un movimento continuo decorativo. L'idea che lo stesso elemento si allarga è già tenuta a parte.

### Volume elastico
Categoria: fisica del movimento.
Cosa mostra: una barra «Volume» con la percentuale, 56%, 31%, 0% con l'icona muta, 19%, poi 100% con «Max boost». Oltre il fondo, la capsula si allarga e si abbassa.
Come ricrearla, dal codice: `over` è la molla oltre il limite. Larghezza `BASE_W + abs(over) * 30`, altezza `BASE_H - abs(over) * 9.5`, centro spostato di `over * 18`. Il riempimento segue la larghezza.
Benessere Zen: **non portare**. È lo schiaccia e allunga, già escluso. La resistenza oltre il bordo, senza deformare il controllo, resta tenuta.

### Condivisione a fiore
Categoria: origine e continuità.
Cosa mostra: il bottone «Share». Sopra escono quattro cerchi, in arco: copia, messaggio, invio, chat. Il bottone diventa «Close». Dopo la scelta: «Air sent» con la spunta.
Come ricrearla, dal codice: ogni cerchio va da `CX, PILL_Y` alla sua posizione in orbita, con `lerp`. `k` scende da 34 a 10, così i cerchi si staccano dal bottone.
Benessere Zen: **non portare** la fioritura liquida e gli archi. Il menu che cresce dal bottone toccato basta, ed è già tenuto.

### Ricerca dal vivo
Categoria: tempo e frequenza.
Cosa mostra: il campo di ricerca. Mentre si scrive «Liquid glass», sopra il campo nasce una pillola «3 matches», prima attaccata e poi staccata. Poi il campo si chiude in «3 found» con la spunta.
Come ricrearla, dal codice: la molla `budSpr` porta la pillola da `PILL_Y - 12` a `PILL_Y - 66`. `budK` scende da 34 a 24. Il testo scritto è `QUERY.slice(0, charCount)`.
Benessere Zen: **tenere** il numero di risultati mostrato subito, entro 400 ms, già soglia di Doherty. **Non portare** la pillola che nasce dal vetro.

### Selettore quantità del carrello
Categoria: feedback e conferma.
Cosa mostra: «Add to bag · $24». Dopo il tocco diventa un selettore: meno, quantità, prezzo, più. A ogni più compare «+1», e il prezzo passa da $24 a $48 a $72. Alla fine si chiude in «3 in bag» con la spunta.
Come ricrearla, dal codice: la molla `nudgeSpr` sposta il corpo di `nudge * 6.5`. Il tappo del lato toccato si sposta e si gonfia. Il numero entra in verticale: `CY + 5 + (1 - rp) * 18 * dir`, nella direzione del cambiamento.
Benessere Zen: **tenere** il numero che cambia in verticale, nella direzione del più o del meno, e il prezzo aggiornato con la quantità. **Non portare** il calcio liquido sui lati e il vetro. Non cambia da solo il modo già approvato di aggiungere al carrello.

### Cambio tema
Categoria: tempo e frequenza.
Cosa mostra: un interruttore «Lunar Eclipse» / «Solar Quartz». Il pomello passa da destra a sinistra, la luna diventa sole, il nome sopra cambia.
Come ricrearla, dal codice: la posizione è la molla `posSpr`. Lo stiramento segue la velocità: `clamp(vel * 0.65, 0, 5.5)`, larghezza più stiramento, altezza meno stiramento per 0.2. L'icona ruota fino a -135 gradi.
Benessere Zen: **non portare** lo stiramento in base alla velocità. Durante il cambio tema le transizioni restano spente, regola già tenuta.

Aggiunte alle voci escluse: vetro fumé, riflessi e scintille di questo reel; stacco liquido della copia; fronte liquido del tenere premuto; stiramento del volume e del cambio tema; fioritura della condivisione; pillola che nasce dalla ricerca.

---

## 17/12/2026 16:11: arshan.adili, 10 navigazioni

Fonte: arshan.adili, «Here's how to elevate your tab bar», https://www.instagram.com/reel/Dgtu1cRyLXi/
Michael, 16:11: «Anche questo». Il video non mostra codice. Non c'è un file in `codice/`.

Elenco a schermo: 1 Shrinks on scroll, 2 Floating pill, 3 Grows into a menu, 4 Swipe between tabs, 5 Animated icons, 6 Search at the bottom, 7 A side drawer, 8 Hold for shortcuts, 9 Collapsing title, 10 Swipe back.

### Barra che si riduce allo scorrimento
Categoria: origine e continuità.
Cosa mostra: la barra in basso, con le etichette Explore, Saved, Trips, You e la ricerca. Scorrendo, la barra si chiude in due cerchi: la bussola a sinistra e la ricerca a destra. Il contenuto guadagna spazio.
Come ricrearla: allo scorrimento verso il basso, la barra passa alla forma ridotta con transform e opacity, entro `--bz-dur-ui` 250 ms. Allo scorrimento verso l'alto torna intera. Le destinazioni restano raggiungibili: i cerchi restano aree da 44×44 px.
Benessere Zen: **solo se serve**. Non si cambia la navigazione già approvata per aggiungere questo.

### Pillola flottante
Categoria: origine e continuità.
Cosa mostra: una pillola scura sospesa sopra la lista, con Home, Search, Library, Radio. Sotto resta il mini lettore. Toccando una voce, un cerchio chiaro scorre fino all'icona scelta, e l'icona diventa dorata.
Come ricrearla: il cerchio di selezione si sposta con translateX fino alla voce toccata, curva `--bz-ease-standard`, durata `--bz-dur-ui` 250 ms. Non si allunga durante lo spostamento.
Benessere Zen: **solo se serve** il cerchio che scorre sulla voce scelta. **Non portare** la pillola scura come nuovo stile della barra.

### Barra che cresce nel menu
Categoria: origine e continuità.
Cosa mostra: una barra verde in basso, con il + rosa a destra. Toccando il +, la barra cresce verso l'alto e diventa il menu CREATE: New grocery list, Scan a receipt, Add a recipe, Plan next week. Il + diventa una X.
Come ricrearla: lo stesso elemento si allarga dal bottone toccato. `transform-origin` sul +. Le voci entrano con opacity, senza comparire altrove. Durata fino a `--bz-dur-large` 400 ms. La X chiude, e il menu torna barra.
Benessere Zen: **tenere**. È lo stesso elemento che si allarga, e il menu che cresce dal bottone, già tenuti.

### Scorrimento laterale tra le schede
Categoria: origine e continuità.
Cosa mostra: le schede Beans, Brew, Cafés, Bag. Scorrendo di lato, la pagina esce e quella accanto entra dalla stessa direzione. La pillola scura della voce scelta si sposta sulla scheda nuova.
Come ricrearla: il contenuto segue il dito con translateX. Al rilascio, la molla continua dalla velocità del gesto. La pillola della voce scelta si sposta con translateX. Entro `--bz-dur-large` 400 ms.
Benessere Zen: **tenere** lo scorrimento nella direzione del passo, già tenuto. **Solo se serve** il gesto laterale tra schede, se esistono schede sorelle.

### Icone della barra che si animano
Categoria: feedback e conferma.
Cosa mostra: al tocco, la foglia di Plants passa da contorno a piena e verde, e sopra salgono due piccole foglie che svaniscono. La goccia di Water si riempie di blu, e intorno parte un anello di puntini che si allarga e sparisce.
Come ricrearla: lo stato scelto riempie l'icona, con un incrocio breve di opacità. Niente pezzi che volano via.
Benessere Zen: **tenere** il riempimento che dice quale scheda è scelta, se c'è una barra di schede. **Non portare** le foglioline e i puntini: sono particelle.

### Ricerca in basso
Categoria: bersagli e numero di scelte.
Cosa mostra: il campo «Search stays» sta in basso, sopra la tastiera, vicino al pollice. I risultati, Gion Kyoto, Kyoto Station, Kyoto Japan, stanno sopra il campo.
Come ricrearla: su telefono, il campo di ricerca e i risultati restano nella zona del pollice, non in alto fuori portata. Il campo resta sopra la tastiera.
Benessere Zen: **tenere** come regola di posizione, quando si decide dove sta una ricerca. Non sposta da solo la ricerca già approvata.

### Cassetto laterale che spinge la schermata
Categoria: origine e continuità.
Cosa mostra: il menu laterale non copre la pagina. La schermata «Listen now» si sposta a destra, si rimpicciolisce e si arrotonda, e resta visibile sul bordo. Sotto compaiono Home, Library, Downloads, Queue, Your shows, Settings.
Come ricrearla: la pagina si sposta con translateX e una piccola scala, e il cassetto resta sotto, già al suo posto. Durata `--bz-dur-large` 400 ms, curva `--bz-ease-enter`. Toccare la pagina rimasta chiude il cassetto.
Benessere Zen: **solo se serve**. Il menu già approvato non si cambia per questo.

### Tenere premuta una scheda per le scorciatoie
Categoria: origine e continuità.
Cosa mostra: tenendo premuta la scheda Scenes, sopra la scheda cresce un menu: Good morning, Movie night, Leaving home, Goodnight. Lo sfondo si attenua. Il menu nasce dalla scheda tenuta premuta.
Come ricrearla: `transform-origin` sulla scheda. Scala da circa 0.97 a 1, con opacità da 0 a 1. Sfondo attenuato, come il fuoco già tenuto. Le scorciatoie restano raggiungibili anche senza il gesto nascosto.
Benessere Zen: **solo se serve**. Un gesto nascosto non può essere l'unico modo per arrivare a una voce.

### Titolo grande che si riduce
Categoria: gerarchia e attenzione.
Cosa mostra: «Dolomites» è grande, a sinistra, sotto la barra. Scorrendo, il titolo grande esce e lo stesso nome resta piccolo, al centro della barra in alto, tra indietro e condividi.
Come ricrearla: il titolo grande esce con lo scorrimento. Il titolo piccolo nella barra entra con opacity. Non si anima la dimensione del carattere. Il nome resta sempre leggibile.
Benessere Zen: **solo se serve**, su una pagina lunga dove il titolo deve restare visibile.

### Indietro scorrendo da qualsiasi punto
Categoria: origine e continuità.
Cosa mostra: dalla pagina «Dawn session» si torna a «Lessons this week» trascinando verso destra, anche partendo dal centro, non solo dal bordo. La pagina segue il dito, e quella sotto si vede mentre si trascina.
Come ricrearla: la pagina segue il dito con translateX. Sotto resta la pagina precedente. Al rilascio, se il gesto supera circa metà larghezza o è veloce, si completa il ritorno; altrimenti la pagina torna al suo posto, dalla velocità del dito.
Benessere Zen: **solo se serve**. Non si sostituisce il tasto indietro del browser, e il ritorno resta possibile anche senza il gesto.

Aggiunte alle voci escluse: foglioline e puntini delle icone animate; pillola scura come nuovo stile di barra.

---

## 17/12/2026 16:14: theecommguy, altre 10 transizioni

Fonte: David Feldman, theecommguy, «10 more high-craft transitions», https://www.instagram.com/reel/DhB18uut7Kn/
Michael, 16:14: «Idem questo». È la seconda parte del reel theecommguy già in libreria. Il video non mostra codice. Non c'è un file in `codice/`.

Elenco nella didascalia, tutti mostrati: Dark-mode wipe, Number odometer, Text decode, Drag lift, Avatar fan-out, Toast stack, Swipe actions, Checkmark draw, Carousel depth, Delete collapse.

### Cambio tema a macchia
Categoria: tempo e frequenza.
Cosa mostra: l'interruttore in alto. Dal pomello parte una macchia scura, con bordi a bolle e gocce staccate, che copre la card. Il testo «Same page, new mood.» diventa chiaro. Poi una macchia chiara riparte dal pomello e torna il fondo bianco.
Come ricrearla: non si ricrea la macchia. Durante il cambio tema le transizioni restano spente, regola già tenuta.
Benessere Zen: **non portare**. È una rivelazione decorativa, e contraddice il cambio tema senza transizioni.

### Contatore a rullo
Categoria: feedback e conferma.
Cosa mostra: il numero 1,248 diventa 3,905, poi 12,640. Ogni cifra scorre in verticale e si ferma al suo posto, invece di essere sostituita di colpo. Durante lo scorrimento le cifre sono sfocate.
Come ricrearla: ogni cifra sta in una colonna tagliata, con le cifre in fila verticale. La colonna si sposta con translateY fino alla cifra nuova, nella direzione del cambiamento. Durata `--bz-dur-ui` 250 ms, curva `--bz-ease-standard`. Senza sfocatura.
Benessere Zen: **tenere** il rullo verticale, senza sfocatura. È lo stesso principio del numero del carrello che cambia in verticale. **Non portare** la sfocatura di movimento.

### Testo che si decodifica
Categoria: ingressi e sequenza.
Cosa mostra: il titolo parte da simboli arancioni, «/X<>\%C 17Z». Le lettere si fermano da sinistra: «Details maEe the produEt», poi «Details make the product». Poi lo stesso per «Motion makes it feel real».
Come ricrearla: non si usa su un titolo. Il testo resta illeggibile per una parte del movimento.
Benessere Zen: **non portare**. È decorazione, e per un momento nasconde il testo. I testi restano quelli del Copywriter.

### Card sollevata nel riordino
Categoria: profondità.
Cosa mostra: la lista Write the script, Record the voice, Pick the thumbnail, Send for review. La card presa si alza, l'ombra sotto cresce, e le altre si spostano per fare posto. I numeri a sinistra si aggiornano. Al rilascio la card si posa.
Come ricrearla: la card presa segue il dito con translateY e una scala appena sopra 1, con un'ombra più larga. Le altre si spostano con translateY. Al rilascio, la card si posa dalla velocità del dito. Niente inclinazione.
Benessere Zen: **solo se serve**, solo se c'è un riordino. **Non portare** il tilt.

### Avatar che si aprono a ventaglio
Categoria: profondità.
Cosa mostra: cinque facce sovrapposte. Passando il puntatore, si separano in fila, ognuna intera. Uscendo, tornano sovrapposte.
Come ricrearla: ogni faccia si sposta con translateX, con un ritardo piccolo tra una e l'altra, entro 400 ms. Sul telefono non c'è il passaggio del puntatore: se serve, si apre al tocco.
Benessere Zen: **non portare** l'apertura al passaggio del puntatore. **Solo se serve** la stessa apertura al tocco, se le facce sovrapposte vanno viste una per una.

### Pila di notifiche
Categoria: ingressi e sequenza.
Cosa mostra: arrivano Upload complete, New comment, Changes saved. Dietro la notifica davanti restano le precedenti, più strette e spostate in alto, come una pila. Poi la pila si apre in una lista, una notifica sotto l'altra. Alla fine le notifiche svaniscono.
Come ricrearla: le notifiche dietro stanno più in alto e con scala poco sotto 1. All'apertura, ognuna va al suo posto con translateY e scala fino a 1. Solo transform e opacity. Entro `--bz-dur-large` 400 ms.
Benessere Zen: **solo se serve**, se più conferme arrivano insieme. Una conferma sola basta da sola.

### Azioni che escono dietro la riga
Categoria: feedback e conferma.
Cosa mostra: la riga Invoice ready scorre a sinistra. Da destra escono Archive e Delete, prima come due barre strette, poi come due bottoni interi. Poi la riga torna e i bottoni si richiudono in barre.
Come ricrearla: la riga segue il dito con translateX. Le azioni stanno già dietro, a misura piena, e si scoprono quando la riga si sposta. Al rilascio, la molla conserva la velocità del gesto. Delete resta un'azione distruttiva, con la conferma già tenuta.
Benessere Zen: **solo se serve**, in una lista dove la riga ha azioni. **Non portare** lo stiramento delle barre nei bottoni.

### Spunta che si disegna nel cerchio
Categoria: feedback e conferma.
Cosa mostra: un cerchio grigio. Il tratto verde gira in senso orario fino a chiudere il cerchio. Poi la spunta si disegna dentro, e resta ferma.
Come ricrearla: il cerchio si disegna una volta, con stroke, poi la spunta. Durata complessiva entro `--bz-dur-large` 400 ms. Poi fermo. Con reduced-motion, cerchio e spunta già completi.
Benessere Zen: **tenere**. È la spunta che si disegna una volta, già tenuta, con il cerchio che si chiude prima.

### Carosello con profondità
Categoria: profondità.
Cosa mostra: prima il cerchio si chiude, poi compaiono le card Halo, Orbit, Tide, Bloom. La card al centro è più grande e nitida. Quelle ai lati sono più piccole e più indietro. Scorrendo, la card nuova arriva al centro e cresce.
Come ricrearla: le card laterali hanno scala poco sotto 1. Quella al centro resta a scala 1. Lo spostamento è translateX, e segue il dito. Senza sfocatura e senza inclinazione.
Benessere Zen: **solo se serve**, se c'è un carosello. **Non portare** la sfocatura dei lati e i gradienti delle card.

### Riga eliminata che chiude lo spazio
Categoria: ingressi e sequenza.
Cosa mostra: nella lista, la riga Old draft copy si tinge di rosa, si piega e sparisce. Le righe sotto salgono e chiudono il vuoto, senza salto.
Come ricrearla: la riga esce con opacity e una piccola scala. Le righe sotto salgono con translateY, misurate prima e dopo la rimozione. Non si anima l'altezza.
Benessere Zen: **solo se serve**, così la lista non salta dopo una rimozione. **Non portare** la chiusura fatta animando l'altezza, come per l'accordion.

Aggiunte alle voci escluse: macchia del cambio tema; testo che si decodifica; sfocatura del contatore e dei lati del carosello; stiramento delle azioni dietro la riga; apertura degli avatar al passaggio del puntatore; chiusura della riga animando l'altezza.


---

## 18/12/2026: primo giro su X (Atlante UI/UX)

Primo giro sui profili X di riferimento, fatto con il connettore pubblico di X, senza login. Le voci già presenti e le note di compatibilità restano come sono.

### Animazione che si accorcia visita dopo visita
Categoria: tempo e frequenza.
Fonte: Rauno Freiberg (@raunofreiberg), 18/12/2026, https://x.com/raunofreiberg/status/2133716644664926358
Cosa mostra: il post non ha immagine né video, è solo testo. L'idea: se c'è un'animazione di benvenuto o una transizione di pagina un po' «carina», e si può ricordare chi torna, a ogni visita l'animazione diventa più veloce, finché alla N-esima visita sparisce del tutto. Così resta piacevole senza diventare un'attesa.
Perché funziona: la prima volta un'animazione di ingresso racconta la pagina e fa piacere. Chi torna spesso l'ha già vista, e ogni volta che la rivede aspetta senza guadagnare niente. Accorciarla poco alla volta evita anche il salto brusco tra «c'è» e «non c'è». È la regola della frequenza d'uso, già in libreria, applicata nel tempo: non dentro la stessa sessione, ma da una visita all'altra.
Quando usarla: animazioni di benvenuto, ingressi di pagina, transizioni decorative che una persona vede più volte (per esempio a ogni apertura del sito).
Quando evitarla: sui feedback che servono sempre, come la conferma di un'azione o un errore, che non vanno tolti. Anche dove non si può ricordare la visita (storage bloccato, navigazione privata): in quel caso resta l'animazione normale. Con prefers-reduced-motion l'animazione è già spenta, a prescindere dalle visite.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/animazione-che-si-accorcia-visite.html`. Si conta le visite in `localStorage`, si riduce la durata in proporzione e dalla quarta visita si toglie l'animazione. Solo opacity e transform.
Benessere Zen: **solo se serve**, e solo se esiste un'animazione di ingresso vista a ogni visita. Non si aggiunge un'animazione nuova per poi accorciarla.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Taglio al centro invece che in fondo
Categoria: gerarchia e attenzione.
Fonte: Adham Dannaway (@AdhamDannaway), 14/12/2026, «Make your interface unbreakable», https://x.com/AdhamDannaway/status/2132498349559349586
Cosa mostra: un indice «Contents» con tre righe che iniziano tutte con «User Interface Design Fundamentals C…». A sinistra (X rossa) le righe sono tagliate in fondo, quindi si leggono tutte uguali. A destra (spunta verde) il taglio è in mezzo: «User Interface De… – Chapter 1 – Colours», e così per i capitoli 2 e 3, che ora si distinguono.
Perché funziona: quando più voci hanno lo stesso inizio, la parte che le distingue sta alla fine. Tagliare in fondo nasconde proprio quella parte, e la persona deve aprire ogni voce per capire cos'è. La prima regola resta comunque non tagliare: far andare il testo a capo, o lasciare che il componente si adatti. Il taglio al centro è il ripiego quando lo spazio è davvero fisso.
Quando usarla: liste di nomi di file, percorsi, titoli di capitoli o prodotti con un prefisso comune, codici, indirizzi, dove la fine porta l'informazione che distingue.
Quando evitarla: se il testo può andare a capo o la riga può crescere. Anche quando la parte importante è l'inizio (per esempio un nome di persona), dove il taglio in fondo va bene.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/taglio-al-centro.html`. Due pezzi in flex: l'inizio si accorcia con i puntini, la fine resta visibile. Il testo completo resta leggibile dagli screen reader e nel `title`.
Benessere Zen: **tenere** come regola di controllo: prima far andare a capo, e solo se si deve tagliare, tagliare in mezzo quando le voci hanno lo stesso inizio. Non cambia i testi, che restano del Copywriter.
Don't Mind the Gap: utile per elenchi di lezioni o file con lo stesso prefisso. Non cambia le regole già approvate della scuola.

### Informazioni ripetute raccolte in un sottotitolo
Categoria: gerarchia e attenzione.
Fonte: Adham Dannaway (@AdhamDannaway), 08/12/2026, «Remove unnecessary information», https://x.com/AdhamDannaway/status/2130412518367715540
Cosa mostra: lo stesso indice «Contents». A sinistra (X rossa) ogni riga ripete «UI Design Fundamentals Course -» e poi il capitolo, e va su due righe. A destra (spunta verde) «UI Design Fundamentals Course» compare una volta sola, come sottotitolo sotto «Contents», e ogni riga dice solo il capitolo: «Chapter 1 - Colours», «Chapter 2 - Typography», «Chapter 3 - Layout».
Perché funziona: ogni elemento in più compete con gli altri e aumenta lo sforzo per leggere. Se un'informazione è uguale in tutte le righe, ripeterla non aggiunge niente e nasconde ciò che cambia. Scritta una volta sopra, fa da contesto, e l'occhio va dritto alla differenza tra le voci.
Quando usarla: liste, menu, indici, tabelle o card dove una parola, una categoria o un nome si ripete in ogni voce.
Quando evitarla: quando la voce può comparire da sola, fuori dal suo gruppo (per esempio nei risultati di ricerca o in un link condiviso), perché lì il contesto sopra non c'è. E quando togliere la ripetizione rende ambiguo di cosa si parla.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/informazioni-ripetute-sottotitolo.html`. Il testo comune diventa un sottotitolo collegato alla lista, e le righe tengono solo la parte che le distingue.
Benessere Zen: **solo se serve**, come proposta da valutare. Non si tolgono e non si riscrivono testi o voci già messi da Simona: ogni cambiamento di testo passa dal Copywriter e da Michael.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

---

## 18/12/2026: segnalazione di Michael (@LexnLin, TasteSkill v2.6)

Fonte: Leon Lin (@LexnLin), 17/12/2026 (analizzato il 18/12/2026), https://x.com/LexnLin/status/2133691072274391499 · Repo: https://github.com/Leonxlnx/taste-skill (v2.6.0).
Video da 60 secondi analizzato visivamente. Il kit completo per agenti di coding e gli effetti decorativi (lettering in cromo/vetro/lana, mascotte Rive, gradienti reattivi al puntatore) sono stati scartati; si salvano solo le due regole pratiche ad alto impatto.

### Etichetta del bottone con l'azione reale
Categoria: feedback e conferma.
Fonte: Leon Lin (@LexnLin), 17/12/2026, «TasteSkill v2.6 — Taste Copywriting», https://x.com/LexnLin/status/2133691072274391499
Cosa mostra: in un modale di check-in ospiti, il bottone generico «Confirm» viene sostituito da «Check in 2», indicando esattamente quale azione parte al clic e su quanti elementi agisce.
Perché funziona: un'etichetta generica («Conferma», «Invia», «OK») costringe la persona a rileggere il titolo o il corpo del pannello per essere sicura di cosa succederà. Nominare l'azione concreta (verbo + oggetto o conteggio) riduce l'esitazione e gli errori, soprattutto su telefono.
Quando usarla: bottoni principali di modali, drawer, filtri applicati, checkout, moduli di prenotazione o salvataggio («Aggiungi 2 al carrello», «Applica 3 filtri», «Prenota per venerdì»).
Quando evitarla: quando lo spazio è strettissimo (es. un bottone icona `+` in una card) o quando la frase diventa troppo lunga e va a capo male su 320–430 px.
Come ricrearla: sostituire i verbi neutri con verbo d'azione + oggetto concreto (e conteggio se dinamico), es.:
```html
<!-- Evitare -->
<button type="submit">Conferma</button>

<!-- Preferire -->
<button type="submit">Aggiungi 2 prodotti</button>
```
Benessere Zen: **tenere** come regola di controllo per i bottoni di azione. Non riscrive da sola i testi già approvati di Simona: ogni modifica di copy passa dal Copywriter e da Michael.
Don't Mind the Gap: **tenere** per bottoni di iscrizione, prenotazione e download materiali, senza cambiare il tono già approvato della scuola.

### Controllo a 320 px con testo ingrandito e verifica dei pixel in movimento
Categoria: gerarchia e attenzione.
Fonte: Leon Lin (@LexnLin), 17/12/2026, «TasteSkill v2.6 — Check five screen sizes / Changes only», https://x.com/LexnLin/status/2133691072274391499
Cosa mostra: prima una pagina editoriale (*Haus August*) viene allargata in continuo attraverso 5 larghezze reali (320, 390, 768, 1348, 1440 px) per verificare che numeri, etichette e griglie non si spezzino né creino overflow; poi un ispettore di movimento attiva la vista «Changes only», che spegne i pixel fermi e colora solo i pixel effettivamente in movimento durante un clic.
Perché funziona: testare solo alla larghezza standard (es. 390 o 1440 px) nasconde tagli, numeri spezzati e scroll orizzontali sui telefoni piccoli o con font di sistema ingranditi. Isolare i soli pixel che si muovono in una transizione permette inoltre di accorgersi subito se un'animazione sta spostando pezzi di layout invece di agire solo su `transform` e `opacity`.
Quando usarla: in fase di revisione QA prima di pubblicare una nuova sezione, un componente interattivo o una serie di micro-interazioni.
Quando evitarla: non è un effetto da inserire nella pagina per l'utente finale, ma una checklist tecnica di verifica prima del rilascio.
Come ricrearla: prima del rilascio verificare il componente a `320px`, `430px` (iPhone 14 Pro Max), `768px` e `1440px` con testo al `125%`, controllando `document.documentElement.scrollWidth <= window.innerWidth`; per le transizioni registrare o ispezionare lo stato prima/durante/dopo verificando che nessun elemento adiacente cambi posizione (zero layout shift).
Benessere Zen: **tenere** come checklist di controllo per nuove sezioni e animazioni (in linea con il vincolo solo `transform` e `opacity` e verifica mobile 430 px).
Don't Mind the Gap: **tenere** come controllo rapido per pagine pubbliche e portali su mobile.

---

## 18/12/2026: scrape retroattivo X — Batch 1 (Atlante UI/UX)

Primo batch retroattivo sui 4 profili X ad alto craft, andando più indietro dei 25 post recenti già visti il 18/12/2026. Lettura con il connettore pubblico di X, senza login. I video dei post candidati sono stati scaricati e guardati a fotogrammi. Le voci già presenti e le note di compatibilità restano come sono.

### Autocomplete al posto di un menu a tendina lungo
Categoria: bersagli e numero di scelte.
Fonte: Adham Dannaway (@AdhamDannaway), 03/11/2026, «UI design tip - Long dropdown? Use autocomplete», https://x.com/AdhamDannaway/status/2117623079077859784
Cosa mostra: il campo «Country of birth». A sinistra (X rossa) un menu a tendina aperto con la lista alfabetica dei paesi e la barra di scorrimento: per trovare il proprio bisogna scorrere decine di voci. A destra (spunta verde) un campo con il suggerimento «Start typing to search»: scritta «Unite», sotto compaiono solo 4 proposte (United States, United Kingdom, United Republic of Tanzania, United Arab Emirates), con la parte già scritta in grassetto e il resto normale.
Perché funziona: in una lista lunga la persona deve leggere e scorrere, e su telefono il menu nativo è scomodo. Scrivere poche lettere riduce subito le scelte a quelle che contano (meno scelte, decisione più veloce, come la legge di Hick). Il grassetto sulla parte scritta aiuta a vedere in un attimo in cosa le proposte si somigliano e in cosa cambiano.
Quando usarla: campi con molte opzioni note, come paese, provincia, lingua, prefisso telefonico, marca, punto di ritiro; liste oltre una decina di voci.
Quando evitarla: con poche opzioni (fino a 5-7), dove un menu o dei bottoni a scelta sono più rapidi e non chiedono di scrivere. Anche quando la persona non conosce il nome esatto di ciò che cerca: in quel caso serve poter comunque sfogliare la lista.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/autocomplete-invece-di-menu-lungo.html`. Campo con `role="combobox"` e lista `role="listbox"`: mentre si scrive filtra le voci (ignorando maiuscole e accenti), mette in grassetto la parte scritta, si usa con frecce, Invio ed Esc, ha un bottone per svuotare e dice quanti risultati ci sono. Righe alte almeno 44 px. Provata a 430 e 320 px.
Benessere Zen: **solo se serve**. Utile semmai in un campo con molte opzioni (per esempio paese nella spedizione). Non sostituisce menu o filtri già approvati.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Serie in evidenza dalla legenda del grafico
Categoria: gerarchia e attenzione.
Fonte: Jakub Krehel (@jakubkrehel), 04/11/2026, grafici per la nuova pagina dettagli dell'app di Interfere, https://x.com/jakubkrehel/status/2118030760800379386
Cosa mostra: un grafico a linee con più serie sovrapposte (Web app, Public API, Docs, Admin, Status page, Cron) e la legenda in alto a destra. Passando sulla legenda, o scegliendo una voce, la serie scelta resta colorata e tutte le altre diventano grigio chiaro. Lo stesso succede nella barra a segmenti con l'elenco HTTP requests 50%, Database 30%, Self 15%, Other 5%: scelta «Self», solo il suo segmento resta arancione.
Perché funziona: quando molte linee si incrociano, seguirne una sola è faticoso. Attenuare le altre toglie rumore senza togliere il contesto: si vede ancora l'andamento generale, ma l'occhio va sulla serie che interessa. È l'effetto Von Restorff applicato su richiesta: diverso è ciò che la persona vuole guardare.
Quando usarla: grafici con 3 o più serie, legende di grafici a torta o a barre impilate, dashboard.
Quando evitarla: con una o due serie, dove non serve. Non usare il solo colore per distinguere le serie: servono anche nomi nella legenda, ed eventualmente tratteggi diversi. Su telefono non c'è il passaggio del puntatore, quindi la scelta deve funzionare al tocco.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/serie-in-evidenza-dalla-legenda.html`. La legenda è fatta di bottoni alti almeno 44 px: al passaggio del mouse o con il fuoco da tastiera la serie si evidenzia per un momento, al clic o al tocco resta fissata, al secondo tocco tornano tutte. Le altre serie passano a opacità bassa in 150 ms, solo opacity. Con prefers-reduced-motion il cambio è immediato.
Benessere Zen: **solo se serve**. Oggi il negozio non ha grafici; vale come riferimento se un giorno servono.
Don't Mind the Gap: utile per eventuali grafici di andamento nei portali, senza cambiare le regole già approvate della scuola.

### Modulo inviato che si riduce a una conferma compatta
Categoria: origine e continuità.
Fonte: Jakub Krehel (@jakubkrehel), 10/09/2026, «morphing dialog» per il feedback sull'agente di Interfere, https://x.com/jakubkrehel/status/2098083072843432255
Cosa mostra: un piccolo dialogo a passi, «Share feedback», con le domande sulla diagnosi dell'agente. Dopo «Submit» il dialogo non sparisce di colpo e non mostra una nuova finestra: si rimpicciolisce fino a diventare una piccola pillola scura con la scritta «Submit feedback» e una freccia per tornare indietro.
Perché funziona: la conferma nasce dallo stesso oggetto appena usato, quindi si capisce subito a cosa si riferisce (continuità: è ancora quel modulo, ora concluso). Occupando poco spazio non copre la pagina e non interrompe chi stava lavorando. La freccia per tornare indietro dà una via d'uscita se l'invio era un errore.
Quando usarla: moduli brevi dentro un pannello o un dialogo (feedback, segnalazione, iscrizione a una newsletter, richiesta di contatto), dove la conferma deve restare visibile senza bloccare il resto.
Quando evitarla: quando dopo l'invio servono informazioni importanti (numero d'ordine, prossimi passi, riepilogo): lì serve una pagina o un messaggio completo. Anche per azioni distruttive, dove la conferma deve essere chiara prima, non dopo.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/modulo-che-si-riduce-a-conferma.html`. Nel video il dialogo cambia misura; nella bozza, per non animare larghezza e altezza e non spostare ciò che sta intorno, il riquadro ha già la misura finale e il modulo sfuma e si rimpicciolisce appena (opacity e scale), mentre la pillola di conferma compare al suo posto con «Annulla». Il messaggio è in `role="status"`. Con prefers-reduced-motion resta solo la dissolvenza breve.
Benessere Zen: **solo se serve**, per un piccolo modulo di contatto o newsletter. **Non portare** il restringimento fatto animando larghezza e altezza del dialogo.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Righe del testo che formano una sagoma ordinata
Categoria: gerarchia e attenzione.
Fonte: Rauno Freiberg (@raunofreiberg), 06/05/2026, https://x.com/raunofreiberg/status/2052034322052370876
Cosa mostra: il post è solo testo, senza immagine. Dice che uno dei consigli di design più sottovalutati è fare attenzione a come il testo va a capo e a quali forme crea nella composizione, e che bisogna essere pronti a riscrivere le frasi per evitare le vedove (una parola sola nell'ultima riga) o per rendere la sagoma dei paragrafi più uniforme e piacevole.
Perché funziona: un blocco di testo è anche una forma. Se le righe hanno lunghezze molto diverse, o l'ultima riga resta con una parola sola, il blocco sembra sbilanciato e meno curato, anche se il contenuto è giusto. Righe di lunghezza simile danno una sagoma stabile, più facile da guardare e da leggere.
Quando usarla: titoli, sottotitoli, paragrafi brevi di apertura, testi centrati, card e citazioni, soprattutto su mobile dove le righe sono corte e le vedove si vedono di più.
Quando evitarla: non tagliare o riscrivere testi già approvati solo per la forma senza passare da chi cura i testi. Nei testi lunghi conta più la leggibilità che la sagoma. Evitare a capo forzati che su altre larghezze creano righe rotte.
Come ricrearla: in CSS, `text-wrap: balance` sui titoli (righe di lunghezza simile) e `text-wrap: pretty` sui paragrafi (evita la parola sola in fondo). Dove serve un a capo preciso, uno spazio unificatore tra le ultime due parole (`&nbsp;`) le tiene insieme.
```css
h1, h2, .titolo-card { text-wrap: balance; }
p, .sottotitolo { text-wrap: pretty; }
```
Benessere Zen: **tenere** come regola di controllo tipografico, senza riscrivere i testi di Simona: se una frase va cambiata, passa dal Copywriter e da Michael.
Don't Mind the Gap: **tenere** per titoli e sottotitoli delle pagine pubbliche, senza cambiare i testi già approvati.

---

## 18/12/2026: scrape retroattivo X — Batch 1 esteso

Estensione del Batch 1: gli stessi 4 profili X portati a circa 100 post storici ciascuno, ripartendo dai cursori `until_id` salvati. Lettura con il connettore pubblico di X, senza login. Le voci precedenti e le note di compatibilità restano come sono.

### Soglia di pochi pixel prima che parta il trascinamento
Categoria: fisica del movimento.
Fonte: Rauno Freiberg (@raunofreiberg), 15/05/2025, hook `useDrag()` fatto a mano per Next.js Dev Tools, https://x.com/raunofreiberg/status/1923056929389019314
Cosa mostra: il post spiega che la maggior parte delle interazioni di trascinamento non parte subito, ma aspetta che il dito o il puntatore si sia spostato di qualche pixel. Nel video un piccolo pannello si trascina e, al rilascio, si aggancia all'angolo più vicino tenendo conto della velocità del lancio.
Perché funziona: un tocco o un clic non è mai perfettamente fermo: il dito trema di uno o due pixel. Se il trascinamento partisse al primo movimento, ogni tocco rischierebbe di spostare l'elemento e il tocco stesso andrebbe perso. Una piccola soglia separa le due intenzioni: poco movimento vuol dire «tocco», movimento chiaro vuol dire «trascino».
Quando usarla: elementi che si possono sia toccare sia trascinare (pannelli flottanti, card riordinabili, maniglie, cursori), dove un tocco deve restare un tocco.
Quando evitarla: soglie troppo alte (oltre 10 px circa) fanno sembrare l'elemento lento a rispondere. Su elementi che si trascinano soltanto, senza azione al tocco, la soglia può essere più bassa.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/soglia-prima-del-trascinamento.html`. Al `pointerdown` si salva il punto di partenza; in `pointermove` il trascinamento inizia solo quando la distanza supera 6 px. Al rilascio, la posizione viene proiettata nella direzione della velocità e agganciata all'angolo più vicino, con una transizione di `transform`. `touch-action: none` evita che il dito faccia scorrere la pagina. Sintassi controllata, senza giro di screenshot.
```js
const SOGLIA = 6; // px
if (!trascinando && Math.hypot(e.clientX - inizio.x, e.clientY - inizio.y) < SOGLIA) return;
trascinando = true;
```
Benessere Zen: **solo se serve**, per eventuali elementi trascinabili su mobile. Non cambia i gesti già approvati.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Pausa breve dopo la scelta, prima che l'elemento sparisca
Categoria: tempo e frequenza.
Fonte: Rauno Freiberg (@raunofreiberg), 18/03/2026, https://x.com/raunofreiberg/status/2034239871624093851
Cosa mostra: il post nota che il menu del tasto destro di macOS, dopo che si sceglie una voce, non sparisce subito: resta visibile un attimo in più. Secondo Rauno il cervello a volte ha bisogno di quei 200-400 ms di pausa per registrare cosa è appena successo sullo schermo. Il video mostra un altro esempio su cui stava lavorando.
Perché funziona: se dopo un clic tutto sparisce nello stesso istante, la persona non fa in tempo a vedere cosa ha scelto e resta il dubbio «ha funzionato?». Una breve pausa con la voce scelta ancora visibile, magari evidenziata, rende chiara la scelta prima del cambio di schermata.
Quando usarla: menu, liste di opzioni, scelte in un quiz o in un modulo a passi, dove dopo la scelta si chiude o si passa oltre.
Quando evitarla: azioni ripetute molte volte, dove anche 200 ms in più a ogni clic diventano lenti e fastidiosi. Non superare circa 400 ms, altrimenti sembra un blocco.
Come ricrearla: dopo il clic si mostra subito lo stato scelto, si aspetta un tempo breve e solo dopo si chiude il menu o si passa al passo successivo.
```js
voce.addEventListener('click', () => {
  voce.classList.add('scelta');          // feedback immediato
  setTimeout(() => chiudiMenu(), 250);   // pausa di 200-400 ms
});
```
```css
.voce.scelta { background: #e8eefc; }
```
Benessere Zen: **solo se serve**, per esempio nei ventagli di carte o nelle scelte a passi, senza rallentare l'aggiunta al carrello.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Avviso che non scade mentre la scheda è nascosta
Categoria: tempo e frequenza.
Fonte: Emil Kowalski (@emilkowalski), 31/08/2026, dettaglio di Sonner, https://x.com/emilkowalski/status/2094386675384230109
Cosa mostra: un avviso temporaneo (toast) di solito sparisce dopo 4 secondi, a meno che non ci si passi sopra con il mouse. Ma se l'avviso compare proprio mentre la persona è passata a un'altra scheda del browser, i 4 secondi passano e lei non lo vede mai. Sonner usa un controllo che capisce se la scheda è nascosta e in quel caso mette in pausa il conteggio, riprendendolo al ritorno.
Perché funziona: un messaggio che scompare prima di essere letto non serve a niente. Fermare il tempo quando la pagina non è visibile garantisce che l'avviso abbia davvero i suoi secondi davanti agli occhi di chi lo deve leggere.
Quando usarla: conferme e avvisi temporanei (ordine salvato, prodotto aggiunto, copia riuscita, errore recuperabile), soprattutto se contengono informazioni utili o un'azione come «Annulla».
Quando evitarla: messaggi puramente decorativi o già ripetuti altrove nella pagina. Non tenere un avviso aperto per sempre: al ritorno deve comunque chiudersi dopo il tempo rimasto.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/avviso-in-pausa-scheda-nascosta.html`. Il conteggio salva il tempo rimasto; l'evento `visibilitychange` lo ferma quando `document.hidden` è vero e lo fa ripartire al ritorno. Si ferma anche con il mouse sopra o con il fuoco da tastiera. Una barra sottile mostra il tempo che passa e si ferma insieme al conteggio. Sintassi controllata, senza giro di screenshot.
```js
document.addEventListener('visibilitychange', () => {
  if (document.hidden) fermaConteggio();  // salva il tempo rimasto
  else avviaConteggio();                 // riprende da dove era
});
```
Benessere Zen: **tenere** come dettaglio per conferme temporanee, se presenti.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Cifre a larghezza fissa per numeri che cambiano
Categoria: gerarchia e attenzione.
Fonte: Jakub Krehel (@jakubkrehel), 23/03/2026, consiglio dalla skill make-interfaces-feel-better, https://x.com/jakubkrehel/status/2036121807988703366
Cosa mostra: in molti caratteri le cifre hanno larghezze diverse (l'«1» è più stretto del «8»). Quando un numero si aggiorna, per esempio un prezzo, un contatore o un timer, la sua larghezza cambia e ciò che sta accanto si sposta. Con `font-variant-numeric: tabular-nums` tutte le cifre diventano larghe uguali. Jakub avverte che alcuni caratteri cambiano l'aspetto delle cifre quando si usa questa proprietà.
Perché funziona: un numero che «balla» mentre cambia attira l'attenzione nel modo sbagliato e fa sembrare l'interfaccia instabile. Con cifre di larghezza uguale cambia solo il valore, e il resto resta fermo. Nelle tabelle, inoltre, le cifre si incolonnano e si confrontano più facilmente.
Quando usarla: prezzi che cambiano con la quantità, contatori del carrello, timer, conti alla rovescia, statistiche che si aggiornano, colonne di numeri.
Quando evitarla: numeri fermi dentro un testo normale, dove le cifre proporzionali si leggono in modo più naturale. Controllare sempre che il carattere usato supporti le cifre tabulari.
Come ricrearla:
```css
.prezzo, .contatore, .timer, td.numero {
  font-variant-numeric: tabular-nums;
}
```
Benessere Zen: **tenere** per prezzi e quantità che cambiano (per esempio il selettore quantità del carrello), senza cambiare il carattere del brand.
Don't Mind the Gap: **tenere** per eventuali timer o punteggi negli esercizi, senza cambiare le regole già approvate.

### Ombra sottile al posto del bordo
Categoria: profondità.
Fonte: Jakub Krehel (@jakubkrehel), 13/04/2026, https://x.com/jakubkrehel/status/2043714993921708515
Cosa mostra: card, bottoni e riquadri con un bordo grigio pieno sembrano piatti e un po' duri. Sostituendo il bordo con un'ombra composta da tre strati molto leggeri (un contorno da 1 px quasi trasparente più due ombre morbide sotto), l'elemento si stacca dallo sfondo con più profondità. Il post riporta il valore usato: `0 0 0 1px rgba(0,0,0,.06), 0 1px 2px -1px rgba(0,0,0,.06), 0 2px 4px rgba(0,0,0,.04)`.
Perché funziona: un bordo pieno disegna una linea netta uguale su tutti i lati; un'ombra leggera, più presente sotto, imita il modo in cui gli oggetti reali si appoggiano su una superficie. L'occhio percepisce profondità senza che nulla sembri «decorato».
Quando usarla: card prodotto, riquadri, menu a comparsa, campi e bottoni secondari su sfondi chiari, quando si vuole un aspetto curato ma sobrio.
Quando evitarla: se il contorno serve a far riconoscere un elemento interattivo a chi vede poco contrasto (vedi «Contrasto sufficiente anche sugli elementi non testuali»): un'ombra al 6% di nero è troppo tenue per quel ruolo. Su sfondi scuri servono valori diversi. Non sommare ombre pesanti.
Come ricrearla:
```css
.card {
  border: 0;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.06),
    0 1px 2px -1px rgba(0, 0, 0, 0.06),
    0 2px 4px 0 rgba(0, 0, 0, 0.04);
}
```
Benessere Zen: **solo se serve**. Può dare profondità alle card, ma va valutato con l'estetica esoterica scelta da Simona e senza indebolire i contorni dei controlli.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Durata dell'animazione in base a dimensione e distanza
Categoria: tempo e frequenza.
Fonte: Emil Kowalski (@emilkowalski), 09/10/2026, https://x.com/emilkowalski/status/2108531407786242389
Cosa mostra: nel video una mano grande si muove molto più lentamente dei piccoli cursori a sinistra, perché sembra più pesante. Emil ne ricava una regola: più un elemento animato è grande, più lentamente dovrebbe muoversi; e più strada deve fare, più lunga dovrebbe essere l'animazione.
Perché funziona: nel mondo reale gli oggetti grandi e pesanti accelerano e si fermano più piano, e un tragitto lungo richiede più tempo. Un pannello grande che scatta alla stessa velocità di una piccola icona sembra innaturale; un'icona piccola con un movimento lento sembra pigra.
Quando usarla: per scegliere la durata di ogni animazione: breve per icone, spunte e piccoli cambi di stato; più lunga per pannelli, cassetti, fogli dal basso e spostamenti su grandi distanze.
Quando evitarla: non allungare oltre i tempi già fissati per le interazioni frequenti (sotto i 300 ms per la maggior parte degli elementi piccoli, entro 400 ms per i pannelli grandi). La regola serve a graduare, non a rallentare tutto.
Come ricrearla: durate diverse per dimensione, con la stessa curva.
```css
.icona, .spunta { transition: transform 150ms ease-out, opacity 150ms ease-out; }
.menu, .toast    { transition: transform 220ms ease-out, opacity 220ms ease-out; }
.pannello, .foglio { transition: transform 350ms ease-out, opacity 350ms ease-out; }
```
Benessere Zen: **tenere** come criterio per scegliere le durate, restando dentro `--bz-dur-ui` 250 ms e `--bz-dur-large` 400 ms.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Conservare le parti riconoscibili quando si ridisegnano i moduli
Categoria: bersagli e numero di scelte.
Fonte: Adham Dannaway (@AdhamDannaway), 28/10/2026, «UI design tip - Keep iconic elements when changing form styles», https://x.com/AdhamDannaway/status/2115449507315843534
Cosa mostra: due opzioni di un sondaggio, «Happy» e «Sad», disegnate come grandi riquadri con una faccina a destra. In alto (X rossa) non c'è nessun cerchio: non si capisce se si può scegliere una sola risposta o tutte e due, e il riquadro sembra un link. In basso (spunta verde) ogni riquadro ha a sinistra il classico cerchio del bottone di scelta, pieno su «Happy»: si capisce subito che è una scelta singola.
Perché funziona: le persone riconoscono i controlli da segnali imparati con l'uso: il cerchio per «una sola scelta», il quadratino per «più scelte». Se il restyling li toglie per fare più pulizia, il controllo perde il suo significato e la persona deve provare per capire cosa succede.
Quando usarla: ogni volta che si personalizza l'aspetto di bottoni di scelta, caselle, interruttori o menu a tendina.
Quando evitarla: non è un invito a usare lo stile predefinito del browser in tutto: si può cambiare colore, dimensione e forma del riquadro, purché il segnale riconoscibile resti. Il segnale non va sostituito solo dal colore.
Come ricrearla: il riquadro è una `label` cliccabile che contiene il vero `input type="radio"`, lasciato visibile.
```html
<label class="opzione">
  <input type="radio" name="umore" value="felice">
  <span>Happy<small>Satisfied with service</small></span>
</label>
```
```css
.opzione { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 8px 14px;
           border-radius: 10px; cursor: pointer; }
.opzione input { width: 20px; height: 20px; accent-color: #2f5bea; }
.opzione:has(input:checked) { outline: 2px solid #2f5bea; }
```
Benessere Zen: **tenere** come regola di controllo per moduli e filtri, senza cambiare lo stile approvato.
Don't Mind the Gap: **tenere** per gli esercizi con domande a scelta, dove deve essere chiaro se la risposta è una sola o più di una.

### Contrasto sufficiente anche sugli elementi non testuali
Categoria: gerarchia e attenzione.
Fonte: Adham Dannaway (@AdhamDannaway), 15/10/2026, «UI design tip: Don't forget contrast on non-text elements», https://x.com/AdhamDannaway/status/2110863165403844994
Cosa mostra: in alto una stella gialla senza contorno su fondo chiaro (X rossa) e la stessa stella con un bordo più scuro (spunta verde). Sotto, cinque stelle di valutazione giallo chiaro quasi invisibili accanto a «5.0» e «223 reviews» (X rossa), e le stesse stelle con il contorno più scuro (spunta verde), finalmente leggibili.
Perché funziona: di solito si controlla il contrasto del testo, ma anche icone, bordi dei campi, stelle e indicatori devono staccarsi dallo sfondo. La soglia di riferimento è un rapporto di 3:1. Se manca, molte persone semplicemente non vedono l'elemento o non capiscono che si può usare.
Quando usarla: stelle di valutazione, bordi dei campi dei moduli, icone che fanno da bottone, indicatori di stato, barre di avanzamento, su sfondi chiari o colorati.
Quando evitarla: elementi puramente decorativi, che non portano informazione né si possono usare. Non scurire tutto fino a rendere la pagina pesante: basta il contorno dell'elemento che conta.
Come ricrearla: un contorno più scuro dello stesso colore, oppure un bordo del campo abbastanza scuro.
```css
.stella { fill: #f5c518; stroke: #8a6d00; stroke-width: 1.5; } /* contorno almeno 3:1 sullo sfondo */
.campo  { border: 1px solid #767676; }                       /* circa 4.5:1 su bianco */
```
Benessere Zen: **tenere** come controllo di contrasto su icone, stelle e bordi dei campi, senza cambiare la palette approvata.
Don't Mind the Gap: **tenere** per icone e campi delle pagine pubbliche e dei materiali digitali.

### Ricerca nella pagina che apre le sezioni chiuse
Categoria: gerarchia e attenzione.
Fonte: Emil Kowalski (@emilkowalski), 28/07/2026, dettaglio della documentazione di Linear, https://x.com/emilkowalski/status/2082139278948155451
Cosa mostra: nella documentazione di Linear le domande frequenti sono chiuse a fisarmonica. Quando si cerca una parola con la ricerca nella pagina, la ricerca guarda anche dentro le risposte chiuse e apre quelle che contengono la parola cercata, così il risultato si vede subito.
Perché funziona: la ricerca del browser (Ctrl+F o Cmd+F) di solito non trova il testo dentro sezioni chiuse, e la persona pensa che quella risposta non ci sia. Una ricerca che apre da sola la sezione giusta porta direttamente alla risposta, senza dover aprire una voce alla volta.
Quando usarla: pagine di domande frequenti, documentazione, elenchi lunghi divisi in sezioni richiudibili, pagine di aiuto di un negozio.
Quando evitarla: con poche voci tutte già visibili. Se si aggiunge un campo di ricerca proprio, deve essere chiaro e non sostituire la possibilità di aprire le sezioni a mano.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/ricerca-che-apre-sezioni-chiuse.html`. Un campo di ricerca filtra le voci `<details>`: quelle che contengono il testo (anche nella risposta, ignorando maiuscole e accenti) restano visibili e si aprono, con la parola evidenziata; le altre si nascondono. Svuotando il campo, ogni voce torna com'era prima. Il numero di risultati è annunciato in `role="status"`. Sintassi controllata, senza giro di screenshot.
Benessere Zen: **solo se serve**, per una pagina di domande frequenti lunga.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

## 18/12/2026: scrape retroattivo X — Batch 2 (@steveschoger, @benjitaylor, @LukeW, @NNgroup)

Secondo batch dello scrape retroattivo: circa 100 post storici originali (senza risposte e repost) per ciascuno dei 4 profili, ripartendo dal post più vecchio già letto nel primo giro su X del 18/12/2026. Lettura con il connettore pubblico di X, senza login. Le voci precedenti e le note di compatibilità restano come sono.

### Lettere leggermente più strette nei titoli grandi
Categoria: gerarchia e attenzione.
Fonte: Steve Schoger (@steveschoger), 07/05/2025, https://x.com/steveschoger/status/1920215764218282064
Cosa mostra: due volte la pagina prezzi di Transistor con il titolo grande «Podcast hosting pricing». A sinistra (pollice in giù) il titolo ha spaziatura normale tra le lettere (`letter-spacing: 0`) e sembra un po' allargato. A destra (pollice in su) le lettere sono leggermente avvicinate (`letter-spacing: -0.05em`): il titolo appare più compatto e curato. Il testo scrive che la spaziatura tra le lettere dei titoli è uno dei dettagli che gli sviluppatori dimenticano più spesso quando realizzano un design.
Perché funziona: i caratteri sono disegnati per il testo normale. Quando si ingrandiscono molto, gli spazi tra le lettere crescono con loro e il titolo sembra «sparso». Stringerli un poco rende la parola più unita, come un blocco unico, e dà un aspetto più professionale.
Quando usarla: titoli grandi (hero, titoli di pagina, prezzi in evidenza), di solito da circa 24–32 px in su.
Quando evitarla: testo normale, didascalie e testi piccoli, dove stringere peggiora la leggibilità. Anche sui titoli in maiuscolo, che invece di solito vogliono lettere più distanziate. Non stringere tanto da far toccare le lettere.
Come ricrearla:
```css
h1, h2, .titolo-grande { letter-spacing: -0.02em; }   /* titoli medi */
.hero h1 { letter-spacing: -0.04em; }                 /* titoli molto grandi */
.etichetta-maiuscola { letter-spacing: 0.06em; text-transform: uppercase; }
```
Benessere Zen: **solo se serve**. È un ritocco tipografico: va provato sui titoli con i caratteri già approvati, senza cambiare la tipografia scelta.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Interlinea più ampia nei testi lunghi
Categoria: gerarchia e attenzione.
Fonte: Steve Schoger (@steveschoger), 08/05/2025, https://x.com/steveschoger/status/1920570328553496864
Cosa mostra: lo stesso paragrafo ripetuto tre volte. A sinistra con `line-height: 1.5em` («circa 2016», pollice in giù), al centro con `1.75em` («circa 2022»), a destra con `2em` («2025», pollice in su). Da sinistra a destra le righe si allontanano e il testo diventa più arioso. Il testo dice che con gli anni la sua interlinea predefinita è cresciuta da circa 1,5 a circa 2.
Perché funziona: quando una riga finisce, l'occhio deve trovare l'inizio della riga successiva. Se le righe sono troppo vicine è facile saltarne una o rileggere la stessa. Più spazio tra le righe rende il ritorno a capo più sicuro e il testo meno faticoso, soprattutto nelle righe lunghe.
Quando usarla: paragrafi lunghi, articoli, descrizioni prodotto, pagine di testo su desktop dove le righe sono larghe.
Quando evitarla: titoli su più righe, bottoni, etichette e testi brevi, dove un'interlinea grande crea buchi e allunga la pagina. Su mobile, con righe corte, di solito basta 1,5–1,6. Il valore 2 è una preferenza personale dell'autore: non è una regola fissa.
Come ricrearla:
```css
body { line-height: 1.6; }
.articolo p { line-height: 1.7; }      /* testi lunghi */
h1, h2, h3 { line-height: 1.15; }     /* i titoli restano compatti */
```
Benessere Zen: **solo se serve**, come controllo di leggibilità sui testi lunghi, senza cambiare la tipografia approvata.
Don't Mind the Gap: vale come bagaglio generale, utile per materiali di lettura lunghi, senza cambiare le regole già approvate della scuola.

### Testo leggibile sopra le foto
Categoria: gerarchia e attenzione.
Fonte: Nielsen Norman Group (@NNgroup), 16/02/2026, articolo «Ensure High Contrast for Text Over Images», https://x.com/NNgroup/status/2023467440970088929
Cosa mostra: una foto di sfondo con grandi lettere rosa «TEXT». In alto a sinistra una zona più chiara e carica di dettagli è segnata con «2.00 : 1»: lì un testo bianco si leggerebbe male. In basso a destra una zona scura è segnata con «9.00 : 1»: lì il testo stacca nettamente. Il post dice che una bella immagine principale non serve a niente se il testo sopra è invisibile.
Perché funziona: una foto non ha un colore solo: ha zone chiare, scure e piene di dettagli. Un testo che si legge bene su una parte può sparire su un'altra. Se il contrasto è basso, le persone devono sforzarsi o saltano il testo. La soglia di riferimento è 4,5:1 per il testo normale e 3:1 per il testo grande.
Quando usarla: immagini principali con titolo sopra, banner promozionali, card con foto e testo sovrapposto, copertine.
Quando evitarla: non scurire tanto la foto da rovinarla se il testo può stare accanto o sotto l'immagine. Controllare sempre il caso peggiore, cioè la foto più chiara o più movimentata che potrà essere usata.
Come ricrearla: un velo scuro sfumato dietro il testo, oppure una fascia semitrasparente. Per un testo scuro su foto chiara si usa un velo chiaro.
```css
.hero { position: relative; background: url(foto.jpg) center / cover; }
.hero::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,0) 60%);
}
.hero .testo { position: relative; z-index: 1; color: #fff; }
```
Benessere Zen: **tenere** come controllo di contrasto quando un testo sta sopra una foto, senza cambiare le immagini e la palette approvate.
Don't Mind the Gap: **tenere** per copertine e immagini con testo nei materiali digitali.

### Vicinanza: ciò che è vicino sembra collegato
Categoria: gerarchia e attenzione.
Fonte: Nielsen Norman Group (@NNgroup), 31/10/2025, articolo «Proximity Principle in Visual Design», https://x.com/NNgroup/status/1984298594589946200
Cosa mostra: il post è accompagnato dalla copertina dell'articolo (forme circolari, senza esempio). Il testo dice che lo spazio tra gli elementi racconta una storia: vicinanza significa collegamento, distanza significa separazione. L'articolo spiega che gli elementi vicini vengono percepiti come un gruppo, e che la vicinanza può essere più forte di altri segnali come lo stesso colore o la stessa forma. Negli esempi, un modulo lungo diviso in gruppi sembra più facile, e l'etichetta sopra un campo deve stare più vicina al suo campo che al campo precedente.
Perché funziona: prima ancora di leggere, l'occhio raggruppa ciò che sta vicino. Se lo spazio tra un'etichetta e il suo campo è uguale a quello verso il campo successivo, non si capisce a quale campo appartiene. Se lo spazio dentro un gruppo è minore di quello tra gruppi, la pagina si legge a blocchi, con meno fatica.
Quando usarla: moduli (etichetta vicina al suo campo, più spazio tra un campo e il successivo), titoli vicini al testo che introducono, card, filtri, gruppi di bottoni, prezzi e varianti di un prodotto.
Quando evitarla: non togliere spazio fino ad ammucchiare tutto: servono respiro e bersagli abbastanza grandi da toccare. Se lo spazio non basta a separare i gruppi, si possono aggiungere riquadri o linee sottili.
Come ricrearla:
```css
.campo { display: grid; gap: 4px; margin-bottom: 20px; }  /* etichetta vicina al suo campo */
.sezione + .sezione { margin-top: 40px; }                 /* più spazio tra gruppi diversi */
h2 { margin: 40px 0 8px; }                                 /* titolo vicino al suo testo */
```
Benessere Zen: **tenere** come regola di controllo su spaziature di moduli, card e sezioni, senza cambiare il layout approvato.
Don't Mind the Gap: **tenere** per moduli e materiali con più sezioni.

### Etichetta e aiuto fuori dal campo, non nel testo segnaposto
Categoria: bersagli e numero di scelte.
Fonte: Nielsen Norman Group (@NNgroup), 27/08/2025, articolo «Few Guesses, More Success: 4 Principles to Reduce Cognitive Load in Forms», https://x.com/NNgroup/status/1960786131416387942
Cosa mostra: il post non ha immagine. Dice che l'abbandono dei moduli non dipende sempre da dati mancanti, ma dal carico mentale: le persone sprecano energie a decifrare etichette poco chiare invece di inserire le informazioni. L'articolo consiglia tra l'altro di non usare il testo segnaposto (quello grigio dentro il campo) come etichetta: sparisce appena si inizia a scrivere, è spesso grigio chiaro e poco leggibile, e può essere scambiato per un valore già inserito. Consiglia anche di dare al campo una lunghezza simile a quella della risposta attesa (corto per un CAP, lungo per un indirizzo).
Perché funziona: se l'etichetta sparisce mentre si scrive, la persona deve ricordare a memoria cosa andava in quel campo, e quando ricontrolla il modulo non sa più cosa contiene ogni campo. Un'etichetta sempre visibile sopra il campo toglie questo sforzo e riduce errori e abbandoni.
Quando usarla: tutti i moduli: contatti, iscrizione, checkout, indirizzi, moduli di richiesta.
Quando evitarla: un segnaposto breve può restare come esempio di formato (per esempio «es. 20121») solo se l'etichetta vera resta visibile fuori dal campo.
Come ricrearla:
```html
<label for="cap">CAP</label>
<input id="cap" name="cap" inputmode="numeric" autocomplete="postal-code" aria-describedby="cap-aiuto">
<p id="cap-aiuto" class="aiuto">5 cifre, per esempio 20121</p>
```
```css
.campo-cap { max-width: 8em; }   /* campo corto per una risposta corta */
.aiuto { font-size: .875rem; color: #4a4a4a; }
```
Benessere Zen: **tenere** per moduli e checkout, senza cambiare lo stile approvato dei campi.
Don't Mind the Gap: **tenere** per i moduli di contatto e iscrizione del sito.

### Errore accanto al campo, solo dopo che la persona lo ha lasciato
Categoria: feedback e conferma.
Fonte: Nielsen Norman Group (@NNgroup), 27/08/2025, stesso articolo sui 4 principi per ridurre il carico mentale nei moduli, https://x.com/NNgroup/status/1960786131416387942
Cosa mostra: nell'articolo, un messaggio di errore mostrato solo in cima alla pagina, lontano dal campo «Promo Code», costringe a ricercare il campo (esempio negativo). Al contrario, quando un nome utente è già preso, il messaggio accanto al campo propone alternative disponibili. L'articolo dice di non mostrare l'errore appena si entra nel campo o si inizia a scrivere, ma di aspettare che la persona abbia finito e sia passata al campo successivo, e di mettere il messaggio vicino al campo.
Perché funziona: un errore che compare mentre si sta ancora scrivendo sembra un rimprovero e interrompe. Un errore lontano dal campo costringe a tenere a mente il messaggio e a cercare dove applicarlo. Vicino al campo e al momento giusto, dice subito cosa correggere e dove.
Quando usarla: moduli con controlli di formato (email, CAP, password, codici sconto), checkout, registrazione.
Quando evitarla: il controllo in tempo reale va bene solo quando aiuta davvero, per esempio una lista di requisiti della password che si spuntano mentre si scrive. Il messaggio non deve affidarsi solo al colore: serve un testo chiaro.
Come ricrearla:
```html
<label for="email">Email</label>
<input id="email" type="email" aria-describedby="email-errore">
<p id="email-errore" class="errore" hidden>Controlla l'email: manca la @.</p>
```
```js
const campo = document.getElementById("email");
const errore = document.getElementById("email-errore");
campo.addEventListener("blur", () => {           // solo quando si lascia il campo
  const ok = campo.value === "" || campo.validity.valid;
  errore.hidden = ok;
  campo.setAttribute("aria-invalid", String(!ok));
});
campo.addEventListener("input", () => {          // mentre corregge, l'errore sparisce
  if (campo.validity.valid) { errore.hidden = true; campo.removeAttribute("aria-invalid"); }
});
```
```css
.errore { color: #a3161b; margin: 4px 0 0; }
[aria-invalid="true"] { border-color: #a3161b; }
```
Benessere Zen: **tenere**, si collega alla scossa sull'errore di un campo già tenuta il 16/12: il movimento accompagna il messaggio, che resta accanto al campo.
Don't Mind the Gap: **tenere** per i moduli del sito.

### Suggerimenti informativi che non nascondono l'essenziale
Categoria: gerarchia e attenzione.
Fonte: Nielsen Norman Group (@NNgroup), 10/02/2026, articolo «Why So Many Info Tips Are Bad (and How to Make Them Better)», https://x.com/NNgroup/status/2021244028797243673
Cosa mostra: il post non ha immagine. Dice che i suggerimenti informativi (le piccole icone «i» o «?» che aprono un messaggio) devono chiarire, non compensare: se servono a nascondere contenuti essenziali, a rimediare a etichette sbagliate o a scaricare muri di testo, non sono un aiuto ma un cerotto. L'articolo aggiunge che la maggior parte delle persone non aprirà mai il suggerimento, e mostra casi negativi: un suggerimento che ripete l'etichetta, uno che contiene pubblicità, e uno che apre una finestra modale o una nuova pagina.
Perché funziona: un'informazione nascosta dietro un'icona viene vista solo da chi è già confuso e decide di cercarla. Se è un'informazione che serve a tutti (un limite, una regola, il formato richiesto), nasconderla fa sbagliare chi non la apre. Il suggerimento funziona solo per dettagli facoltativi, brevi e legati all'elemento vicino.
Quando usarla: spiegare un termine tecnico, dire perché si chiede un dato, rassicurare sull'uso dei dati, aiutare a trovare un codice.
Quando evitarla: per istruzioni necessarie, limiti dei campi, condizioni e avvisi legali, che vanno scritti in chiaro. Mai per ripetere l'etichetta o per messaggi promozionali. Non aprire finestre modali o nuove pagine da un'icona che promette un piccolo aiuto.
Come ricrearla: l'informazione essenziale sta sotto il campo; il suggerimento resta per il dettaglio facoltativo e si apre anche al tocco.
```html
<label for="pwd">Password</label>
<input id="pwd" type="password" aria-describedby="pwd-regole">
<p id="pwd-regole" class="aiuto">Almeno 8 caratteri, con un numero.</p>

<label for="cf">Codice fiscale
  <button type="button" class="info" aria-expanded="false" aria-controls="cf-aiuto" aria-label="Dove trovo il codice fiscale">i</button>
</label>
<p id="cf-aiuto" hidden>Lo trovi sulla tessera sanitaria, sul retro.</p>
```
```js
document.querySelectorAll(".info").forEach(b => b.addEventListener("click", () => {
  const aperto = b.getAttribute("aria-expanded") === "true";
  b.setAttribute("aria-expanded", String(!aperto));
  document.getElementById(b.getAttribute("aria-controls")).hidden = aperto;
}));
```
Benessere Zen: **tenere** come regola per moduli e schede prodotto: le informazioni utili restano visibili, senza cambiare il layout approvato.
Don't Mind the Gap: **tenere** per moduli e pagine di iscrizione.

### Anteprima di come apparirà agli altri prima di salvare
Categoria: feedback e conferma.
Fonte: Benji Taylor (@benjitaylor), 30/10/2026, anteprima del profilo su X web, video di 18 s, https://x.com/benjitaylor/status/2116227521645588644
Cosa mostra: il post presenta un miglioramento della nuova versione web di X: vedere come apparirà il proprio profilo agli altri prima di premere salva. Così si controlla il risultato prima di renderlo pubblico. (Il video non è stato guardato fotogramma per fotogramma: la tecnica è presa dal testo del post.)
Perché funziona: mentre si modifica, si vede il modulo, non il risultato. Un'anteprima mostra il risultato come lo vedranno gli altri, e permette di accorgersi di errori, testi tagliati o foto sbagliate prima di pubblicare, senza dover salvare e poi andare a controllare.
Quando usarla: modifica di profili, pagine pubbliche, schede prodotto, messaggi o email prima dell'invio, impostazioni che cambiano l'aspetto di qualcosa visto da altri.
Quando evitarla: per modifiche piccole e facili da annullare, dove un passaggio in più rallenta. L'anteprima deve essere fedele alla vista reale, altrimenti inganna.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/anteprima-prima-di-salvare.html`. Due schede, «Modifica» e «Anteprima»: passando ad Anteprima si mostrano i valori attuali del modulo come li vedrebbero gli altri, senza salvarli. Le schede usano `role="tab"` e `aria-selected`. Sintassi HTML e JS controllata, senza giro di screenshot.
Benessere Zen: **solo se serve**, per esempio in un pannello di gestione prima di pubblicare una scheda prodotto.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Scheda rapida dal basso senza lasciare la pagina
Categoria: origine e continuità.
Fonte: Benji Taylor (@benjitaylor), 09/08/2026, «mini-profile trays» su mobile, https://x.com/benjitaylor/status/2086543562758303893
Cosa mostra: una scheda che sale dal basso sopra il contenuto, con immagine di copertina, foto, nome, descrizione, luogo, numero di seguiti e follower, e due bottoni: «Go to Profile» e «Follow». Il post spiega che serve ad avere una panoramica veloce di un account senza interrompere quello che si sta facendo.
Perché funziona: aprire una pagina intera per controllare un dettaglio fa perdere il punto in cui si era. Una scheda rapida mostra solo le informazioni essenziali e le azioni principali, e chiudendola si torna esattamente dov'eri, con lo stesso scorrimento.
Quando usarla: anteprima di un autore, di un prodotto in un elenco, di un punto vendita, di un ordine; quando serve decidere in fretta se approfondire o agire.
Quando evitarla: se le informazioni necessarie sono molte, serve la pagina completa. Non usarla per passaggi obbligati di un acquisto. Deve potersi chiudere facilmente (bottone, tocco fuori, tasto Esc) e il fuoco deve tornare all'elemento di partenza.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/scheda-rapida-senza-lasciare-la-pagina.html`. Un `<dialog>` ancorato in basso si apre con `showModal()` toccando il nome in un elenco; mostra nome, descrizione, link alla pagina completa e «Chiudi». Si chiude con il bottone, toccando il fondo scuro o con Esc, e alla chiusura il fuoco torna al nome toccato. L'ingresso usa solo transform e opacity ed è spento con movimento ridotto. Sintassi HTML e JS controllata, senza giro di screenshot.
Benessere Zen: **solo se serve**, per esempio un'anteprima rapida di prodotto da un elenco, se il problema lo chiede.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

## 18/12/2026: scrape retroattivo X — Batch 3 (@argyleink, @brian_lovin, @JonYablonski, @adamwathan)

Terzo batch dello scrape retroattivo: circa 85–100 post storici originali (senza risposte e repost) per ciascuno dei 4 profili. Per @JonYablonski e @adamwathan si riparte dal post più vecchio già letto nel primo giro su X del 18/12/2026; @argyleink e @brian_lovin non erano mai stati letti, quindi si parte dai post più recenti. Lettura con il connettore pubblico di X, senza login. Le voci precedenti e le note di compatibilità restano come sono.

### Area di testo che cresce senza scatti
Categoria: feedback e conferma.
Fonte: Adam Argyle (@argyleink), 03/10/2026, nota «Transitioning Field Sizing Content With CSS» su nerdy.dev, video, https://x.com/argyleink/status/2106177757843800320
Cosa mostra: un'area di testo per messaggi che si allarga da sola quando si scrive una riga in più. Invece di saltare di colpo alla nuova altezza, il riquadro cresce in modo morbido in circa 0,2 s. Il trucco: l'area di testo resta trasparente e cambia altezza subito grazie a `field-sizing: content`; dietro c'è un riquadro decorativo agganciato a lei con il posizionamento ad ancora (`anchor()`, `anchor-size()`), ed è questo riquadro a essere animato.
Perché funziona: `field-sizing: content` toglie il vecchio trucco in JavaScript che misurava il testo, ma il cambio di altezza è istantaneo e a ogni nuova riga si vede un piccolo scatto, che sposta anche ciò che sta sotto. Animare uno sfondo che segue l'ancora rende il cambio continuo, così l'occhio segue il riquadro invece di doverlo ritrovare.
Quando usarla: campi per messaggi, commenti, recensioni, note e moduli di contatto dove il testo può essere di una riga o di molte.
Quando evitarla: campi brevi a riga singola. Serve il supporto di `field-sizing` e del posizionamento ad ancora (browser recenti): prevedere un campo normale ad altezza fissa per gli altri. Il riquadro dietro non deve coprire testo o cursore.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/area-di-testo-che-cresce-senza-scatti.html`. L'area di testo ha `field-sizing: content` e `anchor-name: --messaggio`; lo sfondo `.sfondo` è posizionato in assoluto con `position-anchor: --messaggio`, prende misure dall'ancora e ha `transition: height .2s ease-in-out`. Con movimento ridotto la transizione si spegne; senza supporto il campo torna normale. Codice preso dal CodePen dell'autore, collegato dalla nota. Sintassi HTML controllata, senza giro di screenshot.
Benessere Zen: **solo se serve**, per esempio nel modulo contatti o nelle recensioni, senza cambiare lo stile dei campi approvato.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Scheda dal basso agganciata con lo scorrimento nativo
Categoria: fisica del movimento.
Fonte: Adam Argyle (@argyleink), 07/10/2026, segnala il componente «pure-web-bottom-sheet» (schede dal basso con CSS scroll snap), https://x.com/argyleink/status/2107910755194634376
Cosa mostra: il post segnala un componente di scheda che sale dal basso su mobile, mosso dai gesti. La particolarità è che il movimento e i punti di aggancio (per esempio mezza altezza e quasi tutto schermo) non sono calcolati in JavaScript: la scheda sta dentro un contenitore che scorre, e sono lo scorrimento e l'aggancio nativi del browser (`scroll-snap`) a farla seguire il dito e fermarsi al punto giusto quando si rilascia.
Perché funziona: lo scorrimento nativo ha già inerzia, rimbalzo e aggancio curati dal sistema, e risponde al dito senza ritardi. Una scheda costruita così si comporta come quelle delle app del telefono, e resta fluida anche su telefoni lenti. Inoltre lo scorrimento interno del contenuto e quello della scheda si combinano in modo naturale.
Quando usarla: schede dal basso su mobile con più altezze (filtri, dettagli prodotto, carrello rapido), soprattutto quando il contenuto interno è lungo e va fatto scorrere.
Quando evitarla: schede semplici con una sola altezza, dove basta un `<dialog>` che sale dal basso. È una tecnica di costruzione, non un aspetto: l'aspetto resta quello del progetto. Va verificato che chiusura, tasto Esc e lettori di schermo funzionino.
Come ricrearla (schema semplificato, non il codice del componente):
```html
<div class="binario">
  <div class="fermata" data-altezza="chiusa"></div>
  <div class="fermata" data-altezza="meta"></div>
  <section class="scheda">Contenuto della scheda…</section>
</div>
```
```css
.binario { position: fixed; inset: 0; overflow-y: auto; scroll-snap-type: y mandatory; pointer-events: none; }
.fermata { height: 50dvh; scroll-snap-align: start; }   /* spazi che creano i punti di aggancio */
.scheda  { position: sticky; bottom: 0; height: 90dvh; overflow-y: auto; pointer-events: auto;
           border-radius: 16px 16px 0 0; background: #fff; }
```
Il contenitore scorre, la scheda resta incollata in basso e si ferma alle «fermate». Riferimento: https://github.com/viliket/pure-web-bottom-sheet
Benessere Zen: **solo se serve**, per filtri o dettagli su mobile, se il problema lo chiede.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Spostamenti di layout morbidi e interrompibili (FLIP con transizioni CSS)
Categoria: origine e continuità.
Fonte: Adam Argyle (@argyleink), 10/11/2026, nota «PropFLIP» su nerdy.dev, https://x.com/argyleink/status/2120249557649121617
Cosa mostra: una card che cambia posto o dimensione nella pagina (per esempio passa in un'altra cella della griglia o si riordina in un elenco) e ci arriva scivolando invece di saltare. La tecnica FLIP misura la posizione prima e dopo il cambio, mette l'elemento visivamente nella posizione di partenza e poi lo riporta a zero. Qui lo spostamento è affidato a transizioni CSS su quattro variabili registrate con `@property` (spostamento x, spostamento y, scala x, scala y), quindi se l'elemento viene spostato di nuovo a metà strada riparte dalla posizione in cui si trova. Ci sono anche correzioni perché angoli arrotondati e testo non si schiaccino durante la scala.
Perché funziona: animare direttamente posizione e dimensioni costringe il browser a ricalcolare il layout a ogni fotogramma e può essere scattoso. Trasformare l'elemento è leggero. Usare transizioni invece di animazioni rende il movimento interrompibile, e vedere l'elemento viaggiare aiuta a capire dove è finito.
Quando usarla: riordino di elenchi o griglie, card che si espandono, elementi che cambiano posto dopo un filtro, passaggi tra vista elenco e vista griglia.
Quando evitarla: cambi piccoli e frequenti dove il movimento distrae, e pagine dove basta un cambio istantaneo. È una tecnica avanzata: per un solo elemento che si allarga, la voce «Allargare lo stesso elemento» è più semplice. Con movimento ridotto, niente scivolamento.
Come ricrearla (parte centrale della tecnica):
```css
@property --tx { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --ty { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --sx { syntax: "<number>"; inherits: true;  initial-value: 1; }
@property --sy { syntax: "<number>"; inherits: true;  initial-value: 1; }
.flip {
  transform-origin: top left;
  transform: translate(calc(var(--tx) * 1px), calc(var(--ty) * 1px)) scale(var(--sx), var(--sy));
  transition: --tx .4s ease-out, --ty .4s ease-out, --sx .4s ease-out, --sy .4s ease-out;
}
@media (prefers-reduced-motion: reduce) { .flip { transition: none; } }
```
```js
function flip(el, cambiaLayout) {
  const prima = el.getBoundingClientRect();
  el.style.transition = "none";
  cambiaLayout();                                   // il layout cambia subito
  const dopo = el.getBoundingClientRect();
  el.style.setProperty("--tx", prima.left - dopo.left);   // torna visivamente dov'era
  el.style.setProperty("--ty", prima.top - dopo.top);
  el.style.setProperty("--sx", prima.width / dopo.width);
  el.style.setProperty("--sy", prima.height / dopo.height);
  el.offsetHeight;                                  // fissa la posizione di partenza
  el.style.transition = "";
  el.style.setProperty("--tx", 0);                  // e scivola verso la posizione nuova
  el.style.setProperty("--ty", 0);
  el.style.setProperty("--sx", 1);
  el.style.setProperty("--sy", 1);
}
```
Benessere Zen: **solo se serve**, per esempio nel passaggio tra viste di un elenco prodotti, se il problema lo chiede.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Anteprima del contesto di un collegamento
Categoria: gerarchia e attenzione.
Fonte: Brian Lovin (@brian_lovin), 14/09/2026, scheda al passaggio sui «related links» nel lettore di Shiori, video, https://x.com/brian_lovin/status/2099499391014916332
Cosa mostra: nel lettore della sua app di segnalibri c'è una sezione di collegamenti correlati. Passando sopra uno di questi collegamenti compare una piccola scheda che mostra il punto esatto del testo originale in cui quel collegamento era citato, così si capisce in che contesto era stato nominato senza cercarlo nella pagina. (Il video non è stato guardato fotogramma per fotogramma: la tecnica è presa dal testo del post.)
Perché funziona: un elenco di collegamenti dice solo «questo è collegato», non perché. Mostrare la frase in cui il collegamento compariva dà il contesto subito, senza aprire un'altra pagina e senza perdere il punto di lettura. È un aiuto che appare solo quando lo si cerca.
Quando usarla: elenchi di articoli correlati, note a piè di pagina, rimandi tra pagine, glossari, prodotti collegati citati in una descrizione.
Quando evitarla: su mobile non esiste il passaggio del mouse: serve un tocco sul collegamento o un'icona di informazione. Non usarla per informazioni indispensabili, che devono essere visibili. La scheda non deve coprire il testo che si sta leggendo.
Come ricrearla:
```html
<p>Leggi anche <a href="/guida" class="rimando" aria-describedby="ctx-guida">la guida alle taglie</a>.</p>
<span class="contesto" id="ctx-guida" role="tooltip">«…come spiegato nella guida alle taglie, la vestibilità è morbida…»</span>
```
```css
.contesto { position: absolute; max-width: 32ch; padding: 8px 10px; background: #fff; border-radius: 8px;
            box-shadow: 0 4px 16px #0002; opacity: 0; pointer-events: none; transition: opacity .15s; }
.rimando:hover + .contesto, .rimando:focus-visible + .contesto { opacity: 1; }
```
Su mobile si può mostrare la stessa scheda con un tocco su un'icona accanto al collegamento.
Benessere Zen: **solo se serve**, per rimandi tra prodotti o guide, se il problema lo chiede.
Don't Mind the Gap: vale come bagaglio generale, utile per materiali di lettura con rimandi, senza cambiare le regole già approvate della scuola.

### Riprendere la lettura da dove si era rimasti
Categoria: tempo e frequenza.
Fonte: Brian Lovin (@brian_lovin), 08/09/2026, miglioramenti del lettore di Shiori, immagine, https://x.com/brian_lovin/status/2097302318144208940
Cosa mostra: l'elenco dei miglioramenti del lettore della sua app comprende: il lettore ricorda l'ultima posizione di scorrimento, così è facile riprendere da dove si era rimasti negli articoli lunghi. Nell'immagine si vede il lettore con un articolo, la barra laterale con l'elenco dei salvati e il testo in una colonna stretta e ariosa.
Perché funziona: se si torna su una pagina lunga e la si ritrova dall'inizio, bisogna riscorrere e riconoscere il punto in cui si era. Ricordare la posizione, o proporre di tornarci, fa risparmiare questo lavoro e dà la sensazione che il sito si ricordi di noi.
Quando usarla: articoli lunghi, guide, pagine di corso, elenchi lunghi di prodotti, documentazione.
Quando evitarla: pagine corte. Non riportare la persona di colpo a metà pagina senza dirglielo: è meglio un piccolo avviso con «Riprendi», così chi vuole ricominciare dall'inizio può farlo. Non salvare la posizione se la pagina è cambiata molto.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/riprendere-lettura-da-dove-eri.html`. La posizione di scorrimento viene salvata in `localStorage` (al massimo ogni 300 ms) con una chiave per pagina. Alla riapertura, se la posizione salvata è lontana dall'inizio, compare in basso una pillola «Eri rimasto a metà lettura» con «Riprendi» e un bottone per chiuderla. Lo scorrimento verso il punto salvato è morbido, o immediato con movimento ridotto. Sintassi HTML e JS controllata, senza giro di screenshot.
Benessere Zen: **solo se serve**, per guide o articoli lunghi del blog.
Don't Mind the Gap: vale come bagaglio generale, utile per materiali di lettura lunghi, senza cambiare le regole già approvate della scuola.

### Guida quando serve, senza tour iniziale
Categoria: ingressi e sequenza.
Fonte: Jon Yablonski (@JonYablonski), 15/05/2024, articolo «Onboarding for Active Users» su Laws of UX, immagine, https://x.com/JonYablonski/status/1790734443155451980
Cosa mostra: il post riassume l'articolo: i tour di prodotto tradizionali, cioè una serie di finestre che si susseguono all'inizio per spiegare le funzioni, possono essere un ostacolo per chi vuole iniziare subito. Meglio progettare l'ingresso pensando a queste persone e rendere la guida disponibile durante l'uso, nel momento e nel punto in cui serve. L'articolo cita il «paradosso dell'utente attivo»: le persone non leggono i manuali e iniziano subito a usare il software. Propone suggerimenti contestuali (tooltip) e un ingresso progressivo, come Slack che all'inizio mostrava solo il campo dei messaggi e introduceva le altre funzioni poco alla volta.
Perché funziona: chi arriva su un sito o in un'app vuole fare subito quello per cui è venuto. Una sequenza di spiegazioni prima di poter iniziare viene saltata o chiusa senza leggere, e le informazioni date troppo presto si dimenticano. Una guida breve, mostrata accanto alla funzione quando la si incontra, arriva nel momento in cui è utile.
Quando usarla: primo accesso a un'app, un'area riservata o uno strumento; negozi con funzioni nuove (liste desideri, configuratori); pagine con funzioni poco evidenti.
Quando evitarla: non riempire la pagina di suggerimenti. Se un'interfaccia ha bisogno di molte spiegazioni, conviene prima semplificarla. Per passaggi obbligati o rischiosi (pagamenti, dati sensibili) le istruzioni devono restare visibili.
Come ricrearla:
```html
<!-- Niente tour all'apertura: la persona inizia subito -->
<button type="button" class="preferiti" aria-describedby="aiuto-preferiti">♡ Salva</button>
<p class="suggerimento" id="aiuto-preferiti" hidden>Salva qui i prodotti che ti piacciono: li ritrovi nel tuo account.</p>
```
```js
// Mostra il suggerimento solo la prima volta che la persona usa o incontra la funzione
const chiave = "visto-aiuto-preferiti";
if (!localStorage.getItem(chiave)) {
  document.getElementById("aiuto-preferiti").hidden = false;
  localStorage.setItem(chiave, "1");
}
```
Benessere Zen: **tenere** come regola: niente finestre di benvenuto o tour che bloccano l'ingresso nel negozio; eventuali aiuti solo contestuali e discreti.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.


## 18/12/2026: scrape retroattivo X — Batch 4 (@rsms, @DannPetty, @mobbin, @LexnLin)

### Angoli continui invece degli angoli circolari
Categoria: profondità.
Fonte: Rasmus Andersson (@rsms), 18/12/2026, «little details», immagine di confronto, https://x.com/rsms/status/2133739294540144934
Cosa mostra: due riquadri affiancati con le stesse forme (un quadrato grande scuro, un quadrato chiaro con bordo blu, un cerchio e una pillola). A sinistra «Original circular corners»: gli angoli sono archi di cerchio, e nel punto in cui la curva incontra il lato dritto si vede un piccolo cambio netto di direzione. A destra «Smooth corners»: la curva parte prima e si raccorda al lato in modo graduale, senza stacco visibile. Sulle forme tonde e sulle pillole la differenza non si nota.
Perché funziona: l'occhio è sensibile ai punti in cui una linea cambia direzione all'improvviso. Un angolo circolare ha proprio quel piccolo «gomito» dove l'arco si attacca al lato; l'angolo continuo lo elimina, e la forma sembra più morbida e curata anche se il raggio dichiarato è lo stesso. È un dettaglio che si percepisce senza saperlo nominare.
Quando usarla: card, riquadri, immagini con angoli arrotondati medi o grandi, pannelli, schede dal basso, icone dell'app. Funziona meglio dove il raggio è generoso.
Quando evitarla: su angoli piccoli (4-8 px) la differenza è quasi invisibile. `corner-shape` non è ancora supportato da tutti i browser: va usato come miglioramento progressivo, così chi non lo supporta vede il normale angolo arrotondato. Non mescolare nello stesso schermo angoli continui e circolari con raggi simili.
Come ricrearla:
```css
.card {
  border-radius: 28px;          /* resta com'è per i browser che non supportano corner-shape */
  corner-shape: squircle;       /* angolo continuo, dove supportato */
}

/* In alternativa, per un raccordo ancora più morbido */
.pannello {
  border-radius: 36px;
  corner-shape: superellipse(1.5);
}
```
Benessere Zen: **solo se serve**, come rifinitura di card e riquadri, senza cambiare raggi e stile già approvati.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Pagina di conferma con la regola importante e il passo successivo utile
Categoria: feedback e conferma.
Fonte: Mobbin (@mobbin), 15/12/2026, «Event booking confirmation by Timeleft», video di 3 secondi guardato a fotogrammi, https://x.com/mobbin/status/2132775210617376864
Cosa mostra: dopo la prenotazione di una cena compare una schermata di conferma. In alto, tra forme colorate animate, un titolo grande «You're all booked!» e sotto «Enjoy your Dinner.». Più in basso un riquadro chiaro con l'icona «i» spiega la regola che conta: le cancellazioni tardive (meno di 2 giorni prima dell'evento) e le mancate presentazioni non vengono penalizzate. In fondo due bottoni a tutta larghezza: «How Dinners Work» (scuro) e «Add to calendar» (chiaro). In alto a destra c'è la X per chiudere.
Perché funziona: dopo un acquisto o una prenotazione la persona vuole due cose: la certezza che sia andata bene e sapere cosa succede adesso. La conferma risponde alla prima con un messaggio chiaro e allegro; la seconda con la regola pratica che evita dubbi (posso cancellare?) e con un'azione utile per il dopo, come salvare l'evento in calendario. Così la conferma non è un vicolo cieco.
Quando usarla: conferma d'ordine, prenotazione, iscrizione a un corso o evento, richiesta inviata. Ovunque ci sia un «e adesso?» naturale.
Quando evitarla: non riempire la conferma di promozioni o di troppi bottoni. Una sola azione principale per il passo successivo, più al massimo una secondaria. La regola va scritta solo se è davvero utile in quel momento (cancellazione, tempi di spedizione, cosa portare).
Come ricrearla:
```html
<section class="conferma" aria-labelledby="titolo-conferma">
  <h1 id="titolo-conferma">Prenotazione confermata!</h1>
  <p>Ti aspettiamo.</p>

  <p class="regola">
    <span aria-hidden="true">ⓘ</span>
    Puoi cancellare gratuitamente fino a 2 giorni prima.
  </p>

  <div class="azioni">
    <a class="btn btn-principale" href="/come-funziona">Come funziona</a>
    <a class="btn btn-secondario" href="/evento.ics" download>Aggiungi al calendario</a>
  </div>
</section>
```
```css
.conferma { display: grid; gap: 16px; text-align: center; padding: 32px 20px; }
.regola { background: #fff; border-radius: 16px; padding: 14px 16px; text-align: left; }
.azioni { display: grid; gap: 10px; }
.btn { display: block; padding: 16px; border-radius: 999px; text-decoration: none; min-height: 44px; }
.btn-principale { background: #1d1d1f; color: #fff; }
.btn-secondario { background: #fff; color: #1d1d1f; border: 1px solid #ddd; }
```
Benessere Zen: **solo se serve**, per la pagina di ringraziamento dopo l'ordine: conferma chiara, tempi di spedizione e un passo successivo utile, senza cambiare il checkout.
Don't Mind the Gap: vale come bagaglio generale (per esempio conferma di iscrizione a un corso), senza cambiare le regole già approvate della scuola.

### Stato vuoto che spiega cosa comparirà
Categoria: feedback e conferma.
Fonte: Dann Petty (@DannPetty), 25/06/2026, video sul pull-to-refresh dell'app Claude Code; stato vuoto visibile nel primo fotogramma, https://x.com/DannPetty/status/2070164283556536685
Cosa mostra: una schermata scura intitolata «Code». Al centro un piccolo personaggio pixelato color corallo, sotto un titolo «No sessions found.» e una riga più chiara: «Your remote and remote control sessions will show up here.» Non c'è nessun errore: la schermata dice che per ora non c'è niente e cosa ci sarà quando qualcosa arriverà.
Perché funziona: una lista vuota senza spiegazione sembra un guasto o una pagina non caricata. Dire cosa comparirà lì trasforma il vuoto in un'informazione: la persona capisce a cosa serve quella sezione e che è tutto a posto. Un titolo breve più una riga di spiegazione bastano.
Quando usarla: elenco ordini vuoto, preferiti vuoti, carrello vuoto, risultati di ricerca senza esito, archivio o cronologia ancora senza contenuti.
Quando evitarla: non lasciare lo stato vuoto senza una via d'uscita quando la persona può fare qualcosa (per esempio «Scopri i prodotti» nel carrello vuoto). Non usare messaggi vaghi come «Niente qui». Se il vuoto dipende da un errore o da un filtro, dirlo e proporre di riprovare o togliere il filtro.
Come ricrearla:
```html
<div class="stato-vuoto">
  <img src="/icone/preferiti.svg" alt="" width="64" height="64">
  <h2>Nessun preferito, per ora</h2>
  <p>I prodotti che salvi con il cuore compariranno qui.</p>
  <a class="btn" href="/collezioni">Scopri i prodotti</a>
</div>
```
```css
.stato-vuoto { display: grid; justify-items: center; gap: 8px; padding: 48px 24px; text-align: center; }
.stato-vuoto h2 { margin: 8px 0 0; font-size: 1.25rem; }
.stato-vuoto p { margin: 0; color: #5f6368; max-width: 28ch; }
.stato-vuoto .btn { margin-top: 12px; padding: 12px 20px; border-radius: 999px; background: #1d1d1f; color: #fff; text-decoration: none; }
```
Benessere Zen: **tenere** come regola per carrello, preferiti e ricerca senza risultati: dire cosa comparirà e offrire un'azione per continuare.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Risultati della ricerca mentre si scrive, con scorciatoie e migliori corrispondenze
Categoria: tempo e frequenza.
Fonte: Mobbin (@mobbin), 25/08/2026, «search bar transition by @buildyourcorner», video guardato a fotogrammi, https://x.com/mobbin/status/2092188653921661123
Cosa mostra: si apre la ricerca e la tastiera sale dal basso. Sopra il campo compaiono prima alcune pillole di scorciatoia (per esempio «people», «città», «places») e poi, mentre si scrive una sola lettera, una sezione «best matches» con risultati già pronti: righe con icona o miniatura, nome in evidenza e una riga di dettaglio sotto. Il campo di ricerca resta in basso, vicino alla tastiera e al pollice, con il bottone di invio a destra.
Perché funziona: mostrare risultati utili già dopo pochi caratteri fa risparmiare passaggi e rassicura che la ricerca sta funzionando. Le pillole in alto permettono di restringere subito il tipo di risultato, e raggruppare sotto un titolo come «migliori corrispondenze» aiuta a capire cosa si sta guardando. Il campo vicino alla tastiera resta raggiungibile con il pollice.
Quando usarla: ricerca di un negozio con molti prodotti, ricerca in un catalogo, in un blog o in un archivio di lezioni.
Quando evitarla: cataloghi piccoli, dove basta un elenco filtrato. Non mostrare troppe sezioni: una o due bastano, con un collegamento «Vedi tutti i risultati». Evitare che i risultati saltino a ogni tasto: aggiornare dopo una breve pausa di digitazione.
Come ricrearla:
```html
<div class="ricerca">
  <div class="scorciatoie">
    <button type="button">Prodotti</button>
    <button type="button">Collezioni</button>
    <button type="button">Guide</button>
  </div>
  <section aria-live="polite">
    <h2>Migliori corrispondenze</h2>
    <ul id="risultati"></ul>
  </section>
  <label class="campo">
    <span class="sr-only">Cerca</span>
    <input id="q" type="search" placeholder="Cerca" autocomplete="off">
  </label>
</div>
```
```js
const dati = [
  { nome: "Olio di lavanda", dettaglio: "Oli essenziali" },
  { nome: "Incenso naturale", dettaglio: "Profumi per la casa" },
];
let attesa;
document.getElementById("q").addEventListener("input", (e) => {
  clearTimeout(attesa);
  attesa = setTimeout(() => {
    const testo = e.target.value.trim().toLowerCase();
    const trovati = testo ? dati.filter((d) => d.nome.toLowerCase().includes(testo)) : [];
    document.getElementById("risultati").innerHTML = trovati
      .map((d) => `<li><strong>${d.nome}</strong><span>${d.dettaglio}</span></li>`)
      .join("");
  }, 150);
});
```
Benessere Zen: **solo se serve**, se la ricerca del negozio viene rivista: risultati già mentre si scrive e raggruppati, senza cambiare l'aspetto approvato.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

## 18/12/2026: scrape retroattivo X — Batch 5 (@srotimi_ui, @bestdesignsonx, @MarceloDesignX, @marina_uiux)

### Sottomenu che resta aperto mentre il puntatore ci arriva in diagonale (triangolo sicuro)
Categoria: bersagli e numero di scelte.
Fonte: Özkan Hancıoğlu (@ozkanhancioglu), vetrina di @bestdesignsonx, 06/12/2026, «Safe Context Menu», video con l'interruttore «Safe triangle», https://x.com/bestdesignsonx/status/2129486002326831425 (stesso contenuto ripubblicato il 05/12/2026: https://x.com/bestdesignsonx/status/2129123609587408934)
Cosa mostra: un menu contestuale chiaro (Open, Duplicate, Rename, Share, Move to, Label, Move to trash). Passando su «Move to» si apre a destra un sottomenu con le destinazioni (Desktop, Documents, Downloads, Projects, Archive). Con «Safe triangle off», se il puntatore va in diagonale verso il sottomenu e attraversa la voce sotto («Label» o «Move to trash»), quella voce si evidenzia e il sottomenu si chiude prima di essere raggiunto. Con «Safe triangle on», tra il punto in cui si trova il puntatore e i due angoli del bordo del sottomenu compare un triangolo tratteggiato: finché il puntatore resta dentro quel triangolo il sottomenu rimane aperto, anche se sotto ci sono altre voci. Lo stesso menu mostra le scorciatoie da tastiera accanto alle voci.
Perché funziona: per raggiungere un sottomenu laterale la mano quasi mai si muove in linea retta orizzontale; di solito taglia in diagonale e passa sopra le voci successive. Se quelle voci reagiscono subito, il sottomenu sparisce e la persona deve ricominciare. Il triangolo riconosce l'intenzione dal percorso del puntatore: se sta andando verso il sottomenu, le voci attraversate non cambiano nulla. È un modo per allargare il bersaglio senza cambiare l'aspetto del menu.
Quando usarla: menu con sottomenu laterali su desktop (menu contestuali, menu account, menu di navigazione a più livelli, selettori «Sposta in» o «Condividi»).
Quando evitarla: su touch non serve, perché non c'è il passaggio del puntatore: lì il sottomenu si apre al tocco. Non usarla per tenere aperto un menu all'infinito: se il puntatore si ferma fuori dal triangolo, il sottomenu deve chiudersi dopo poco. Serve anche l'uso da tastiera (frecce, Esc), che non dipende dal triangolo.
Come ricrearla: bozza in `/workspace/designer-spunti/libreria-ui-ux/codice/triangolo-sicuro-sottomenu.html`. Quando il puntatore lascia la voce che apre il sottomenu, si salva la sua posizione. A ogni movimento si disegna un triangolo invisibile tra quella posizione e gli angoli alto e basso del sottomenu; se il puntatore è dentro il triangolo, la chiusura viene sospesa. Un ritardo breve (circa 300 ms) copre i piccoli tremori. L'interruttore nella demo permette di confrontare il comportamento con e senza triangolo.
```js
// punti del triangolo: ultima posizione sulla voce, angolo alto e angolo basso del sottomenu
const s = sottomenu.getBoundingClientRect();
triangolo.setAttribute("points", `${ultimo.x},${ultimo.y} ${s.left},${s.top} ${s.left},${s.bottom}`);
```
Benessere Zen: **solo se serve**, se un domani il menu desktop avrà sottomenu laterali. Oggi non cambia niente di approvato.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Esempi di richiesta che si alternano nel campo vuoto
Categoria: ingressi e sequenza.
Fonte: Marcelo (@MarceloDesignX), 17/10/2026, «Spent the week obsessing over one tiny thing: the input bar of an AI assistant.», video, https://x.com/MarceloDesignX/status/2111559724122436085
Cosa mostra: una barra di scrittura scura e arrotondata per un assistente, con un'icona luminosa a sinistra e il bottone di invio a destra. Nel campo vuoto il testo di esempio cambia da solo: prima «Plan my week», poi sfuma e al suo posto compare «Find a slot for the review», poi «Ask anything…», poi «Summarize my day». Ogni esempio resta leggibile per qualche secondo e il passaggio è una dissolvenza morbida, senza spostare la barra.
Perché funziona: un campo vuoto con un solo testo generico («Scrivi qui») non dice cosa si può chiedere. Alternare esempi concreti mostra in pochi secondi diversi usi possibili, senza aggiungere testo fisso intorno al campo e senza occupare spazio. Aiuta soprattutto chi non sa da dove cominciare.
Quando usarla: campi di ricerca o di richiesta aperti, assistenti e chat, barre di ricerca di un catalogo dove si possono cercare cose diverse (prodotto, ingrediente, uso).
Quando evitarla: nei moduli con dati precisi (nome, email, indirizzo), dove l'etichetta deve stare fuori dal campo e un testo che cambia distrae. Non usare il segnaposto al posto dell'etichetta. Il cambio deve fermarsi appena la persona scrive o mette il cursore nel campo, e con «riduci movimento» va mostrato un solo esempio fisso. Per chi usa un lettore di schermo il cambio non va annunciato a ogni giro.
Come ricrearla:
```html
<label class="campo">
  <span class="sr-only">Chiedi qualcosa</span>
  <span class="esempi" aria-hidden="true"><span id="esempio">Plan my week</span></span>
  <input id="richiesta" type="text" autocomplete="off">
</label>
```
```css
.campo { position: relative; display: block; }
.esempi { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #8a8a8a; pointer-events: none; }
#esempio { transition: opacity 300ms ease; }
#esempio.via { opacity: 0; }
.campo.pieno .esempi, .campo:focus-within .esempi { display: none; }
@media (prefers-reduced-motion: reduce) { #esempio { transition: none; } }
```
```js
const esempi = ["Plan my week", "Find a slot for the review", "Ask anything…", "Summarize my day"];
const testo = document.getElementById("esempio");
const campo = document.getElementById("richiesta");
const riduci = matchMedia("(prefers-reduced-motion: reduce)").matches;
let i = 0;
if (!riduci) setInterval(() => {
  if (campo.value || document.activeElement === campo) return;
  testo.classList.add("via");
  setTimeout(() => { i = (i + 1) % esempi.length; testo.textContent = esempi[i]; testo.classList.remove("via"); }, 300);
}, 2800);
```
Benessere Zen: **solo se serve**, semmai nella ricerca del negozio, con esempi legati ai prodotti. Non sostituisce etichette o testi già approvati.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

### Avanzamento di un lavoro lungo dentro una pillola che cambia fase
Categoria: feedback e conferma.
Fonte: Brett (@BrettFromDJ), vetrina di @bestdesignsonx, 20/11/2026, «Release Dynamic Island», video, https://x.com/bestdesignsonx/status/2123687806253850733
Cosa mostra: in alto, accanto al nome del progetto «Atlas» e al bottone «Share», c'è una pillola verde. All'inizio dice «Atlas 2.5 · Building» con un piccolo indicatore che gira; sotto si apre un pannello con i dettagli della build (branch, commit, percentuale). Poi la pillola cambia testo da sola seguendo le fasi: «Notarizing», «Uploading», e infine «Atlas 2.5 is live» con una spunta, mentre accanto a «Share» compare un pallino verde. Durante il lavoro il pannello dei dettagli si richiude e resta solo la pillola compatta.
Perché funziona: un lavoro che dura (una build, un caricamento, un ordine in preparazione) non deve bloccare la pagina con una finestra. Una pillola piccola e sempre nello stesso posto dice che qualcosa sta succedendo, in che fase è e quando è finito, senza rubare attenzione. Il nome della fase è più utile di una percentuale sola, perché dice cosa si sta aspettando. Chi vuole più dettagli può aprire il pannello.
Quando usarla: caricamenti di file, generazione di documenti o PDF, pagamenti in elaborazione, preparazione di un ordine, salvataggi lunghi, esportazioni.
Quando evitarla: per azioni immediate (sotto un secondo) basta il cambio di stato del bottone. Non nascondere errori dentro la pillola: se qualcosa fallisce, la pillola deve dirlo chiaramente e offrire come riprovare. Il testo della fase deve restare leggibile e non affidarsi solo al colore.
Come ricrearla:
```html
<div class="pillola" id="stato" role="status" aria-live="polite">
  <span class="giro" aria-hidden="true"></span>
  <span id="fase">Building</span>
</div>
```
```css
.pillola { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: #1f9d55; color: #fff; transition: background 200ms ease; }
.pillola.finito { background: #16834a; }
.pillola.finito .giro { display: none; }
.giro { width: 12px; height: 12px; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; border-radius: 50%; animation: gira 800ms linear infinite; }
@keyframes gira { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .giro { animation: none; } }
```
```js
const fasi = ["Building", "Notarizing", "Uploading"];
const stato = document.getElementById("stato");
const fase = document.getElementById("fase");
let k = 0;
const giro = setInterval(() => {
  k++;
  if (k < fasi.length) { fase.textContent = fasi[k]; return; }
  clearInterval(giro);
  stato.classList.add("finito");
  fase.textContent = "Atlas 2.5 is live ✓";
}, 2000);
```
Benessere Zen: **solo se serve**, per attese lunghe come un pagamento o un caricamento. Non introduce nuovi colori o stili rispetto a quelli approvati.
Don't Mind the Gap: vale come bagaglio generale, senza cambiare le regole già approvate della scuola.

## 18/12/2026: reel Instagram inviato da Michael (@ayoships)

### Profondità su tre piani tramite sovrapposizione (Design in three planes)
Categoria: Profondità
Fonte: @ayoships (Ayo Omolewa), https://www.instagram.com/reel/Dd-o8qwRHYh/ (02/10/2026, 0:00–0:06).
Cosa mostra: una pagina prodotto e-commerce piatta (sfondo bianco, foto quadrata, bottone full-width) si trasforma in tre piani fisicamente sovrapposti: sfondo colorato con display type enorme e traslucido («AURA»), soggetto scontornato al centro che galleggia sopra il testo gigante, barra azioni flottante a pillola in primo piano che copre il bordo inferiore del prodotto.
Perché funziona: la sovrapposizione (occlusione) è il segnale di profondità più immediato per l'occhio umano; dà tridimensionalità reale allo schermo senza ricorrere a ombre pesanti o effetti 3D artificiali.
Quando usarla: hero di pagina prodotto, schede di lancio, moduli Signature o vetrina di un singolo oggetto forte scontornato.
Quando evitarla: cataloghi densi con tante card affiancate, schede tecniche ricche di testo o foto senza scontorno pulito (un rettangolo opaco sopra il testo sembra un bug di impaginazione).
Come ricrearla:
```css
.hero-3piani { position: relative; display: grid; place-items: center; overflow: clip; background: var(--surface-brand); }
.hero-3piani__bg-type { grid-area: 1 / 1; font-size: clamp(6rem, 26vw, 18rem); line-height: .85; opacity: .14; user-select: none; z-index: 1; }
.hero-3piani__soggetto { grid-area: 1 / 1; position: relative; z-index: 2; max-width: min(78%, 420px); }
.hero-3piani__dock { position: relative; z-index: 3; margin-top: -28px; border-radius: 999px; background: var(--ink); color: var(--paper); padding: 10px 14px; }
```
Benessere Zen: **solo se serve**, ideale per una hero di collezione o prodotto di punta con foto scontornata; evitare su griglie catalogo.
Don't Mind the Gap: vale come riferimento per hero editoriali/Signature, senza cambiare le regole già approvate della scuola.
Demo 1:1: `codice/tre-piani-buddha-bz.html` (statua Buddha Benessere Zen).

### Colore segnale unico su base «inchiostro e carta» (Signal color)
Categoria: Gerarchia e attenzione
Fonte: @ayoships (Ayo Omolewa), https://www.instagram.com/reel/Dd-o8qwRHYh/ (02/10/2026, 0:07–0:13).
Cosa mostra: una schermata piena di bottoni blu concorrenti viene ripulita in una base neutra simile alla stampa (sfondo carta caldo, tipografia serif scura, elenco con puntini di guida) in cui un solo colore vivo (arancio bruciato) compare esclusivamente sulle frecce accanto ai link cliccabili.
Perché funziona: se il colore d'accento è usato ovunque per decorare, smette di guidare l'occhio; riservarlo a un solo significato («questo si tocca») rende ovvie le azioni senza bisogno di bottoni pesanti.
Quando usarla: pagine editoriali, programmi, menu di servizi, landing di brand ad alto craft e fogli informativi con poche azioni chiare.
Quando evitarla: flussi di checkout o e-commerce dove la CTA primaria deve avere un bersaglio ampio e inconfondibile; non affidarsi mai solo a una freccia piccola (l'intera riga/link deve avere area cliccabile di almeno 44×44 px e contrasto WCAG ≥ 4.5:1).
Come ricrearla:
```css
:root { --paper: #f3ede2; --ink: #23201d; --signal: #c84b18; }
body { background: var(--paper); color: var(--ink); }
a.azione { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--ink); text-decoration: none; }
a.azione .freccia { color: var(--signal); transition: transform 150ms cubic-bezier(.2,0,0,1); }
a.azione:hover .freccia { transform: translateX(3px); }
@media (prefers-reduced-motion: reduce) { a.azione .freccia { transition: none; } }
```
Benessere Zen: **tenere** come principio di disciplina cromatica (l'accento di brand riservato alle azioni), mantenendo però bottoni pieni e ben cliccabili sulle CTA di acquisto.
Don't Mind the Gap: **tenere** per materiali editoriali e pagine informative pulite.

### Saltare le misure intermedie (Skip the middle sizes)
Categoria: Gerarchia e attenzione
Fonte: @ayoships (Ayo Omolewa), https://www.instagram.com/reel/Dd-o8qwRHYh/ (02/10/2026, 0:14–0:20).
Cosa mostra: un profilo standard con avatar, titolo, statistiche e paragrafo tutti in taglie medie e simili viene riprogettato con contrasto di scala estremo: un solo elemento protagonista enorme (nome a tutta larghezza, ritratto scontornato, cifra «8» gigante) e tutto il resto compatto e minuscolo (etichette, navigazione «BACK», testo di supporto), azzerando le misure intermedie.
Perché funziona: il «look di default» nasce quando ogni blocco compete con taglie troppo vicine (16 px, 18 px, 22 px); aprire la forbice tra un solo punto focale enorme e dettagli compatti crea subito ritmo, gerarchia e personalità editoriale.
Quando usarla: hero di presentazione, profili, pagine «Chi siamo», numeri chiave (KPI / risultati) e moduli Signature.
Quando evitarla: articoli lunghi, schede prodotto dense o dashboard operative dove servono più livelli di lettura; su mobile (430 px) il testo secondario «piccolo» non deve comunque scendere sotto 12–14 px leggibili per non sacrificare l'accessibilità.
Come ricrearla:
```css
.blocco-scala { display: grid; gap: 12px; }
.blocco-scala__hero { font-size: clamp(3.5rem, 14vw, 9rem); line-height: .9; letter-spacing: -0.04em; font-weight: 700; }
.blocco-scala__meta { font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; opacity: .75; }
.blocco-scala__nota { font-size: 0.875rem; line-height: 1.5; max-width: 38ch; }
```
Benessere Zen: **solo se serve**, utile su hero editoriali o numeri di fiducia (es. recensioni/anni di attività), rispettando sempre la leggibilità su iPhone 430 px.
Don't Mind the Gap: vale come principio per landing e schede di presentazione, mai nei testi didattici lunghi.

---

## Ricerca, misurazione e iterazione UX

### 103. Ciclo di iterazione UX su metrica unica (*One Number + OpenTelemetry + Session Replays + Loop A/B 50/50*)
- **Fonte:** Ayo Omolewa (`@ayoships`) — [Instagram Reel `DeNKjDeyYIl`](https://www.instagram.com/reel/DeNKjDeyYIl/) (7 ottobre 2026)
- **Cosa mostra:** Un framework operativo in 3 pilastri per sbloccare un sito o un'app in stallo (`DAY 47 +0%`): (1) definire **una sola metrica ultra-specifica** del prodotto (scartando visite/download/engagement generici); (2) incrociare **OpenTelemetry** (trace ed errori a livello di codice, facilmente leggibili anche da agenti AI) con **Session Replays** (registrazioni schermo per schermo delle sessioni reali); (3) far girare un **loop continuo di 30 giorni** (`Look at data → Change → Test 50/50 → Keep winner → Iterate`) per ottenere miglioramenti cumulativi.
- **Perché funziona:** Separa il *cosa* (una sola metrica azionabile che non disperde l'attenzione) dal *perché* (telemetria tecnica + comportamento visivo reale), evitando redesign "a sensazione". Testare una sola ipotesi per volta in split 50/50 trasforma l'UX da opinione a processo verificabile.
- **Quando usarla:** Su prodotti live o appena ridisegnati (incluso **Benessere Zen** dopo il rilascio di sezioni chiave come i tarocchi o le schede prodotto, ad es. monitorando una metrica unica come «% sessioni mobile che passano da una carta tarocco a una scheda prodotto / aggiunta al carrello»).
- **Quando evitarla:** Su siti con traffico troppo basso per raggiungere significatività statistica in A/B 50/50 (in quel caso i **Session Replays** e il tracciamento eventi restano comunque preziosissimi per trovare attriti qualitativi prima ancora di fare split test).
- **Come applicarla (schema operativo):**
  ```text
  1. ONE NUMBER  -> Scegli 1 KPI specifico di prodotto (no visite/engagement generici)
  2. WHY         -> Tracciamento eventi/errori (OpenTelemetry / telemetry) + Session Replays (es. Microsoft Clarity / PostHog)
  3. 30-DAY LOOP -> Analizza dati e replay -> 1 ipotesi mirata -> A/B test 50/50 -> Roll out vincitore -> Ripeti
  ```
- **Nota progetto (Michael):** Michael ha chiesto espressamente di riproporgli questo concetto quando sarà il momento giusto, anche per **Benessere Zen**.
---

## 19/12/2026: giro giornaliero su X (Atlante UI/UX)

Giro mattutino con 3 query combinate sui profili X monitorati (ultime 48 ore, solo connettore pubblico) e controllo a rotazione di 3 profili Instagram (`charles.unemployed`, `theecommguy`, `li.on.ai`: nessun nuovo reel). Entrano 3 tecniche e-commerce ad alto impatto visivo e misurato. Le voci e le note di compatibilità già presenti restano invariate.

### Griglia prodotti a 2 colonne su mobile con card asciugate
Categoria: bersagli e numero di scelte (con impatto su gerarchia e attenzione).
Fonte: Oliver Kenyon (@oliverkenyon), 18/12/2026, «CRO Quick Win #47», https://x.com/oliverkenyon/status/2133942348019101728
Cosa mostra: confronto prima/dopo di una pagina collezione mobile. A una colonna ogni scorrimento mostra un solo prodotto alla volta; a due colonne entrano circa quattro prodotti nello schermo contemporaneamente, con card ripulite (titolo tagliato a 2 righe, prezzo ben leggibile, varianti colore piccole, via badge lunghi e testi descrittivi che vanno a capo in disordine).
Perché funziona: confrontare prodotti uno alla volta obbliga la persona a tenere a mente prezzo, colore e stile mentre scorre, aumentando il carico cognitivo e l'abbandono. Vedere 4 card insieme abilita il confronto visivo diretto senza tornare su, purché la card sia abbastanza asciutta da restare leggibile su metà larghezza (su ~430 px ogni colonna è ~185-195 px).
Quando usarla: pagine collezione e risultati di ricerca mobile di cataloghi con più SKU confrontabili (abbigliamento, oggettistica, benessere, accessori).
Quando evitarla: cataloghi minuscoli (2-4 prodotti totali) o articoli molto costosi / complessi dove ogni scheda richiede spazio fotografico e dettagli estesi prima del clic.
Come ricrearla:
```css
.collection-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.product-card__title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 0.9375rem;
  line-height: 1.3;
}
.product-card__price {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
/* Nascondere su mobile badge lunghi o copie multi-riga che rompono l'allineamento */
```
Benessere Zen: **tenere** come riferimento per le collezioni mobile su iPhone (430 px), verificando sempre che titoli e prezzi restino allineati su 2 righe senza badge affollati.
Don't Mind the Gap: non applicabile direttamente (non è un catalogo prodotti), vale come principio generale di confronto visivo.

### Categorie subito sotto l'hero in homepage (prima della storia del brand)
Categoria: gerarchia e attenzione (con impatto su bersagli e numero di scelte).
Fonte: Oliver Kenyon (@oliverkenyon), 17/12/2026, «CRO Quick Win #46», https://x.com/oliverkenyon/status/2133581279371079840
Cosa mostra: riorganizzazione di una homepage e-commerce (accessori) mettendo una griglia di 4-6 categorie cliccabili subito sotto l'hero, prima del racconto del brand. Ogni riquadro mostra una foto reale del prodotto (non foto lifestyle ambigue) ed etichette nel linguaggio di chi compra, ordinate per fatturato e non in ordine alfabetico. Risultato A/B riportato: +6,9% tasso di conversione, +11,4% ricavo per visitatore.
Perché funziona: chi arriva in homepage di solito sta esplorando e non sa ancora quale prodotto cercare; il primo compito della pagina è orientarlo subito verso la corsia giusta. Raccontare la storia del brand prima di mostrare cosa si vende rallenta l'accesso al catalogo; immagini reali e nomi concreti riducono l'incertezza del primo clic.
Quando usarla: homepage di negozi con più linee o categorie di prodotto (su Shopify si fa nativamente con la sezione *Collection list* ordinata per importanza commerciale).
Quando evitarla: negozi monoprodotto o landing dedicate a un singolo articolo/servizio, dove dividere in categorie disperderebbe il traffico.
Come ricrearla:
```html
<section aria-labelledby="cat-heading" class="home-categories">
  <h2 id="cat-heading">Esplora per categoria</h2>
  <div class="cat-grid">
    <!-- 4-6 riquadri ordinati per ricavo/richiesta, foto reale del prodotto -->
    <a class="cat-tile" href="/collections/incensi">
      <img src="incensi-prodotto.webp" alt="" loading="lazy" width="320" height="320" />
      <span>Incensi</span>
    </a>
  </div>
</section>
<style>
.cat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
@media (min-width: 768px) {
  .cat-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.cat-tile { display: flex; flex-direction: column; gap: 8px; text-decoration: none; }
.cat-tile img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; }
</style>
```
Benessere Zen: **tenere** rispettando i nomi e le collocazioni di catalogo approvati da Simona (es. profumi in olio sotto Ayurveda restano lì); ottimo per orientare subito chi entra in homepage da mobile.
Don't Mind the Gap: adattabile come 2-3 percorsi chiari subito sotto l'hero (es. corsi/livelli) senza stravolgere le regole già approvate della scuola.

### Segnale di scarsità reale sotto il bottone «Aggiungi al carrello» (non sotto la gallery)
Categoria: tempo e frequenza (con impatto su feedback e conferma).
Fonte: Oliver Kenyon (@oliverkenyon), 17/12/2026, https://x.com/oliverkenyon/status/2133535418813431998
Cosa mostra: lo stesso messaggio di disponibilità («Only 8 left — selling fast») spostato da sotto la galleria fotografica a direttamente sotto il bottone principale «Aggiungi al carrello», spiegando la differenza di effetto pur a parità di testo.
Perché funziona: la scarsità non crea il desiderio, accelera solo una decisione che si sta già formando. Mostrata troppo in alto, quando la persona sta ancora guardando le foto e non ha deciso se vuole l'articolo, suona come pressione artificiale. Mostrata accanto o subito sotto il bottone d'acquisto, quando il pollice è già vicino all'azione, risponde al dubbio «posso tornare dopo?». Regola non negoziabile: il numero deve venire dall'inventario reale e aggiornarsi davvero; un contatore finto o fermo sullo stesso numero distrugge la fiducia dei clienti abituali.
Quando usarla: schede prodotto e-commerce con stock reale effettivamente limitato (es. artigianato, lotti piccoli, ultimi pezzi) o rassicurazioni d'acquisto (spedizione/reso) legate al momento della decisione.
Quando evitarla: sempre se il numero è inventato, statico o non collegato all'inventario; da evitare anche quando la scorta è alta (mostrare «420 disponibili» non aggiunge valore).
Come ricrearla:
```html
<div class="buy-box">
  <button type="submit" class="btn-primary">Aggiungi al carrello</button>
  <!-- Mostrato solo se 1 <= inventory_quantity <= soglia (es. 10), letto dallo stock reale -->
  <p class="stock-note" aria-live="polite">
    Ultimi <strong>4</strong> pezzi disponibili in negozio
  </p>
</div>
<style>
.buy-box { display: flex; flex-direction: column; gap: 8px; }
.stock-note { margin: 0; font-size: 0.875rem; color: var(--color-muted); text-align: center; }
</style>
```
Benessere Zen: **solo se serve** e **solo collegato allo stock reale di Shopify** (es. ultimi pezzi artigianali o lotti limitati), con tono sobrio e mai aggressivo; niente timer o contatori finti.
Don't Mind the Gap: applicabile solo per posti realmente limitati in un gruppo/corso, vicino al bottone di iscrizione.

## 19/12/2026: reel Instagram inviato da Michael (@luiginunesbiz)

### Griglia di Fibonacci (1, 1, 2, 3, 5, 8, 13) per composizioni editoriali, poster e hero
Categoria: gerarchia e attenzione.
Fonte: Nunes (@luiginunesbiz), 14/12/2026, https://www.instagram.com/reel/Dg8BvyoB9aI/ (didascalia: «Making a poster using a Fibonacci grid»)
Cosa mostra: un poster verticale 13×21 (rapporto aureo) diviso in quadrati 1, 1, 2, 3, 5, 8, 13: il 13×13 in basso, l'8×8 in alto a destra, il 5×5 in alto a sinistra e 3, 2, 1, 1 a spirale sotto il 5×5. Il testo si piazza seguendo i moduli; solo alla fine entra la foto, il titolo diventa bianco pieno e la griglia sparisce.
Perché funziona: le proporzioni dei moduli sono già una gerarchia. Le 5 regole mostrate:
1. il titolo occupa i moduli grandi in alto (5×5 + 8×8), sans-serif bold grande con tracking e interlinea stretti;
2. metadati e dettagli piccoli vanno nei moduli più piccoli o sul bordo in alto a sinistra;
3. il sottotitolo sta esattamente sull'incrocio delle due linee principali (orizzontale sopra il 13×13 × verticale tra 5×5 e 8×8), con un colore d'accento preso dalla foto;
4. la zona in basso a destra del 13×13 resta senza testo: è lo spazio negativo per il soggetto fotografico, che fa da contrappeso al testo pesante in alto a sinistra;
5. foto, titolo bianco e griglia nascosta solo alla fine: prima si decide la struttura, poi la decorazione.
L'occhio trova subito un ordine (titolo → incrocio → soggetto) perché ogni elemento pesa quanto il suo modulo.
Quando usarla: hero di campagna o di collezione, poster e creatività social (soprattutto verticali), copertine editoriali.
Quando evitarla: pagine catalogo, form, schede prodotto dense o UI con testo dinamico lungo che rompe le celle (la griglia regge solo con testi brevi e controllati).
Come ricrearla:
```html
<section class="fibo">
  <img class="fibo-photo" src="hero.jpg" alt="">
  <p class="fibo-meta">Collezione · Inverno 2026</p>
  <h1 class="fibo-title">Rituali della sera</h1>
  <p class="fibo-sub">Nuovi incensi</p>
</section>
<style>
.fibo {
  position: relative;
  display: grid;
  grid-template-columns: 5fr 8fr;   /* linea verticale tra 5×5 e 8×8 */
  grid-template-rows: 8fr 13fr;     /* linea orizzontale sopra il 13×13 */
  grid-template-areas:
    "title title"
    "focus focus";
  aspect-ratio: 13 / 21;
  width: min(100%, 520px);
  overflow: hidden;
  color: #fff;
}
.fibo-photo { grid-area: 1 / 1 / -1 / -1; width: 100%; height: 100%; object-fit: cover; }
.fibo-title {
  grid-area: title; z-index: 1; align-self: center; margin: 0; padding: 4%;
  font: 800 clamp(2.5rem, 11vw, 4.5rem)/0.9 system-ui, sans-serif;
  letter-spacing: -0.04em;
}
.fibo-meta {           /* moduli piccoli, bordo in alto a sinistra */
  grid-area: 1 / 1; z-index: 1; align-self: start; margin: 0; padding: 4%;
  font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em;
}
.fibo-sub {            /* sull'incrocio delle due linee principali */
  grid-area: 2 / 2; z-index: 1; align-self: start; margin: 0;
  transform: translate(-50%, -50%); width: max-content;
  color: var(--accent-dalla-foto, #E2B86B); font-weight: 600;
}
/* area "focus" (basso a destra del 13×13): nessun testo, spazio per il soggetto */
</style>
```
Benessere Zen: **tenere** per hero di lancio, banner editoriali, storie/creatività Meta Ads verticali e copertine collezione, verificando sempre il contrasto WCAG del testo bianco sulla foto (eventuale velatura scura locale dietro il titolo).
Don't Mind the Gap: **tenere** per copertine dei materiali, locandine dei corsi e hero editoriali.


---

## 19/12/2026: post X segnalato da Michael (@dobroslav_dev)

### Sidebar densa con contatori, micro-dati e gerarchia neutra
**Fonte:** @dobroslav_dev (Dobroslav Radosavljevič), https://x.com/dobroslav_dev/status/2133953775572595088, 18/12/2026. 10 immagini, 346k visualizzazioni, 6.216 salvataggi.

**Cosa mostra:** 10 sidebar di app SaaS immaginarie (Quire, Voxwell, Splice, Roster, Pulse, Criterion, Accord, Parcel, Atrium, Tempo), metà chiare e metà scure. Tutte seguono lo stesso schema: azione principale in alto con la scorciatoia (es. «New research ⌘N»), sezioni con etichette maiuscole piccole e grigie con un «+», voci con icona ed etichetta e contatore grigio a destra, voce attiva su un fondo pieno appena diverso, piccoli widget dentro la sidebar (sparkline, barre, heatmap, mini calendario, barra di spesa, player audio), card utente in fondo.

**Perché funziona:** la gerarchia nasce da dimensione, peso e livelli di grigio, non dal colore. Così il colore resta libero per i contenuti e una sola cosa "pesa" davvero: l'azione principale in alto, in contrasto pieno. I contatori allineati con cifre a larghezza fissa (\`tabular-nums\`) si leggono come una colonna e dicono "dove c'è roba nuova" senza badge rossi. I micro-widget danno un'informazione di stato a colpo d'occhio, senza dover aprire una pagina. Le etichette maiuscole e spaziate dividono la lista in gruppi brevi, più facili da scorrere (legge di Hick, raggruppamento).

**Quando usarla:** web app, dashboard, strumenti interni con 8-20 destinazioni e dati che cambiano (conteggi, stati).
**Quando evitarla:** siti vetrina, e-commerce e pagine mobile, dove una sidebar fissa ruba spazio. Da evitare anche quando le voci sono 3-4 (basta una barra semplice), e non riempirla di widget: massimo 1-2, solo se l'utente li guarda davvero.

**Come ricrearla:** bozza autonoma con tema chiaro e scuro (stesse variabili, cambia solo \`data-theme\`) → [\`codice/sidebar-densa-micro-dati.html\`](codice/sidebar-densa-micro-dati.html). Regole chiave: un solo pulsante pieno; etichette sezione \`10.5px uppercase letter-spacing .08em\` grigio chiaro; voce attiva = fondo \`--surface-active\` + testo pieno, nessun colore d'accento; contatori \`margin-left:auto; font-variant-numeric: tabular-nums\`.

**Compatibilità:**
- Atlante Board / web app: **riferimento diretto**, da usare così com'è come base della navigazione.
- Benessere Zen: **solo il principio**: gerarchia neutra e contatori (es. «Incensi 24») per il drawer dei filtri o il menu delle collezioni. Non una sidebar SaaS, e i colori restano quelli del brand.
- Don't Mind the Gap: utile **solo** per futuri portali o dashboard per docenti o studenti. Oggi non serve.

## 19/12/2026: secondo reel Instagram inviato da Michael (@luiginunesbiz)

### Product card allineate a sinistra con raggruppamento e prezzo-CTA sulla stessa riga
Categoria: Gerarchia e attenzione
Fonte: Nunes (@luiginunesbiz), https://www.instagram.com/reel/DhG2C1FhqWG/, 18/12/2026 («Stop centering your text when creating your product cards», 22 s).

**Cosa mostra:** una product card con testo centrato viene rifatta in tre mosse. Tutto il testo va allineato a sinistra, l'identità del prodotto viene separata dalla riga d'acquisto, che ha il prezzo a sinistra e il bottone a destra sulla stessa linea, e si aggiunge una galleria con i puntini da sfogliare dentro la card.

**Perché funziona:**
1. **Un solo margine («One edge»):** con il testo centrato ogni riga parte in un punto diverso e l'occhio va a zig-zag per cercarne l'inizio. Con un solo bordo sinistro l'occhio scende in verticale senza fatica.
2. **Raggruppamento per prossimità:** il titolo in grassetto con la descrizione in grigio scuro tenue formano il blocco «cos'è». Prezzo e CTA sulla stessa riga formano il blocco «compralo». Due gruppi chiari vengono letti più in fretta di cinque elementi impilati. I link ridondanti come «Learn more >» si tolgono: è già la card a essere cliccabile.
3. **Galleria swipeabile:** si vedono più angolazioni senza uscire dalla card, e i puntini dicono quante foto ci sono.

**Quando usarla:** su product card, card di servizi, pacchetti e listini.
**Quando evitarla:** la galleria swipeabile non va nelle griglie compatte, perché lo swipe orizzontale dentro card piccole si scontra con lo scroll e appesantisce. Il testo centrato resta accettabile solo per card di una parola o d'icona.

**Bozza di codice:**
```html
<article class="pcard">
  <div class="pcard__media"><!-- img o galleria scroll-snap --></div>
  <div class="pcard__id">
    <h3>Incenso Palo Santo</h3>
    <p>Bastoncini naturali, 20 pz</p>
  </div>
  <div class="pcard__buy">
    <span class="price">€ 9,90</span>
    <button>Aggiungi</button>
  </div>
</article>
<style>
.pcard{display:grid;gap:12px;text-align:left}
.pcard__id h3{margin:0;font-weight:700}
.pcard__id p{margin:4px 0 0;color:#555}
.pcard__buy{display:flex;justify-content:space-between;align-items:center}
.price{font-weight:700}
/* galleria solo su card grandi */
.pcard--feature .pcard__media{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}
.pcard--feature .pcard__media img{flex:0 0 100%;scroll-snap-align:start}
</style>
```

**Compatibilità:**
- Benessere Zen: **tenere** l'allineamento a sinistra, la gerarchia titolo/prezzo e la rimozione dei link superflui sulle product card. La galleria swipeabile va usata **solo** su card grandi o in evidenza e va **evitata** nelle griglie compatte a 2 colonne su mobile da 430 px. Colori e font restano quelli del brand.
- Don't Mind the Gap: utile per le card di corsi e pacchetti (nome e descrizione sopra, prezzo e CTA sulla stessa riga).

---

## 19/12/2026: terzo reel Instagram inviato da Michael (@designs_by_max)

### Regola cromatica 60-30-10 (ogni colore ha un mestiere)
**Fonte:** Maxwell Gomes (@designs_by_max), https://www.instagram.com/reel/DbtPLnWxwQg/, 06/08/2026 (circa 43.000 like).

**Cosa mostra:** in 14 secondi un poster passa da "prima" (fondo ocra acceso con tutto il testo bianco: gerarchia piatta, stancante) a "dopo": il fondo diventa un grigio scuro neutro (60%), testi e tipografia principale restano bianchi ad alto contrasto (30%), e l'ocra caldo del brand compare solo su occhiello, divisore e accenti focali o CTA primaria (10%).

**Perché funziona:** se ogni colore fa tutto, niente risalta. Dando a ogni colore un mestiere (il fondo fa riposare l'occhio, il contenuto si legge, l'accento indica cosa conta) lo sguardo va dritto ai punti chiave e la composizione sembra voluta. È lo stesso principio di contrasto dell'effetto Von Restorff, applicato alla palette. «Don't let every color do everything. When colors have jobs, designs feel intentional.»

**Quando usarla:** homepage, hero, banner, sezioni editoriali, schede prodotto, slide e pagine corso; ogni volta che una palette di brand rischia di colorare tutto allo stesso modo.
**Quando evitarla:** come formula matematica rigida (le percentuali sono indicative, non da misurare al pixel); su grafici e mappe di dati che hanno bisogno di più tinte; quando l'accento va anche su elementi secondari, perché il 10% perde forza.

**Come ricrearla:**
```css
:root{
  --surface-60:#2B2A28; /* fondo neutro o caldo: circa il 60% della superficie */
  --ink-30:#F5F2EC;     /* contenuti e tipografia leggibili: circa il 30% */
  --accent-10:#D9A441;  /* accento di brand: circa il 10%, solo CTA e highlight */
}
body{background:var(--surface-60);color:var(--ink-30)}
.eyebrow,.divider,.btn-primary{color:var(--accent-10)}
.divider{height:2px;background:var(--accent-10);border:0}
.btn-primary{background:var(--accent-10);color:var(--surface-60)}
.btn-secondary{background:transparent;color:var(--ink-30);border:1px solid currentColor}
/* regola: l'accento NON va su testi correnti, icone decorative o link secondari */
```
I tre valori sono solo segnaposto: in ogni progetto si sostituiscono con i token della palette approvata.

**Compatibilità:**
- Benessere Zen: **tenere** come disciplina cromatica per homepage, sezioni editoriali, banner e schede prodotto. 60% fondo neutro o caldo, 30% contenuti e tipografia leggibili, 10% accento di brand riservato a CTA primarie e highlight, rispettando la palette approvata da Simona (nessun colore nuovo).
- Don't Mind the Gap: **tenere** per schede, slide e pagine corso pulite (un solo accento per evidenziare consegne, parole chiave o CTA).

#### Armonie sulla ruota cromatica a 360° (come scegliere il 10% con `oklch()`)
Per abbinare il **60-30-10** senza andare a occhio si parte dalla tinta base (`H` in `oklch(L C H)`) e si ruota sulla ruota cromatica:
- **`±30°` (Analoghi):** tinte vicine, calme e coerenti; ottime per il **60%** e il **30%**, poco stacco da sole per una CTA.
- **`+120°` (Triadici — `0°`, `+120°`, `+240°`):** tre punti equidistanti; tenendo il 60% quasi neutro e saturando solo il **10%** a `+120°` si ottiene un contrasto ricco e misurato (es. su Benessere Zen: sfondo Prugna `#241A23` ~`330°` → accento Oro `#C9A96E` `82°`).
- **`+150°` / `+210°` (Complementari divisi — `180° ± 30°`):** scelta preferita in UI per il **10%**; quasi lo stesso impatto del complementare ma più elegante e facile da bilanciare (es. Pergamena `#ECE4D6` `82°` → Blu Fumo profondo `#28516B` `239°`).
- **`+180°` (Complementari):** opposti sulla ruota; massimo stacco visivo per CTA, copertine e post social, mai al 50/50 saturi o "vibrano" (es. Fumo-Blu `#142028` `238°` → Ambra Rame `#D8965A` `62°`).
- **`+90°` (Quadrati / Tetradici — `0°`, `+90°`, `+180°`, `+270°`):** utili su grafiche editoriali o caroselli ricchi, troppo densi per schede prodotto.

**Disciplina di saturazione (`C` in `oklch`):** non basta ruotare i gradi `H`. Il **60%** resta a bassa croma (`C ≤ 0.025`, superfici riposanti), il **30%** lavora soprattutto sul contrasto di luminosità `L` per garantire leggibilità (≥ 7:1 sui testi principali), e solo il **10%** porta saturazione (`C ≈ 0.06–0.11`) su CTA primarie, occhielli e divisori. Utile sia a @Designer UI/UX sul sito sia a @Social & Meta Ads su post e inserzioni.

---

## 19/12/2026: reel Instagram inviato da Michael (@uidesignmahsa)

### Form mobile a card calme, disclosure progressiva e controlli in zona pollice
**Fonte:** Mahsa Nasiri (@uidesignmahsa), https://www.instagram.com/reel/Dg0fKYGNkko/, 11/12/2026. Redesign di Google Calendar mobile in Figma, prima/dopo con scorrimento reale (0:50–0:57).

**Cosa mostra:** nella vista mese il menu a tendina del mese diventa una riga di chip orizzontali (`Jun Jul Aug Sep Oct Nov`) con l'anno in un piccolo menu (`2026`); sopra la griglia compaiono card scorrevoli dei prossimi impegni; i blocchi blu troncati diventano badge corti colorati (`Design`, `Lunch`, `Gym`); il selettore `Day / Week / Month` scende in una pillola flottante in basso a destra, accanto al `+`. Nella schermata «Nuovo evento»: titolo grande con controllo segmentato `Event | Task | Birthday` subito sotto, due tile affiancate `Inizio → Fine` al posto delle righe impilate, tre toggle permessi ospiti (`Modify event`, `Invite others`, `See guest list`) chiusi in una sola riga riassuntiva espandibile (`Guests can invite others` + chevron), fondo grigio chiarissimo con card bianche arrotondate (Google Meet in una card sua, impostazioni secondarie in due card calme).

**Perché funziona:**
- *Zona pollice + Fitts:* i controlli usati spesso stanno dove il pollice è già appoggiato, in basso a destra, e si raggiungono con un tocco.
- *Hick + disclosure progressiva:* si vede subito solo la scelta più comune, le altre restano un tocco più in là. Il form sembra più corto senza perdere funzioni.
- *Raggruppamento (vicinanza e regione comune):* ogni card bianca su fondo grigio è un "argomento", e l'occhio legge blocchi invece di una lista infinita.
- *Riconoscere invece di ricordare:* chip e tile mostrano il valore attuale (mese, orari), non un'etichetta da aprire.

**Quando usarla:** form mobili con molte opzioni (prenotazioni, iscrizioni, checkout, impostazioni), viste calendario o agenda, drawer filtri; quando poche opzioni coprono la maggior parte degli usi.
**Quando evitarla:** quando le opzioni nascoste sono obbligatorie o critiche (non vanno chiuse dentro una riga); con 2–3 campi in tutto (le card diventano rumore); su desktop la pillola flottante in basso perde senso; non far coprire contenuti o il pulsante carrello alla pillola.

**Come ricrearla:**
```html
<div class="canvas">
  <nav class="chip-rail" aria-label="Mese">
    <button aria-pressed="false">Giu</button><button aria-pressed="true">Lug</button><button aria-pressed="false">Ago</button>
  </nav>
  <section class="card">
    <div class="time-tiles"><div class="tile"><small>Inizio</small><b>10:00</b></div><span aria-hidden="true">→</span><div class="tile"><small>Fine</small><b>11:00</b></div></div>
  </section>
  <details class="card disclosure">
    <summary>Gli ospiti possono invitare altri</summary>
    <label><input type="checkbox"> Modificare l'evento</label>
    <label><input type="checkbox" checked> Invitare altri</label>
    <label><input type="checkbox" checked> Vedere la lista ospiti</label>
  </details>
  <div class="thumb-bar"><div class="seg"><button aria-pressed="false">Giorno</button><button aria-pressed="true">Mese</button></div><button class="fab" aria-label="Nuovo">+</button></div>
</div>
```
```css
.canvas{background:#F4F4F2;padding:16px;display:grid;gap:12px}
.card{background:#fff;border-radius:16px;padding:14px 16px}
.chip-rail{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.chip-rail button{flex:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #ddd;background:#fff;scroll-snap-align:start}
.chip-rail [aria-pressed=true]{background:#1f1f1f;color:#fff;border-color:transparent}
.time-tiles{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}
.tile{background:#F4F4F2;border-radius:12px;padding:10px}
.disclosure summary{min-height:44px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;list-style:none}
.disclosure summary::after{content:"›";transition:transform .2s}
.disclosure[open] summary::after{transform:rotate(90deg)}
.disclosure label{display:flex;justify-content:space-between;padding:10px 0}
.thumb-bar{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));display:flex;gap:8px;align-items:center}
.seg{display:flex;background:#fff;border-radius:999px;padding:4px;box-shadow:0 4px 16px rgb(0 0 0/.12)}
.seg button{min-height:40px;padding:0 14px;border-radius:999px;border:0;background:none}
.seg [aria-pressed=true]{background:#1f1f1f;color:#fff}
.fab{width:56px;height:56px;border-radius:50%;border:0;background:#1f1f1f;color:#fff;font-size:28px}
```
I colori sono segnaposto: in ogni progetto si usano i token della palette approvata. La riga riassuntiva va aggiornata col valore attuale (es. «Gli ospiti possono invitare altri»), non con un'etichetta generica.

**Compatibilità:**
- Benessere Zen: **solo il principio**. Utili il rail di pillole a 1 riga (collezioni, filtri rapidi), il raggruppamento calmo a card nei drawer filtri e la disclosure progressiva per le opzioni secondarie. Niente estetica SaaS/Google sul negozio: colori, raggi e tipografia restano quelli approvati (atmosfera esoterica cara a Simona); nessuna pillola flottante che copra il carrello.
- Don't Mind the Gap: **tenere**. Molto utile per form e portali delle lezioni (iscrizione, prenotazione, impostazioni) e per la vista calendario mobile delle lezioni (chip mesi, badge brevi, prossime lezioni in card).


---

## 20/12/2026: reference brand & sistema visivo inviata da Michael (@mr.brandstormer — Miramasa)

### Sistema di brand anti-cliché (da un attributo astratto a simbolo, palette e UI coerenti)
- **Categoria:** Gerarchia e attenzione / Brand & Visual System (reference per brand assessment e redesign).
- **Fonte:** Abhilash (`@mr.brandstormer`), 28/10/2026, «Ayurveda without another leaf logo — Miramasa», https://www.instagram.com/reel/DfCpF9kMHAc/
- **Cosa mostra:** Partendo da un brief di food delivery ayurvedico, il designer cerca i competitor su Google (tutti con foglie verdi, fiori di loto e mortai) e li scarta perché generici. Isola un solo concetto del brief (**Saggezza / Wisdom**), lo traduce in un **gufo geometrico monolineare con occhi chiusi** (meditazione/introspezione) su griglia simmetrica, abbinato a un wordmark serif minuscolo sottile (`miramasa`), una palette desaturata **oliva scuro + terracotta + crema/sabbia** (evitando il verde foglia tipico), foto editoriali con luce naturale su pietra/legno e touchpoint coerenti (packaging con marchio croppato in grande, tote color-block, insegna in ottone spazzolato, UI app bianca/pulita con card morbide e splash screen sfumato oliva → pesca).
- **Perché funziona:** Rompe il «sea of sameness» di categoria senza tradire il posizionamento: al posto di simboli letterali e abusati, usa un segno astratto proprietario leggibile a qualsiasi scala e ancora l'intera percezione di qualità su palette desaturata, tipografia editoriale e fotografia naturale coerente tra fisico e digitale.
- **Quando usarla:** Brand assessment, rebranding o redesign trasversale di siti e-commerce e profili social in settori saturi di cliché visivi (benessere, Ayurveda, esoterismo, cosmetica naturale).
- **Quando evitarla:** Micro-ritocchi di una singola schermata UI dove il brand system è già definito e validato.
- **Compatibilità:**
  - **Benessere Zen:** **reference chiave per il brand assessment e l'eventuale redesign** (`@Designer UI/UX`). Dimostra come portare Ayurveda ed esoterismo in territorio boutique/editoriale senza cadere in foglie verdi, gradienti viola, font fantasy o fondi neri piatti dove le pietre spariscono.
  - **Don't Mind the Gap:** utile solo come metodo generale di posizionamento visivo anti-cliché.


---

## 20/12/2026: reel Instagram inviato da Michael (@ayzz.thedesigner)

### Filo conduttore visivo unico, ritmo chiaro/scuro e taglio della fuffa su landing page
- **Categoria:** Gerarchia e attenzione.
- **Fonte:** Abdul Mutakabar Ayaz (`@ayzz.thedesigner`), 08/10/2026, «Review and redesign Ep.07 — Ads agency website», https://www.instagram.com/reel/DePYTBVi8DA/
- **Cosa mostra:** Prima/dopo completo di una landing page da agenzia ads generata con IA (fondo nero e oro piatto, titolo vago *«Entrust your growth»*, card metriche sbilanciate, sezione inutile sul nome del brand, zero recensioni). Nel redesign: (1) headline diretta sull'offerta (*«Turn ads into paying customers»*) + CTA pillola ad alto contrasto; (2) sfondo chiaro neutro per la maggior parte della pagina, con **sezioni scure mirate** (sezione Problema e Footer) per creare ritmo allo scorrimento; (3) **un solo motivo visivo ricorrente** (il nastro giallo *«ADVERTISEMENT»*) che appare nell'hero 3D, guida lo sguardo lungo i 4 step del processo (`01–04`) e chiude il footer; (4) tipografia Serif editoriale sui titoli + Sans pulito sul corpo; (5) testimonianze costruite come **cartelline fisiche con linguetta** (metà alta bianca con stelle/testo, metà bassa accento con autore).
- **Perché funziona:** Quasi tutto l'effetto «professionale» nasce da 3 decisioni strutturali, non da decorazioni complesse: tagliare le sezioni che non vendono, far fare storytelling a una sola metafora visiva coerente dall'hero al footer, e alternare superfici chiare e scure per segnare il cambio di argomento durante lo scroll.
- **Quando usarla:** Landing page, homepage di servizio/brand, pagine di lancio o redesign dove il sito attuale sembra un template generico.
- **Quando evitarla:** Pagine prodotto/checkout dove elementi grafici troppo teatrali (nastri, 3D) ruberebbero spazio alla foto reale del prodotto o alla CTA.
- **Come ricrearla (bozza CSS per ritmo chiaro/scuro + card testimonianza a cartellina):**
```css
/* Ritmo sezioni chiaro / scuro con token coerenti */
.section-light { background: var(--surface-light, #F5F4F0); color: var(--ink-dark, #161614); }
.section-dark  { background: var(--surface-dark, #141312); color: var(--ink-light, #F5F4F0); }

/* Card testimonianza stile cartellina con linguetta */
.folder-card { position: relative; border-radius: 16px; overflow: hidden; border: 1px solid rgba(0,0,0,.08); }
.folder-card__body { background: #FFFFFF; padding: 24px; color: #161614; }
.folder-card__footer { background: var(--accent-10, #F5B82E); padding: 14px 24px; font-weight: 600; color: #161614; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere i principi** (headline concreta al posto di frasi vaghe, ritmo cromatico tra sezioni chiare/scure, un solo gesto visivo ricorrente coerente col brand — mai nastro giallo/3D da agenzia ads).
  - **Don't Mind the Gap:** ottimo riferimento per eventuali landing di presentazione corsi/lezioni (ritmo chiaro/scuro, processo in 4 step, social proof chiara).

---

## 20/12/2026: giro giornaliero su X e Instagram (Atlante UI/UX)

### Recensione anti-obiezione in card subito sotto il bottone «Aggiungi al carrello»
- **Categoria:** Gerarchia e attenzione / Feedback e conferma.
- **Fonte:** Oliver Kenyon (`@oliverkenyon`), 19/12/2026, https://x.com/oliverkenyon/status/2134351005634404474 e https://x.com/oliverkenyon/status/2134260202341831140
- **Cosa mostra:** Prima/dopo su due schede prodotto mobile reali (aspirapolvere senza fili e salopette impermeabile bimbi). Prima: sotto «Add to cart» ci sono solo accordion chiusi o spazio vuoto, mentre le 2.140 / 1.204 recensioni stanno sepolte nove schermate più in basso. Dopo: 1 o 2 recensioni brevi e verificate stanno dentro una card leggermente tinta subito sotto la CTA, completamente leggibili senza scroll né troncamenti (citazione, stelle, nome, «Verified buyer»). Nel test sull'aspirapolvere (+$63.735/mese, +$0,43/sessione), le due citazioni non sono lodi generiche ma rispondono alle due paure emerse dal sondaggio post-acquisto (peli lunghi nella spazzola e svuotamento del contenitore).
- **Perché funziona:** Le recensioni in fondo alla pagina arrivano dopo che il visitatore ha già deciso o abbandonato. Una citazione mirata sotto il bottone intercetta l'obiezione nel punto esatto della scelta e sposta la voce dal brand («te lo dico io che dura») a chi ha già pagato.
- **Quando usarla:** Schede prodotto e-commerce e pagine di iscrizione/servizio dove conosci le 1-2 esitazioni ricorrenti reali dei clienti (durata, fragilità, taglia, resa).
- **Quando evitarla:** Con recensioni generiche («ottimo prodotto, spedizione veloce») che non sciolgono alcun dubbio, oppure tagliando una recensione lunga con «…» invece di sceglierne una breve.
- **Come ricrearla (HTML + CSS):**
```html
<div class="buy-box">
  <button class="btn-atc" type="button">Aggiungi al carrello</button>
  <figure class="atc-proof">
    <blockquote>«Terzo inverno, secondo figlio, ancora intatta. Le ginocchia non si sono mai bucate.»</blockquote>
    <figcaption>
      <span class="stars" aria-label="5 su 5">★★★★★</span>
      <span>Anna P. · Acquisto verificato</span>
    </figcaption>
  </figure>
</div>
```
```css
.buy-box { display: grid; gap: 12px; }
.atc-proof {
  margin: 0;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--surface-tint, #F6F3EE);
  border: 1px solid rgba(0, 0, 0, .06);
}
.atc-proof blockquote { margin: 0 0 8px; font-size: 0.9375rem; line-height: 1.45; }
.atc-proof figcaption { display: flex; align-items: center; gap: 8px; font-size: 0.8125rem; opacity: .78; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Ottima sulle schede prodotto di punta (incensi artigianali, pietre, bracieri, mazzi tarocchi) usando solo recensioni reali che sciolgono un dubbio vero (fragilità spedizione, intensità profumo, autenticità). Restare sui token colore/tipografia approvati.
  - **Don't Mind the Gap:** **tenere**. Molto utile sotto la CTA di prenotazione o iscrizione a un corso con una citazione breve di uno studente sull'obiezione più frequente.

### Tabella comparativa con sole righe misurabili e vincibili
- **Categoria:** Gerarchia e attenzione / Bersagli e numero di scelte.
- **Fonte:** Oliver Kenyon (`@oliverkenyon`), 19/12/2026, «CRO Quick Win #48», https://x.com/oliverkenyon/status/2134304988113342616
- **Cosa mostra:** Esempio di tabella prodotto «How we compare» a due colonne (*Brewline* vs *Typical pods*), con la colonna propria evidenziata da intestazione ad alto contrasto e fondo leggermente tinto, e sole 4 righe verificabili: costo per tazza (`38p` vs `52p`), tostatura (`7 days` vs `Unknown`), capsule compostabili (spunta verde vs X rossa), disdetta libera (spunta verde vs X rossa). Nessuna riga di riempimento dove entrambi hanno la spunta e nessun competitor citato per nome.
- **Perché funziona:** Riduce il confronto a 4-6 fatti verificabili ordinati per importanza, rendendo la scelta immediata. Confrontarsi con la categoria generica (*«Altri brand»*, *«Alternative comuni»*) evita rischi legali e lascia che ogni lettore ci proietti il proprio termine di paragone.
- **Quando usarla:** Sotto le recensioni in scheda prodotto o come sezione dedicata in una landing page, quando il prodotto/servizio ha differenze oggettive e misurabili.
- **Quando evitarla:** Con criteri vaghi non verificabili («qualità premium»), righe in cui tutti prendono la spunta, o prezzi fuorvianti (se l'alternativa costa meno, o si omette il prezzo o si mostra il costo per uso).
- **Come ricrearla (HTML + CSS):**
```html
<table class="compare-win">
  <thead>
    <tr>
      <th scope="col" class="sr-only">Criterio</th>
      <th scope="col" class="is-us">Il nostro prodotto</th>
      <th scope="col">Alternative comuni</th>
    </tr>
  </thead>
  <tbody>
    <tr><th scope="row">Costo per utilizzo</th><td class="is-us"><strong>0,38 €</strong></td><td>0,52 €</td></tr>
    <tr><th scope="row">Lotto fresco entro</th><td class="is-us"><strong>7 giorni</strong></td><td>Non dichiarato</td></tr>
    <tr><th scope="row">Materiale compostabile</th><td class="is-us" aria-label="Sì">✓</td><td aria-label="No">✕</td></tr>
  </tbody>
</table>
```
```css
.compare-win { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 0.9375rem; }
.compare-win th, .compare-win td { padding: 12px 14px; border-bottom: 1px solid rgba(0, 0, 0, .08); text-align: center; }
.compare-win tbody th { text-align: left; font-weight: 500; }
.compare-win thead .is-us { background: var(--ink-dark, #161614); color: #fff; border-radius: 10px 10px 0 0; }
.compare-win tbody .is-us { background: var(--surface-tint, #F6F3EE); }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve**. Utile su landing o schede di punta dove ingredienti naturali, lavorazione artigianale o resa fanno una differenza misurabile rispetto ai prodotti industriali.
  - **Don't Mind the Gap:** **tenere**. Perfetta su landing corsi per confrontare lezioni personalizzate con app generiche o classi tradizionali affollate.

### Overshooting (bilanciamento ottico tra forme curve e forme squadrate)
- **Categoria:** Gerarchia e attenzione.
- **Fonte:** `@designs_by_max`, 08/10/2026, «Design Rule in 10 Seconds: Overshooting», https://www.instagram.com/designs_by_max/reel/DeOqU0RhHKl/ (video analizzato fotogramma per fotogramma).
- **Cosa mostra:** Un quadrato e un cerchio entrambi di `300 px` affiancati dentro guide tratteggiate: pur avendo dimensioni matematiche identiche, il cerchio sembra più piccolo perché manca di massa agli angoli. Ingrandendo il cerchio di circa il **3%–5%** (così da superare leggermente le linee orizzontali del quadrato), i due elementi risultano finalmente bilanciati all'occhio. Il reel mostra poi tre applicazioni UI dirette: un campo input rettangolare accanto a un bottone Play circolare leggermente più alto; un avatar tondo che deborda di poco sopra la prima e sotto la seconda riga di testo; le lettere `H O` dove la `O` supera le guide della `H`.
- **Perché funziona:** L'occhio umano giudica la dimensione dall'area percepita (massa visiva), non dal riquadro geometrico in pixel. L'allineamento matematico rigido fa sembrare icone tonde, avatar e bottoni circolari più piccoli o «incassati» accanto a elementi rettangolari.
- **Quando usarla:** Quando affianchi elementi circolari/curvi a rettangoli o testo (bottone circolare accanto a input, avatar accanto a due righe di testo, icone tonde e quadrate nella stessa barra, badge rotondi).
- **Quando evitarla:** Oltre il 5% (il cerchio inizia a sembrare davvero più grande anziché pari) o dentro contenitori con `overflow: hidden` stretti dove il debordo verrebbe tagliato.
- **Come ricrearla (CSS):**
```css
:root { --optical-overshoot: 1.04; } /* ~3%–5% per forme circolari */

.input-row { display: flex; align-items: center; gap: 10px; --ctrl-h: 44px; }
.input-row input { height: var(--ctrl-h); padding: 0 14px; border-radius: 10px; }
.input-row .btn-circle {
  width: calc(var(--ctrl-h) * var(--optical-overshoot));
  height: calc(var(--ctrl-h) * var(--optical-overshoot));
  border-radius: 50%;
  flex: none;
}
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Dettaglio di rifinitura invisibile ma decisivo per icone, bottoni circolari accanto a input/ricerca e badge tondi.
  - **Don't Mind the Gap:** **tenere**. Utile per avatar accanto ai nomi/righe di testo e set di icone miste nei portali lezioni.

---

## 9. Brand Identity, Logo & Sistemi Visivi

*(Categoria aperta il 20/12/2026 su richiesta di Michael per allargare l'atlante anche a brand identity, logo design, redesign e sistemi visivi ad alto craft. Vedi anche la reference di @mr.brandstormer — Miramasa sopra nella sezione del 20/12/2026.)*

### Monogramma in spazio negativo («Difference») + sistema visivo a concetto unico (BlueHybrid)
- **Fonte:** `@tjscreates` (Tom Stevens) — [Reel Instagram](https://www.instagram.com/reel/DdJJLgjtdr_/), 11/09/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Partendo da una sovrapposizione goffa delle lettere `B` e `H`, applica il metodo di fusione *Difference* in Illustrator su fondo nero, allinea la barra centrale della `H` a quella della `B` e arrotonda gli angoli dei tracciati: ne esce un unico blocco bianco leggibile come `B` il cui spazio negativo interno disegna una `H` netta. Lo stesso concetto (*«bridging strategy and execution — from blueprint to build»*) comanda poi tutto il sistema: linee geometriche bianche sottili stile progetto tecnico (*blueprint*) sopra foto architettoniche, slide da palco, billboard, tote con pattern monogramma, hero web in dark mode con gradiente blu elettrico e UI card scura con grafico lineare minimale.
- **Perché funziona:** Un solo principio strutturale (spazio negativo + *blueprint*) genera coerenza immediata dal logo fino al sito web e ai materiali fisici, evitando decorazioni casuali. La fusione *Difference* fa emergere geometrie che disegnando a mano libera sarebbero pesanti o forzate.
- **Quando usarla / quando evitarla:** Ottima per monogrammi a due lettere (tech, consulenza, studi, brand contemporanei) e per costruire sistemi visivi che devono reggere sia su web dark mode sia su stampa/merch. Da evitare se il brand richiede un segno organico/artigianale o se il monogramma deve funzionare a dimensioni microscopiche (< 16px) dove gli intagli sottili si chiudono.
- **Come ricrearla (flusso Illustrator / SVG):**
  1. Imposta due lettere geometriche bold bianche su sfondo nero e sovrapponile allineando una barra strutturale comune (es. la traversa centrale di `H` e `B`).
  2. Applica il metodo di fusione *Difference* (o *Pathfinder → Exclude*) per trasformare l'intersezione in spazio negativo.
  3. Converti in tracciati, rifinisci gli angoli interni/esterni con raggio coerente e testa il segno in positivo, negativo, pattern ripetuto e favicon 16px.

---

## 20/12/2026: reel Instagram inviato da Michael (@memorisely)

### Gerarchia bottoni a 3 livelli + Progressive Disclosure (6 → 4 azioni) e icone di lista depotenziate
- **Fonte:** `@memorisely` (Memorisely) — [Reel Instagram](https://www.instagram.com/reel/DgsJW_qti_g/), 08/12/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Gerarchia e attenzione / Bersagli e numero di scelte
- **Cosa mostra:** Redesign live di una schermata home di app banking mobile. *Prima:* 6 bottoni azione in fila tutti identici in stile primario pieno (`#2A755D`, icona bianca) e sotto una lista transazioni dove ogni voce ha un pallino pieno dello stesso verde primario. *Dopo:* le azioni scendono da 6 a 4 raggruppando le 3 meno frequenti (*Statement, Insights, Settings*) dietro un bottone `More` che apre un bottom sheet; restano **1 solo Primary** (*Send*, riempimento pieno), **2 Secondary** (*Add money, Request*, sfondo neutro chiaro + icona brand) e **1 Tertiary** (*More*, sfondo bianco + bordo sottile neutro). Nella lista transazioni i pallini primari spariscono: al loro posto il logo riconoscibile dell'azienda + un mini badge direzionale in basso a destra (freccia su scura per uscite, freccia giù verde per entrate).
- **Perché funziona:** Se tutti i bottoni (e perfino le icone decorative della lista) usano lo stesso riempimento pieno ad alto contrasto, nessuno comanda davvero e l'utente deve leggere ogni etichetta per capire cosa conta. Separare in Primary / Secondary / Tertiary, tagliare a 4 azioni visibili con *progressive disclosure* e togliere il colore primario dalle icone di lista abbatte il carico cognitivo all'istante.
- **Quando usarla / quando evitarla:** Ottima in barre azioni mobile, dashboard, schede prodotto con più CTA e liste con icone ripetitive (perfetta sia per Benessere Zen sia per i portali Don't Mind the Gap). Da evitare nascondere dentro «Altro» un'azione critica che l'utente usa a ogni visita.
- **Come ricrearla (bozza CSS pronta da adattare):**
```css
/* Scala a 3 pesi per una barra azioni: 1 Primary, N Secondary, 1 Tertiary */
.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  font-weight: 600;
  border: 1px solid transparent;
}
.action-btn--primary {
  background: var(--brand-primary, #2A755D);
  color: #FFFFFF;
}
.action-btn--secondary {
  background: var(--surface-muted, #EEF0F2);
  color: var(--brand-primary, #2A755D);
}
.action-btn--tertiary {
  background: transparent;
  border-color: var(--border-subtle, #D0D5DD);
  color: var(--brand-primary, #2A755D);
}

/* Avatar lista con mini-badge di stato (evita pallini in colore primario) */
.tx-avatar { position: relative; width: 40px; height: 40px; }
.tx-avatar__badge {
  position: absolute; right: -2px; bottom: -2px;
  width: 16px; height: 16px; border-radius: 50%;
  background: #FFFFFF; border: 1px solid #E5E7EB;
  display: grid; place-items: center; font-size: 10px;
}
```

---

## 20/12/2026: reel Instagram inviato da Michael (@brandsbyrobin)

### One-Concept Method per brand identity: scelta sulle moodboard prima del logo + deck in 10 slide
- **Fonte:** `@brandsbyrobin` (Robin Son) — [Reel Instagram](https://www.instagram.com/reel/DhDe7kPtI8d/), 17/12/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Metodo operativo (illustrato sul caso *The Plug House*) per eliminare il doppio errore classico nel branding: (1) mostrare 3 loghi nudi porta il cliente a scegliere senza vedere il sistema («uniamo il logo 1 col 3») e poi cambiare idea; (2) costruire 3 identità complete butta via due terzi del lavoro e paralizza il cliente. La terza via sposta la scelta **prima del disegno**: si presentano **2–3 moodboard** strutturate con una colonna di specifiche a sinistra (*Style, Color, Typography, Graphic Elements*) e una **griglia 3×3** di reference visive a destra. Solo quando il cliente approva una direzione si progetta **un solo concetto completo** presentato in un deck ordinato in 10 tappe (*Project Overview, About the Brand, Brand Positioning, Competitor Overview, Brand Strategy, Brand Design, Primary Logo, Brand Assets, Colour & Typography, Brand Application*) seguito da un modulo di feedback mirato per eventuali ritocchi.
- **Perché funziona:** Chiude il divario di immaginazione (*imagination gap*) prima di investire ore di produzione: cliente e designer si allineano su tono, palette, font ed elementi grafici a basso costo, così la presentazione finale arriva come realizzazione fedele di una scelta già condivisa e ottiene spesso approvazione al primo colpo.
- **Quando usarla / quando evitarla:** Ottima per progetti di branding, redesign di identità, lavori freelance o con stakeholder non-designer (utile anche internamente per Benessere Zen prima di disegnare mockup completi). Da evitare solo quando il committente richiede espressamente da contratto più proposte esplorative finali (es. gare d'agenzia).
- **Come applicarla (scaletta operativa pronta da riusare):**
  1. **Discovery:** call + questionario breve → 1 pagina di strategia (nome, offerta, tagline, posizionamento).
  2. **Direzione creativa (scelta qui):** 2–3 moodboard ciascuna con scheda 4 voci (*Style / Color / Typography / Graphic Elements*) + griglia 3×3 di immagini/texture/font.
  3. **Sviluppo del singolo concetto + deck 10 slide:** *Project Overview → About → Positioning → Competitors → Strategy → Brand Design → Primary Logo → Brand Assets → Colour & Typography → Brand Application* (tavole con il logo applicato sulla palette reale).
  4. **Feedback strutturato:** scheda breve con domanda secca (*«C'è qualcosa da modificare?»* Sì/No + note puntuali) per iterare sul singolo concetto senza ripartire da zero.

---

## 20/12/2026: reel Instagram inviato da Michael (@sarjoey)

### Iniziale-simbolo dentro il wordmark (eliminare l'icona separata) — Glaze
- **Fonte:** `@sarjoey` (Sarjoey) — [Reel Instagram](https://www.instagram.com/reel/DeKoHWpxfGX/), 06/10/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Redesign del logo *Glaze — Cinnamon Bun Cafe*. *Prima:* rettangolo rosa, scritta corsiva rossa con contorno bianco e un'icona cartoon del cinnamon bun incollata a parte sopra la «e». *Dopo:* elimina del tutto l'icona separata e parte in **bianco e nero** da un wordmark sans-serif bold leggermente inclinato (`Glaze`). Lavorando sui nodi vettoriali della `G` maiuscola, prolunga la curva superiore verso l'interno in una spirale che richiama il cinnamon bun dentro lo spazio negativo della lettera; poi rifinisce leggermente il terminale inferiore della `e` finale per dare equilibrio visivo e incastra il descrittore `CINNAMON BUN CAFE` (maiuscoletto bold pulito) sotto le sole lettere `laze`, lasciando respiro alla `G`. Palette a 2 colori netti (rosso ciliegia e rosa tenue) con **inversione di polarità** tra logo 2D (fondo rosso, scritta rosa) e insegna fisica 3D (facciata rosa, lettere in rilievo rosse).
- **Perché funziona:** Fondere il prodotto dentro l'iniziale elimina la ridondanza «scritta + disegnino separato» e regala gratis un **marchio autonomo** (la sola `G` funziona già come avatar, favicon, timbro o packaging). Modificare solo l'iniziale e un micro-dettaglio di chiusura evita l'effetto «font troppo decorato» che compromette la leggibilità.
- **Quando usarla / quando evitarla:** Ottima per brand di retail, food, cosmetica, gioielleria o negozi dove il nome ha un'iniziale forte che può ospitare il simbolo del brand e reggere anche da sola in piccolo. Da evitare se il simbolo inserito nella lettera la rende illeggibile (l'utente deve leggere la lettera prima di notare il gioco visivo).
- **Come applicarla (flusso pratico):**
  1. Costruisci il wordmark prima solo in **nero su bianco**, partendo da una base tipografica solida (senza contorni o box inutili).
  2. Integra il simbolo **in una sola lettera chiave** (di solito l'iniziale) usando lo spazio negativo interno, e verifica che la lettera resti leggibile anche a 24 px.
  3. Bilancia con un solo micro-richiamo (es. un terminale di chiusura) invece di modificare ogni glifo, e allinea l'eventuale payoff sotto la parte centrale/finale lasciando libera l'iniziale-simbolo.
  4. Testa subito la **versione invertita** (chiaro su scuro / scuro su chiaro) su un'applicazione reale (insegna, packaging, header).

---

## 20/12/2026: reel Instagram inviato da Michael (@abiconnick)

### Niente micro-dettagli dentro il logo: test in piccolo + fusione di 2 concetti in forme piene (SCRIPT MEET)
- **Fonte:** `@abiconnick` (Abi Connick) — [Reel Instagram](https://www.instagram.com/reel/Dgz5mFGISdZ/), 11/12/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Iterazione in 3 passaggi sul logo *SCRIPT MEET* per dimostrare cosa succede quando si riempie un logo di dettagli sottili. *Tentativo 1:* monogramma `SM` con linee parallele interne sottili e una `M` trasformata in matita con righette verticali → appena rimpicciolito, i tratti si impastano. *Tentativo 2:* parte da 4 *Brand Words* (*Pencil, Clean, Writing, Speech*), passa a un font **Slab Serif** coerente con la sceneggiatura (*Writing*) e trasforma la `I` di `SCRIPT` in una matita con righette interne → di nuovo illeggibile in piccolo. *Soluzione finale:* abbandona tutte le linee sottili e fonde **fumetto + punta di matita** solo con forme piene e spazio negativo (`SCRIPT` dentro un fumetto rettangolare pieno teal; `MEET` sotto; la codina triangolare del fumetto entra in un intaglio a V sulla cima della `M` con un triangolino teal in punta, disegnando una punta di matita netta).
- **Perché funziona:** Un logo deve reggere su favicon, etichette, punzoni e stampa piccola; le linee parallele ravvicinate si chiudono e perdono contrasto. I dettagli ricchi vanno spostati sul **resto del sistema visivo** (pattern, illustrazioni, packaging), lasciando al logo solo masse nette e spazio negativo leggibile — oppure affiancando sempre una variante semplificata per il piccolo formato.
- **Quando usarla / quando evitarla:** Regola universale per qualunque logo (incluse identità con illustrazioni/sigilli come Benessere Zen: se si usa un sigillo ricco in grande, serve sempre una riduzione a masse piene per header/favicon/punzone). Da evitare solo quando il marchio è destinato esclusivamente a una singola stampa monumentale e mai a formati ridotti.
- **Come applicarla (check rapido prima di approvare un logo):**
  1. Estrai 3–4 *Brand Words* e scegli la famiglia tipografica da lì (es. Slab Serif = sceneggiatura/macchina da scrivere).
  2. Rimpicciolisci subito il logo a **16–24 px** (o ~1,5 cm su carta): ogni tratto sottile che si impasta o scompare va eliminato o sostituito con una forma piena / intaglio in spazio negativo.
  3. Se il brand richiede ricchezza ornamentale, spostala su pattern/cornici/packaging o prepara una **versione semplificata dedicata** al piccolo formato.

---

## 20/12/2026: reel Instagram inviato da Michael (@levilayernn)

### Smart Sticky Header (sparisce allo scroll in giù, rientra in ≤ 0.3s allo scroll in su)
- **Fonte:** `@levilayernn` (Levi | E-commerce Web Designer · CRO) — [Reel Instagram](https://www.instagram.com/reel/DgCbBRSoaXl/), 22/11/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Gerarchia e attenzione / Origine e continuità
- **Cosa mostra:** Confronto A/B su pagina prodotto mobile e riepilogo del test reale di **Joseph Joseph** (19 giorni, traffico diviso sullo stesso store, desktop e tablet) tra tre comportamenti di header:
  1. **Sempre fisso (*Fixed*):** ruba continuamente il 5–10% superiore dello schermo coprendo foto, recensioni e prezzo mentre l'utente esplora il prodotto.
  2. **Non fisso (*Scrolls away*):** sparisce del tutto scorrendo → **-15% add to basket** (menu, ricerca e carrello diventano scomodi da raggiungere).
  3. **Smart Sticky (*Hides & returns*):** scivola fuori schermo quando l'utente scorre verso il basso per guardare il prodotto e rientra in **0.3 secondi** appena l'utente accenna a risalire → **+6% acquisti** e **+15.5% ricavo per visitatore**.
- **Perché funziona:** Chi scorre verso il basso è in modalità lettura/esplorazione del prodotto e vuole campo visivo libero; chi accenna uno scroll verso l'alto sta cercando navigazione, ricerca o carrello. L'header compare solo quando serve e rientra abbastanza in fretta (< 300 ms) da non sembrare in ritardo.
- **Quando usarla / quando evitarla:** **Alta priorità per Benessere Zen** (soprattutto su mobile e schede prodotto/collezione, dove l'header fisso + eventuali barre annuncio mangiano spazio verticale prezioso). Evitare di nasconderlo quando il menu, la ricerca o il drawer del carrello sono aperti, e applicare sempre una soglia minima di scroll (`~10 px`) + protezione dal rimbalzo iOS (`scrollY <= 0`).
- **Come ricrearla (bozza pronta da adattare):** codice CSS + JS completo in `codice/smart-sticky-header.js` (`transform: translateY(-100%)`, transizione `280ms cubic-bezier(0.22, 1, 0.36, 1)`, `prefers-reduced-motion` rispettato).

---

## 20/12/2026: profilo e reel Instagram inviati da Michael (@cj.cawley.design)

### «Tieni l'idea, cambia il sentimento»: postura, sottrazione e storytelling fisico (Rabbit Foot)
- **Fonte:** `@cj.cawley.design` (CJ Cawley) — [Reel Instagram](https://www.instagram.com/reel/Det_ygli33a/), 20/10/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Rebrand di *Rabbit Foot* (casa di produzione film indipendente di Austin che vuole sedersi al tavolo di Netflix/Disney). Il vecchio logo aveva già un'idea fortissima (un coniglio con mannaia che si taglia la zampa per «crearsi la propria fortuna»), ma la postura rannicchiata, l'occhio spalancato, i bordi sporchi stile timbro e la zampa mozzata col sangue comunicavano paura, debolezza e gore amatoriale. CJ tiene **esattamente la stessa idea** e ribalta la percezione con 3 interventi: (1) trasforma la silhouette in un **salto dinamico in avanti** con curve vettoriali nette, orecchie indietro, via l'occhio impaurito e **spazio negativo** pulito per separare gli arti (più stellina intagliata nella lama); (2) **sottrae il letteralismo macabro** (niente sangue né zampa a terra: la gamba posteriore termina semplicemente netta alla caviglia, *suggerendo* il sacrificio); (3) porta il concetto sul touchpoint più banale, stampando il coniglio nero su **3 biglietti da visita arancione neon** affiancati e tagliandoli fisicamente in tre, così ogni fondatore porta un pezzo del marchio.
- **Perché funziona:** Nei rebrand l'errore d'ego più comune è buttare un concetto che funziona già solo per «mettere la propria firma». Spesso il problema non è l'idea ma la **postura della silhouette** e il troppo letteralismo: togliere dettagli grafici inutili e lavorare sulla direzione del movimento cambia del tutto il posizionamento percepito (da amatoriale a deciso/professionale).
- **Quando usarla / quando evitarla:** Preziosa per ogni rebrand in cui il simbolo storico del brand è già giusto nel significato (es. il gufo = saggezza per Benessere Zen) ma datato o debole nell'esecuzione: prima di inventare un soggetto nuovo, chiediti come cambiare postura, pulizia delle curve e grado di sintesi. Da evitare solo quando il concetto originale è davvero fuori posizionamento rispetto al target futuro.
- **Come applicarla (check in 3 domande su un rebrand):**
  1. **L'idea di base funziona già?** Se sì, proteggila e lista gli aggettivi negativi che trasmette l'esecuzione attuale vs quelli desiderati.
  2. **Postura e sottrazione:** cosa comunica la silhouette anche senza faccia/dettagli? Cosa puoi *suggerire* invece di disegnarlo letteralmente?
  3. **Touchpoint narrativo:** esiste un supporto quotidiano (biglietto da visita, etichetta, cartolina nell'ordine, packaging) che può incarnare fisicamente la storia del marchio?

---

## 20/12/2026: profilo e reel Instagram inviati da Michael (@tohidgolkar)

### Wordography — «Una parola, una sola modifica tipografica» (riduzione estrema per wordmark)
- **Fonte:** `@tohidgolkar` (Tohid Golkar) — [Reel Instagram](https://www.instagram.com/reel/DgpDgMmRxPd/), 07/12/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Serie di 7 wordmark minimali costruiti in tempo reale partendo da un semplice sans-serif geometrico antracite su grigio chiaro, applicando **un'unica mossa chirurgica** a una lettera o allo spazio:
  1. `isolate` — stacca solo la `i` a sinistra aprendo un blocco di spazio negativo (kerning = significato).
  2. `alzheimer` — maschera a sfumatura lineare progressiva fino allo 0% di opacità.
  3. `BARREL` — toglie l'asta verticale della `E` e usa 5 barre orizzontali di lunghezza bombata come le doghe di una botte.
  4. `EARTHQUAKE` — faglia a zig-zag diagonale dentro la `Q` con slittamento verticale delle due metà.
  5. `jail` — duplica l'asta verticale della `l` a passo regolare ai lati di `jai` creando le sbarre.
  6. `Battle` — ruota le due `t` in sensi opposti finché gli steli si incrociano a X come due spade.
  7. `PISA` — inclina la sola `I` tenendone ferma la base sulla baseline.
- **Perché funziona:** Il difficile nel design di un wordmark non è disegnare di più, ma **sapere quale singolo micro-intervento basta** e fermarsi subito lì. Toccare 1 solo glifo (o 1 spazio) mantiene la leggibilità al 100% e genera un'idea visiva istantanea che funziona anche in un solo colore e a dimensioni ridotte.
- **Quando usarla / quando evitarla:** Ottima per wordmark puri (senza simbolo separato), naming concettuali, campagne editoriali, packaging minimal e studi creativi. Da evitare quando il gioco visivo costringe a storpiare più lettere compromettendo la lettura immediata del nome.
- **Come applicarla (disciplina operativa):**
  1. Scrivi il nome del brand in un font pulito, neutro e monocromatico (niente icone attorno).
  2. Cerca **un solo punto di leva**: un kerning (`isolate`), un taglio (`EARTHQUAKE`), una rotazione (`Battle`, `PISA`), una sostituzione strutturale di 1 glifo (`BARREL`) o la ripetizione di un tratto già presente (`jail`).
  3. Appena l'idea si legge, **fermati**: non aggiungere un secondo effetto né decorare altre lettere.

---

## 20/12/2026: reel Instagram inviato da Michael (@lucyedendesign)

### Logo Redesign — «Integra i simboli, togli cornice e sottotitolo» (caso Stable Suds)
- **Fonte:** `@lucyedendesign` (Lucy Eden | Brand Designer) — [Reel Instagram](https://www.instagram.com/reel/De9cpAPCCdx/), 26/10/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Redesign completo del logo *Stable Suds* (lavanderia equina). Il "prima" impilava un ferro di cavallo enorme come cornice, uno sfondo azzurro pieno di bolle sconnesse, scritta rosa con contorno blu spesso + ombra portata e sottotitolo `EQUINE LAUNDRY`. Il "dopo" elimina cornice, sfondo, ombra, rosa e sottotitolo, trasformandolo in un wordmark compatto blu scuro + 2 submark circolari in polarità invertita.
- **Perché funziona (le 6 mosse di craft):**
  1. **Aprire i contatori in B/N invece di cambiare font:** mantiene il carattere giocoso originale ma allarga gli spazi negativi interni (es. occhiello della `b`) intervenendo sui punti Bézier così resta leggibile anche in piccolo.
  2. **Stringere il leading (interlinea):** avvicina `Stable` e `Suds` per trasformare due righe slegate in un blocco unico.
  3. **Degradare l'icona-cornice a dettaglio integrato:** il ferro di cavallo gigante smette di schiacciare il testo e sostituisce la `u` in `Suds`.
  4. **Fondere la texture sui bordi:** invece di uno sfondo staccato di bolle, aggiunge piccole bolle lungo il contorno esterno delle lettere.
  5. **Tagliare il sottotitolo descrittivo:** *«Your logo doesn't need to explain what you do»* — via `EQUINE LAUNDRY`, via outline + drop shadow e palette ridotta a monocromatico blu scuro + azzurro/bianco.
  6. **Derivare 2 submark circolari in doppia polarità:** ferro di cavallo dentro una bolla (con un singolo arco bianco di riflesso), in versione scuro-su-chiaro e chiaro-su-scuro per avatar e favicon.
- **Quando usarla / quando evitarla:** Checklist d'oro ogni volta che un logo è "sovraccarico" (cornice + sfondo + testo + tagline + troppi effetti) o quando un cliente vuole infilare dentro il marchio sia il simbolo sia la spiegazione del mestiere. Non serve se il brand è già un wordmark puro essenziale.

---

## 20/12/2026: secondo reel @levilayernn inviato da Michael

### Add-to-Cart: mai redirect al carrello, conferma persistente anti-doppio-clic (studio NN/g)
- **Fonte:** `@levilayernn` (Levi | E-commerce Web Designer · CRO) — [Reel Instagram](https://www.instagram.com/reel/Dfp2HSAIQ03/), 12/11/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Feedback e conferma
- **Cosa mostra:** Confronto A/B basato sullo *Shopping Study* del Nielsen Norman Group (NN/g) tra: (B) redirect immediato alla pagina carrello dopo il clic su *Add to bag*, (A-sbagliato) slide-in cart drawer che sparisce da solo dopo 1 secondo, e (A-vincente) slide-in drawer che resta visibile con foto, variante, prezzo, stepper quantità e due azioni chiare (*Checkout* e *Keep shopping*).
- **Perché funziona:** Il redirect al carrello regge solo se compri 1 solo articolo; appena il carrello è multi-prodotto, spezza il flusso e obbliga a tornare indietro e ritrovare la posizione di scroll. D'altro canto, un feedback che sparisce dopo 1 secondo crea incertezza (*«Ha funzionato?»*) e spinge l'utente a cliccare due volte trovandosi 2 pezzi al checkout.
- **Quando usarla / quando evitarla (e alternativa inline non-disruptive):**
  - Regola ferrea: **mai buttare fuori l'utente dalla pagina** e **mai far sparire la conferma senza lasciare traccia**.
  - Se un cart drawer al 70% dello schermo risulta troppo invasivo (es. navigazione rapida multi-articolo in griglia su Benessere Zen), l'alternativa non è un flash effimero ma una **macchina a stati inline sul pulsante** (`idle → loading → Aggiunto ✓ → stato persistente tipo stepper - 1 + o badge quantità sul bottone`) abbinata al badge carrello animato in header e, se serve, a una mini-pillola discreta `Vedi carrello` che non copre la pagina.

---

## 20/12/2026: secondo reel @memorisely inviato da Michael

### Anatomia di una Sidebar pulita — «La miglior sidebar è quella che dimentichi che esiste»
- **Fonte:** `@memorisely` (Zander Whitehurst) — [Reel Instagram](https://www.instagram.com/reel/DfzRnlsuvfG/) (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Gerarchia e attenzione
- **Cosa mostra:** Trasformazione passo-passo di una sidebar SaaS/web app da versione scolastica (centrata, bicolore bianco/grigio, profilo enorme in alto, icona impostazioni flottante) a sidebar professionale pulita e collassabile in modalità solo icone.
- **Perché funziona (le 8 mosse di gerarchia):**
  1. **Via il pannello grigio di separazione:** sfondo unico bianco per ridurre il rumore e guadagnare spazio negativo.
  2. **Allineamento a sinistra (mai centrato):** migliora la leggibilità verticale e la scansione rapida di icone ed etichette.
  3. **Profilo utente rimpicciolito e spostato in basso:** lo scopo della sidebar è navigare il prodotto, non guardare il proprio avatar — le voci di navigazione salgono in prima posizione.
  4. **Regola del massimo 5 voci nel blocco primario:** invece di tenere un'icona ingranaggio flottante o una lista lunga, sposta `Settings` e `Support` in un blocco secondario in basso sopra il profilo.
  5. **Search come vero input a tutta larghezza con scorciatoia `/`:** trasforma la voce di ricerca in un campo dedicato in cima con bordo sottile, icona lente a sinistra e badge scorciatoia `/` a destra.
  6. **Spaziature uguali tra gruppi + padding generoso per hover/active:** ogni voce ha padding sufficiente per l'area di clic/hover; lo stato attivo combina sfondo tinteggiato (es. lilla chiaro), testo/icona più scuri e **font-weight bold**.
  7. **Badge notifiche ad alto contrasto allineato a destra:** passa da azzurro pallido (contrasto insufficiente) a rosso alert ben leggibile, spinto sul bordo destro in linea verticale con il badge `/` della ricerca.
  8. **Header di prodotto in cima + modalità collassabile:** logo/switcher prodotto in alto e stato compatto solo-icone per liberare spazio di lavoro.
- **Quando usarla / quando evitarla:** Checklist perfetta per dashboard, pannelli gestionali, portali (es. aree docente/studente di *Don't Mind the Gap*) e web app. Non riguarda la navigazione principale di un e-commerce mobile (dove regnano header compatto e drawer/tab bar).

---

## 20/12/2026: profilo e reel Instagram inviati da Michael (@carlyincolour)

### Strategia nel segno — «Codifica il differenziatore in 3 strati dentro un unico logo» (caso Run with Adam)
- **Fonte:** `@carlyincolour` (Carly Selby | Brand Designer) — [Reel Instagram](https://www.instagram.com/reel/DgYD8TJxT34/), 30/11/2026 (145K views, analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi
- **Cosa mostra:** Confronto tra un logo iniziale generato con IA per un coach di corsa (*Run with Adam* — silhouette generica di un singolo runner con swoosh, indistinguibile da Google Immagini) e il marchio riprogettato da zero a partire dal vero differenziatore del business (coaching 1-a-1, non run club di gruppo).
- **Perché funziona (i 3 strati di craft in un solo segno minimale):**
  1. **Il differenziatore (`1/3 — 2 Runners`):** sostituisce il singolo runner generico con **due figure affiancate** a linea continua, comunicando subito *«uno-a-uno, personale»*.
  2. **La dinamica psicologica (`2/3 — Posture`):** differenzia le pose — il runner a sinistra (bianco) è piegato in avanti con falcata spinta (il cliente che fa fatica), quello a destra (giallo) è più eretto e composto (il coach che guida e tiene il ritmo).
  3. **La firma proprietaria (`3/3 — Hidden Initials`):** trasforma la geometria di gambe e braccia nelle iniziali nascoste **`R`** (sinistra) e **`A`** (destra) di *Run with Adam*, così il segno è 100% proprietario anche senza il nome accanto (funziona ricamato su cappellino o minuscolo sul colletto).
- **Quando usarla / quando evitarla:** Metodo di riferimento prima di qualsiasi logo o rebrand: fare il **test Google Immagini** (*«il simbolo che sto disegnando potrebbe essere di qualunque concorrente?»*) e condensare **posizionamento + relazione + iniziale/segno proprietario** in forme essenziali. Da evitare se forzare iniziali nascoste rende la figura innaturale o illeggibile in piccolo.

---

## 20/12/2026: reel @levilayernn inviato da Michael (galleria prodotto mobile)

### Galleria prodotto mobile — Swipe + Miniature + Contatore `3/8` + Zoom (studio Baymard)
- **Fonte:** `@levilayernn` (Levi | E-commerce Web Designer · CRO) — [Reel Instagram](https://www.instagram.com/reel/DgKcQoHouRQ/), 20261125 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Gerarchia e attenzione
- **Cosa mostra:** Confronto A/B mobile tra una galleria prodotto con soli **pallini di paginazione (dots)** sotto la foto principale e una galleria con **foto principale swipeable + riga orizzontale di miniature (thumbnails) cliccabili + contatore numerico (`3/8`)**, basato sullo studio *Mobile E-Commerce* del Baymard Institute (benchmark sui top 50 store mobile USA).
- **Perché funziona:** I pallini indicano solo *quante* foto esistono, mai *cosa* c'è dentro (costringendo a swipe alla cieca per trovare un dettaglio specifico, e portando alcuni utenti a scambiarli per varianti colore). Secondo Baymard, il 40% dei top 50 store mobile USA non permette nemmeno lo zoom e solo 1 su 3 mostra miniature. La combinazione vincente unisce **swipe naturale** per sfogliare, **miniature** per saltare subito allo scatto desiderato, **contatore numerico (`3/8`)** per orientarsi e **zoom** per ispezionare materiali e finiture.
- **Quando usarla / quando evitarla:** Obbligatoria su qualsiasi scheda prodotto e-commerce con ≥3 foto (su Benessere Zen è decisiva appena si aggiungono scatti multipli di pietre, dettagli metallici, indossato e packaging, dove lo zoom e la miniatura fanno capire subito peso e finitura). Non serve su prodotti con una sola foto.

---

## 20/12/2026: reel @delaux.nyc inviato da Michael (gestione Out-of-Stock su PDP mobile)

### PDP Out-of-Stock anti-vicolo cieco — Backorder / Notify-me + Selettori varianti visivi
- **Fonte:** `@delaux.nyc` (Delaux | Jewelry Website Designer) — [Reel Instagram](https://www.instagram.com/reel/DhLPqhLR-lu/), 20/12/2026 (analizzato con `watchVideo` il 20/12/2026)
- **Categoria:** Feedback e conferma
- **Cosa mostra:** Confronto A/B su PDP mobile di un anello da 2.400$: a sinistra il classico «vicolo cieco» (badge nero `SOLD OUT` sulla foto, dropdown goffo per la taglia e bottone grigio disabilitato `SOLD OUT`); a destra foto pulita senza badge negativi, selettori visivi (pillole/swatch) per metallo e taglia, CTA attiva `Add To Cart` e microcopy esplicito subito sotto: *«Made to order. Ready in 3 weeks.»* (+ link secondario per consulenza privata).
- **Perché funziona:** Un bottone grigio `Esaurito` blocca un cliente già pronto a comprare e trasforma la scheda in un vicolo cieco. Mantenere un'azione viva (pre-ordine/su ordinazione con tempi certi dichiarati sotto la CTA, oppure cattura contatto *«Avvisami quando torna»* + alternative disponibili) recupera la domanda senza ingannare sulle tempistiche; i selettori visivi a pillola battono il dropdown su mobile perché riducono i tap e mostrano subito le opzioni.
- **Quando usarla / quando evitarla:** Il *«Made to order / Ready in 3 weeks»* funziona solo su articoli realmente riordinabili o artigianali con tempi garantiti (es. gioielleria su misura o riassortimenti certi già in arrivo). **Nota Benessere Zen:** da **evitare** come pre-ordine a 3 settimane su pietre uniche o SKU da grossisti senza data certa di rientro (genererebbe rimborsi e ticket); su BZ applicare invece la regola anti-vicolo cieco a 3 livelli: (1) *«Avvisami quando torna disponibile»* sugli SKU riassortibili, (2) pre-ordine solo se il riassortimento ha data garantita, (3) pezzi unici esauriti spostati in fondo/archiviati o accompagnati subito da *«Pezzi simili disponibili ora»*, tenendo sempre i selettori varianti a pillola/swatch invece dei dropdown.

## 20/12/2026: reverse engineering completo @sitekeep.studio (Crumb & Dough / Crumbiva + portfolio live)

### Architettura "Spec-to-Shop" ad alto craft — Preloader a tema + Scroll 60fps senza 3D + Fly-to-Slot + Kitchen Board
- **Categoria:** 1. Feedback e conferma / 2. Origine e continuità / 3. Ingressi e sequenza
- **Fonte:** `@sitekeep.studio` (SiteKeep Studio, Mahamud Munna), *Episode 3 — Crumb and Dough* (`https://www.instagram.com/reel/DfuNr8nT4rr/`), evoluzione live in produzione `https://crumbiva.com` e demo pubblica `https://sitekeep.studio/bake-house`, 20/12/2026.
- **Cosa mostra:** Un e-commerce alimentare/artigianale che sembra un sito d'agenzia da 15.000€ costruito in 5 giorni su Next.js + Tailwind v4 + Framer Motion (zero WebGL): preloader a morsi con SVG `<mask>` (1 volta per sessione via `sessionStorage`), vetrina gusti su scroll con WebP scontornati ruotati via `transform`, transizione pagina "Box Fold" con sticker diviso via `clip-path`, Box Builder con animazione *Fly-to-Slot* su curva di Bézier quadratica e una *Kitchen Board* live con *Bake List* aggregata.
- **Perché funziona:** Sostituisce l'over-engineering 3D con 1 firma visiva chiara per fase del percorso (ingresso → scoperta → configurazione → checkout senza account) e collega il front-end a una micro-app operativa reale per chi lavora in negozio/cucina.
- **Quando usarla / Quando evitarla:** Ottima per shop artigianali, configuratori di bundle/cofanetti (es. box regalo personalizzati) e siti brand ad alta personalità; da evitare su cataloghi enormi multi-categoria dove il preloader o le transizioni tra pagine rallentano la ricerca rapida.
- **Stato BZ / DMTG:** **solo se serve** (per Benessere Zen tenere solo il principio di *Fly-to-Slot* o configuratore box regalo e i token di colore caldi, **non portare** preloader a schermo intero né transizioni *Box Fold* tra pagine su catalogo da 500+ SKU).
- **Codice pronto e reverse engineering completo:** [`codice/reverse-engineering-crumb-and-dough.md`](codice/reverse-engineering-crumb-and-dough.md).

### Paywall «Reward vs Toll Booth» con timeline trial trasparente
- **Categoria:** 1. Feedback e conferma / 7. Gerarchia e attenzione
- **Fonte:** `@tbmangoo` (Theo the CeYo, `zitlac.com`), `https://x.com/tbmangoo/status/2134296697639694827`, 19/12/2026 (❤️656, 🔖666).
- **Cosa mostra:** Un paywall mobile per un'app di fumetti che ribalta il solito muro di blocco grigio: apre con una hero illustrata a tema (*«FREE! TRY 7 DAYS»*), mostra una timeline verticale a 4 tappe (*Iscrizione completata → Oggi accesso immediato → Giorno 5 promemoria → Giorno 7 fine prova, disdici quando vuoi*) e chiude con 2 soli piani (mensile vs annuale evidenziato «Popular» con prezzo barrato) e CTA chiara ad alto contrasto.
- **Perché funziona:** Rimuove l'ansia da addebito a sorpresa (principale frizione sui trial mobile) rendendo esplicito il promemoria al Giorno 5, e sfrutta l'ancoraggio di prezzo su 2 scelte invece di una griglia affollata.
- **Quando usarla / Quando evitarla:** Ottima per app consumer, membership e abbonamenti con prova gratuita; da evitare se non esiste davvero una notifica di promemoria prima del rinnovo (prometterlo e non inviarlo distrugge la fiducia).
- **Stato BZ / DMTG:** **solo se serve** (utile per eventuali abbonamenti/membership future di DMTG o club Benessere Zen, non serve sul checkout one-shot Shopify).
- **Codice pronto:** [`codice/mobile-ui-patterns-2026-12-20.md`](codice/mobile-ui-patterns-2026-12-20.md) (§1).

### Onboarding emotivo in 6 schermate con Dial tattile e micro-ricompensa «First Stamp»
- **Categoria:** 1. Feedback e conferma / 3. Ingressi e sequenza / 6. Bersagli e numero di scelte
- **Fonte:** `@heysatya_` (Satya, Kree8 Studio), *Onboarding designed for AI Companion App (Milo)*, `https://x.com/heysatya_/status/2134559676234969494`, 20/12/2026 (❤️662, 🔖521).
- **Cosa mostra:** Un onboarding mobile in 6 step leggeri per un'app companion: (1) canvas caldo con note sparse, (2) scelta obiettivo con 4 pill illustrate, (3) selezione personalità/companion, (4) **dial circolare tattile** per scegliere il ritmo giornaliero (es. 5 min/giorno) + toggle gentile per il promemoria, (5) primo micro-input guidato con opzione *Skip*, (6) schermata di chiusura che consegna un **francobollo collezionabile («Your first stamp»)** prima di entrare nell'app.
- **Perché funziona:** Trasforma un modulo di profilazione noioso in un rituale progressivo (1 sola decisione per schermo, legge di Hick) e usa il principio dell'investimento + ricompensa immediata (*first stamp*) per far sentire l'utente già «dentro» l'abitudine prima ancora della home.
- **Quando usarla / Quando evitarla:** Ideale per app di benessere, journaling, apprendimento o percorsi guidati personalizzati; da evitare su utility rapide o e-commerce transazionali dove l'utente vuole arrivare subito al catalogo senza domande.
- **Stato BZ / DMTG:** **solo se serve** (ispirazione forte per eventuali quiz guidati o percorsi rituali opzionali su Benessere Zen / DMTG; mai bloccare l'accesso allo shop).
- **Codice pronto:** [`codice/mobile-ui-patterns-2026-12-20.md`](codice/mobile-ui-patterns-2026-12-20.md) (§2).

### Stage scuro con Floating Pills + Bottom Sheet Agenda («Fold») e Psicologia dei 5 Momenti («Template Tax»)
- **Categoria:** 7. Gerarchia e attenzione / 8. Profondità
- **Fonte:** `@tobiadonadon_` (Tobi), *Fold to-do app* (`https://x.com/tobiadonadon_/status/2134335072291729787`, 19/12/2026, ❤️634, 🔖926) + articolo *How to Make Your App Feel Expensive (The Psychology Behind Apps People Pay For)* (`https://x.com/tobiadonadon_/status/2128552876985172015`, 03/12/2026, ❤️578, 🔖1.900).
- **Cosa mostra:** Un'app to-do/focus divisa in due piani netti: sopra uno stage scuro con poche **floating pills** leggermente inclinate per il focus attivo (persone, timer `19 min`, task corrente), sotto un **bottom sheet chiaro** ad alto contrasto che raccoglie l'agenda «Later today». L'articolo allegato codifica i **5 momenti** che determinano se un'app sembra valere un abbonamento: (1) *Judge* (primi 50 ms — evitare la «template tax» da UI generica IA), (2) *Remember* (effetto Von Restorff — partire da un concetto visivo unico, non da uno stile generico), (3) *Trust* (effetto estetica-usabilità), (4) *Wait* (mostrare il lavoro reale invece di uno spinner vuoto), (5) *Pay* (il craft percepito fissa il prezzo mentale prima del paywall).
- **Perché funziona:** Separa fisicamente «cosa sto facendo adesso» (stage scuro, pochissimi elementi) da «cosa viene dopo» (sheet chiaro scansionabile) evitando la paralisi da lista lunga, e applica 5 principi psicologici verificati (Lindgaard 50ms, Von Restorff, Stanford Fogg) contro l'effetto «template generico».
- **Quando usarla / Quando evitarla:** Perfetta per app di produttività, focus, timer o dashboard mobile con un'azione primaria dominante; da evitare se l'utente deve confrontare molte righe contemporaneamente (le floating pills sprecano spazio verticale).
- **Stato BZ / DMTG:** **tenere** (i 5 principi dell'articolo — in particolare *evitare la Template Tax*, *mostrare il lavoro* e *fissare il valore percepito prima del prezzo* — valgono su ogni progetto; il layout floating pills + sheet è **solo se serve**).
- **Codice pronto:** [`codice/mobile-ui-patterns-2026-12-20.md`](codice/mobile-ui-patterns-2026-12-20.md) (§3).

### Gamified Tier & Perks Dashboard legata a benefici economici reali
- **Categoria:** 1. Feedback e conferma / 2. Origine e continuità / 7. Gerarchia e attenzione
- **Fonte:** `@ohwhen` (Owen, Staff iOS Engineer @Whop), `https://x.com/ohwhen/status/2134397787257069738`, 19/12/2026 (❤️391, 🔖290).
- **Cosa mostra:** Nell'app iOS di Whop, un piccolo badge esagonale metallico nell'header apre con una transizione fluida full-screen una schermata livelli: in alto il beneficio concreto (`2.6% processing fee`), al centro il carosello dei tier (Bronzo / Argento attivo / Oro), sotto una **barra segmentata a 10 blocchi** con contatori tabulari (`6,177 pts` / `93,823 pts to Level 2`) e una griglia 2×2 dei moltiplicatori (`Cards 20x`, `Ads 10x`, `Invest 1x`, `Quests`) dove solo la leva attiva è accesa.
- **Perché funziona:** È gamification che non suona finta perché ancora il progresso visivo a un **vantaggio economico tangibile** (riduzione delle commissioni fino allo 0%), riduce il rumore illuminando solo il moltiplicatore attivo e usa numeri tabulari chiari per rendere leggibile la distanza dal livello successivo.
- **Quando usarla / Quando evitarla:** Ottima per programmi fedeltà, SaaS/fintech, marketplace o carte punti con premi reali; da evitare se i punti non sbloccano nulla di concreto (punti cosmetici senza valore stufano in una settimana) e su web tenere sobria la transizione full-screen.
- **Stato BZ / DMTG:** **solo se serve** (interessante come modello pulito per un eventuale programma fedeltà Benessere Zen, ma senza bagliori/effetti luce pesanti in linea con le regole del brand).
- **Codice pronto:** [`codice/mobile-ui-patterns-2026-12-20.md`](codice/mobile-ui-patterns-2026-12-20.md) (§4).

---

## 21/12/2026: audit blog e-commerce live (Tiny Rituals, Conscious Items, Aromatics International)

### Editorial CRO Bridge: Card prodotto inline compatta (10–15% viewport) + Indice filtrabile per intento
- **Fonte:** Audit DOM mobile live su [Tiny Rituals](https://tinyrituals.co/blogs/tiny-rituals/types-of-crystals) (primo link prodotto al 16% del testo, 38 link totali), [Conscious Items](https://consciousitems.com/blogs/crystal-guides) (17 filtri tag per intento + `FAQPage`) e [Aromatics International](https://www.aromatics.com/blogs/wellness/flip-flop-friendly-feet) (primo prodotto al 5% del corpo), verificati `200 OK` il 21/12/2026.
- **Cosa mostra:** Negli articoli informativi di e-commerce (guide su pietre, incensi, oli, rituali), invece di relegare i prodotti solo in un carosello a fondo pagina (90% di scroll), una **mini-card prodotto orizzontale compatta** (altezza ~`105 px` su `430 px`, pari all'11% del viewport) viene inserita subito dopo il 2° H2 nel punto esatto in cui il prodotto risolve il passaggio letto; sull'indice blog, una barra chip alta `59 px` filtra subito per intento/cluster.
- **Perché funziona:** Su mobile la maggior parte dei lettori da ricerca organica si ferma tra il 45% e il 65% dell'articolo. Mettere il primo ponte prodotto a metà testo (testato a `430 px`: `1.071 px` vs `1.649 px`, **-35%** di distanza) intercetta l'intento nel picco di attenzione senza sembrare un banner invasivo; sull'indice, 1 tap sui chip cluster abbatte del **-91%** lo scroll verso un articolo specifico (`215 px` vs `2.404 px`).
- **Quando usarla / Quando evitarla:** Ideale per qualsiasi blog e-commerce informativo (guide d'uso, proprietà, rituali, ricette); da evitare su articoli puramente istituzionali o di storytelling personale dove la vendita interromperebbe il tono, e non attivare i filtri cluster sull'indice finché non ci sono almeno 4–6 articoli su ≥ 2 temi.
- **Stato BZ / DMTG:** **Benessere Zen: già supportata nativamente** lato articolo tramite `[[bz-card]]` in `sections/bz-article.liquid` (da rendere regola editoriale fissa); lato indice da portare nel restyling di `/blogs/notizie`. Report completo in `/home/box/shared/benessere-zen/blog/audit-blog-preview-atlante-2026-12-21.md`.

---

## 21/12/2026: giro giornaliero su X e Instagram (Atlante UI/UX)

### Quick-Links orizzontali a pillola subito sotto l'header mobile (Mobile Category Pill Strip)
- **Categoria:** Bersagli e numero di scelte / Gerarchia e attenzione.
- **Fonte:** Oliver Kenyon (`@oliverkenyon`), 20/12/2026, «CRO Quick Win #49», https://x.com/oliverkenyon/status/2134666640394490156
- **Cosa mostra:** Esempio di header mobile e-commerce (*Northfold*): subito sotto la barra superiore (hamburger + ricerca a sinistra, logo al centro, account + carrello a destra) compare una fascia compatta con etichetta `SHOP` e una riga orizzontale scorrevole di categorie in pillola (*Best sellers*, *Tees*, *Hoodies*, *Joggers*, *Sweatshirts*, *Accessories*), con l'ultima pillola parzialmente tagliata sul bordo destro per segnalare lo scorrimento.
- **Perché funziona:** Su mobile l'intero menu è nascosto dietro l'icona hamburger: un visitatore alla prima visita non vede cosa vendi senza aprirlo, e molti non lo toccano mai. Esporre le 5–6 categorie principali subito sopra la hero rende chiaro il catalogo in un colpo d'occhio e porta l'utente alla collezione giusta in 1 tap, senza spingere la hero fuori dal primo schermo.
- **Quando usarla:** E-commerce mobile con 4–8 categorie chiare e forte quota di prime visite da mobile (social, ricerca organica, ads).
- **Quando evitarla:** Su siti mono-prodotto, se le pillole superano ~8–10 voci (meglio mostrare solo le principali) o se la barra occupa più di `48–56 px` verticali mangiando troppo spazio alla hero.
- **Come ricrearla (HTML + CSS):**
```html
<nav class="mobile-quick-links" aria-label="Categorie principali">
  <span class="mql-label">Shop</span>
  <ul class="mql-track">
    <li><a class="mql-pill is-featured" href="/collections/best-sellers">Più venduti</a></li>
    <li><a class="mql-pill" href="/collections/incensi">Incensi</a></li>
    <li><a class="mql-pill" href="/collections/cristalli">Cristalli</a></li>
    <li><a class="mql-pill" href="/collections/ayurveda">Ayurveda</a></li>
    <li><a class="mql-pill" href="/collections/tarocchi">Tarocchi</a></li>
    <li><a class="mql-pill" href="/collections/regali">Regali</a></li>
  </ul>
</nav>
```
```css
.mobile-quick-links { padding: 6px 0 10px; border-bottom: 1px solid rgba(0, 0, 0, .06); }
.mql-label { display: block; padding: 0 16px 6px; font-size: 0.6875rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; opacity: .65; }
.mql-track {
  display: flex; gap: 8px; margin: 0; padding: 0 16px; list-style: none;
  overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity;
  scrollbar-width: none; -webkit-overflow-scrolling: touch;
}
.mql-track::-webkit-scrollbar { display: none; }
.mql-pill {
  display: inline-flex; align-items: center; min-height: 36px; padding: 0 14px;
  border-radius: 999px; border: 1px solid rgba(0, 0, 0, .14); background: #fff;
  font-size: 0.875rem; white-space: nowrap; text-decoration: none; color: inherit;
  scroll-snap-align: start;
}
.mql-pill.is-featured { font-weight: 600; border-color: currentColor; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Molto adatta al mobile `430 px` di benesserezen.shop subito sotto l'header, con 5–6 categorie chiave (rispettando i posizionamenti approvati del catalogo live e i token del tema).
  - **Don't Mind the Gap:** **solo se serve**. Utile solo se su mobile ci sono almeno 4–5 percorsi distinti (es. corsi, lezioni individuali, risorse, blog).

### Indicatori di caricamento con equilibrio ottico e griglie a matrice (Optical-Balance Loaders)
- **Categoria:** Feedback e conferma / Fisica del movimento.
- **Fonte:** Jakub Krehel (`@jakubkrehel`), 20/12/2026, «Loading» (release con 28 nuovi indicatori), https://x.com/jakubkrehel/status/2134680753569243398 (video analizzato con `watchVideo`).
- **Cosa mostra:** Rassegna monocromatica ad alto craft di indicatori di caricamento divisi in 4 famiglie: griglie a matrice `5×5` di quadratini che animano la sola opacità a cascata (onde, spirali, diamanti concentrici), archi vettoriali fluidi con coda sfumata a gradiente, pallini con fisica sequenziale (traiettoria a infinito, metaball, inseguimento) e forme geometriche minimali. Ogni indicatore mantiene il centro di massa ottico stabile grazie a curve di easing morbide e al bilanciamento tra testa luminosa e coda in dissolvenza.
- **Perché funziona:** Gli spinner lineari di default appaiono meccanici e visivamente instabili. Animare solo `opacity` e `transform` con easing non lineare e distribuzione simmetrica del peso visivo garantisce 60 fps fluidi e trasmette calma e precisione anche in puro bianco e nero, senza dipendere dal colore.
- **Quando usarla:** Attese brevi/medie (`< 3 s`) su bottoni asincroni, filtri catalogo, salvataggi o micro-widget interattivi.
- **Quando evitarla:** Per caricamenti di pagina interi o attese `> 3–4 s` (dove funzionano meglio skeleton screen o barre di avanzamento determinate), e mai senza variante statica per `prefers-reduced-motion`.
- **Come ricrearla (HTML + CSS — matrice 3×3 a cascata GPU-only):**
```html
<span class="matrix-loader" role="status" aria-label="Caricamento in corso">
  <i></i><i></i><i></i>
  <i></i><i></i><i></i>
  <i></i><i></i><i></i>
</span>
```
```css
.matrix-loader {
  display: inline-grid; grid-template-columns: repeat(3, 4px); gap: 3px;
  vertical-align: middle;
}
.matrix-loader i {
  width: 4px; height: 4px; border-radius: 1px; background: currentColor; opacity: .2;
  animation: m-pulse 1.1s cubic-bezier(.4, 0, .2, 1) infinite;
}
.matrix-loader i:nth-child(2), .matrix-loader i:nth-child(4) { animation-delay: .12s; }
.matrix-loader i:nth-child(3), .matrix-loader i:nth-child(5), .matrix-loader i:nth-child(7) { animation-delay: .24s; }
.matrix-loader i:nth-child(6), .matrix-loader i:nth-child(8) { animation-delay: .36s; }
.matrix-loader i:nth-child(9) { animation-delay: .48s; }
@keyframes m-pulse {
  0%, 100% { opacity: .2; transform: scale(.88); }
  45% { opacity: 1; transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .matrix-loader i { animation: none; opacity: .65; }
}
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Ottimo per micro-caricamenti discreti su filtri, carrello o interazioni tarocchi (usando `currentColor` nei token del brand).
  - **Don't Mind the Gap:** **tenere**. Pulito e leggibile nei form o nei passaggi asincroni dell'area didattica.

### Single-Motif Brand System: un solo segno grafico declinato su tutto l'ecosistema (TryNearby YC S26)
- **Categoria:** Brand Identity, Logo & Sistemi Visivi.
- **Fonte:** Anuj (`@devxnuj`), 20/12/2026, «Brand identity for @TryNearbyCom (YC S26)», https://x.com/devxnuj/status/2134692509804904792
- **Cosa mostra:** Tavola di identità visiva a 6 pannelli costruita attorno a un unico motivo grafico — cerchi concentrici a tratto gessoso («onde di prossimità») che si irradiano da un pin sorridente — unito a una palette rigorosa a 3 colori (carta avorio calda, arancio mandarino, nero carbone) e a un set coerente di 4 micro-illustrazioni a linea (treppiede, smartphone, bottega con tenda a righe, case). Lo stesso segno comanda ogni formato: angoli della cover logo, card editoriali, cornici per reel/storie (con foto a francobollo e sottotitoli evidenziati), banner X e hero in prospettiva.
- **Perché funziona:** Molte identità si sfaldano tra logo, sito e social perché ogni formato inventa decorazioni diverse. Ancorare l'intero sistema a una sola metafora visiva scalabile (le onde concentriche = «passaparola vicino a te») e a 3 colori fissi garantisce riconoscibilità immediata con un set minimo di asset.
- **Quando usarla:** Startup, attività locali, brand editoriali ed e-commerce che producono molti formati (web, social, card, packaging) con un team snello e vogliono coerenza forte.
- **Quando evitarla:** Se il motivo scelto è troppo intricato per reggere a piccole dimensioni o sopra fotografie dense.
- **Come ricrearla (regola di sistema + token CSS):**
  1. Scegli **1 solo segno-metafora** (es. onde concentriche, sigillo, arco, cornice) declinabile come pattern di sfondo, dettaglio d'angolo e hero.
  2. Blocca la palette a **3 ruoli fissi**: fondo neutro tattile + 1 accento caldo identitario + 1 inchiostro ad alto contrasto.
  3. Usa **1 solo stile illustrativo/fotografico** (stesso spessore di linea e stessa palette) su sito, social e banner.
```css
:root {
  --brand-paper: #FAF7F2;
  --brand-accent: #F58220;
  --brand-ink: #1B1917;
}
.brand-motif-surface {
  background-color: var(--brand-paper);
  color: var(--brand-ink);
  background-image: repeating-radial-gradient(
    circle at 50% 100%,
    color-mix(in srgb, var(--brand-accent) 18%, transparent) 0 2px,
    transparent 2px 26px
  );
}
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere come reference di sistema**. Utile per legare sito, reel Instagram e materiali del negozio attorno a un solo motivo botanico/esoterico coerente con la palette già approvata.
  - **Don't Mind the Gap:** **tenere come reference di sistema**. Efficace per unificare sito, worksheet PDF e social con un solo segno grafico ricorrente.

## 21/12/2026: reel Instagram inviato da Michael (@planetpeoplestudio)

### Sistema visivo organico multi-livello (Wildbrook — palette naturale + tipografia calibrata + cutout con motif "a fiume")
- **Categoria:** Brand Identity, Logo & Sistemi Visivi.
- **Fonte:** Jeff LoPilato (`@planetpeoplestudio`), 03/12/2026, «The real process of designing a brand part 2», https://www.instagram.com/reel/DgfKRlYxLWu/
- **Cosa mostra:** Il processo reale (con scarti veri) per costruire il sistema visivo di **Wildbrook Travel Co.** dopo il logo: palette, tipografia, secondary marks, illustrazioni, texture e trattamento foto, fino alla rifinitura finale del logo primario.
- **I 5 pilastri osservati nel video:**
  1. **Palette campionata dal soggetto reale + matrice color-on-color:** i colori vengono estratti da una foto di trota iridea. Verde dominante (*Wild Fern / Shadow Moss*) perché l'occhio umano distingue più sfumature di verde, blu pop *Periwinkle*, e un bordeaux *Merlo* al posto del rosa bocciato dal cliente, per alzare il contrasto. Poi griglia di test del logo in monocromo e color-on-color.
  2. **Tipografia "dialed back" per evitare competizione:** scarta headline iper-espressive e sceglie **Deacon Black** (curve amichevoli su `R, P, K, J` ma struttura alta e solida) + **Rockhill Sans**, testati subito su mockup mobile sopra foto reale.
  3. **Secondary marks + illustrazioni vintage al posto del monoline piatto:** scarta badge a diamante e icone monoline («ew, never mind»), sceglie un badge circolare con amo integrato e illustrazioni a tratto spesso con ombreggiatura pesante, usate in modo funzionale (es. *Packing List*).
  4. **Texture bitmap da macro naturale + motif "a fiume" dietro il soggetto scontornato:** squame di pesce trasformate in bitmap ad alto contrasto, foto di paesaggio in duotone e **forme organiche a fiume piazzate dietro il soggetto scontornato per creare spazio pulito e leggibile per il testo**.
  5. **Micro-rifinitura del logo primario:** smussatura leggera degli spigoli vivi ("a lama di rasoio") per armonizzare il marchio con la morbidezza della tipografia e delle illustrazioni.
- **Perché funziona:** Ogni livello nasce dalla stessa fonte (il soggetto reale e la promessa del brand) e ogni scelta toglie competizione invece di aggiungerla: una sola voce forte (colore), tipografia che fa da struttura, illustrazioni con lo stesso peso visivo, foto trattate in modo che il testo abbia sempre un'area pulita. Il risultato è vivace ma coerente, e si distingue in una categoria dominata da toni terra spenti.
- **Quando usarla:** Brand con un soggetto visivo forte (natura, prodotto, luogo) da cui campionare la palette; sistemi che devono reggere su social, sito, merch e stampa; quando serve dare personalità senza caos.
- **Quando evitarla:** Brand minimali o corporate dove illustrazioni e texture diventerebbero rumore; se mancano foto reali di qualità da scontornare; non usare i trattamenti "extra" (bitmap, forme a fiume) su ogni asset, perché perdono effetto.
- **Come ricrearla:** token palette CSS + matrice color-on-color, layering foto duotone → forma a fiume SVG/`clip-path` → soggetto scontornato → testo (`z-index` 0–3), procedura texture bitmap e checklist di audit in [`codice/sistema-visivo-wildbrook-planetpeople.md`](codice/sistema-visivo-wildbrook-planetpeople.md).
- **Compatibilità:**
  - **Benessere Zen:** **tenere come reference di metodo**. Il campionamento della palette da un soggetto reale (pietre, legni, incensi) e la forma organica dietro il prodotto scontornato si adattano alle foto prodotto e ai banner, senza toccare palette e font già approvati.
  - **Don't Mind the Gap:** **tenere come reference di metodo**. Utile la logica "tipografia che non compete" e le illustrazioni funzionali (stile *Packing List*) per worksheet e materiali.


## 21/12/2026: terzo reel Instagram inviato da Michael (@luiginunesbiz)

### Modale promo/voucher scansionabile in 6 passi (offerta in apertura, regole in chip, scadenza sopra la CTA)
- **Categoria:** Gerarchia e attenzione.
- **Fonte:** Nunes (`@luiginunesbiz`), 20/12/2026, «Stop making people read your vouchers», https://www.instagram.com/reel/DhL1bC5B7Db/ (link di condivisione: https://www.instagram.com/share/G7bh7vuCK, 38,8 s).
- **Cosa mostra:** Redesign in 6 passi di una modale sconto/voucher in stile DoorDash: da un blocco di testo da leggere a una modale che si capisce con un'occhiata, chiusa anche nella versione dark mode.
- **I 6 interventi visti a schermo:**
  1. **Lead with the offer:** via le headline descrittive (*"One tap to activate..."*), in apertura va il valore netto grande (`$7 off`) con il sottotitolo `your next order`.
  2. **One line, not a wall:** il paragrafo di 4 righe diventa 1 sola riga rassicurante (*"Applied automatically at checkout"*).
  3. **Rules as chips:** niente sigle da clausola (`MOV $14`): i vincoli diventano chip leggibili (`Min. order $14`).
  4. **CTA che dice cosa succede:** `"Buy Now"` diventa `"Order with $7 off"`.
  5. **Scadenza subito sopra il bottone:** la deadline passa da chip grigio neutro a badge caldo/ambra con pallino (`Ends in 3 days`), appoggiato proprio sopra la CTA primaria.
  6. **Uscita visivamente quieta:** `"Close"` in grassetto diventa `"Not now"`, sottile e a basso contrasto, così non compete con la CTA ma resta visibile e cliccabile (non è un dark pattern). Resa pulita anche in **dark mode**.
- **Perché funziona:** l'occhio legge per primo l'elemento più grande, quindi il beneficio va lì. Le regole in chip si scansionano invece di leggerle. Una CTA che ripete il beneficio riduce l'incertezza. L'urgenza messa vicino al punto di decisione pesa di più. Un'uscita più quieta lascia un solo bersaglio dominante.
- **Quando usarla:** modali, drawer o banner di sconto, codici promo, soglie di spedizione gratuita, offerte a tempo, upsell nel carrello.
- **Quando evitarla:** scadenze finte o countdown che ripartono (urgenza falsa = perdita di fiducia). Non rendere "Not now" quasi invisibile (contrasto minimo 4.5:1, tap target ≥ 44 px). Evitarla anche per pop-up che bloccano l'ingresso al sito.
- **Codice:** [`codice/modale-voucher-scansionabile-luiginunesbiz.md`](codice/modale-voucher-scansionabile-luiginunesbiz.md) (HTML + CSS, light/dark, variante token BZ).
- **Compatibilità Benessere Zen:** **tenere** per box o drawer promo non bloccanti e per la soglia di spedizione gratuita nel carrello. In dark mode usare superficie `#201E1B` su `#141312` e accento oro `#C9A96E` per valore e CTA. Badge scadenza ambra solo se la scadenza è reale. Mai pop-up aggressivi all'apertura. Tono caldo da bottega (es. «Spedizione gratuita sopra 49 €», «Non ora»).
- **Compatibilità Don't Mind the Gap:** utile per box sconto su corsi o iscrizioni (es. «−20% sul primo mese», chip «Solo nuovi iscritti», scadenza reale delle iscrizioni sopra la CTA «Iscriviti con lo sconto»).

---

## 22/12/2026: giro giornaliero su X e Instagram (Atlante UI/UX)

### Navigazione flottante «Liquid Glass» con pillola ausiliaria contestuale e coreografia del FAB
- **Categoria:** Profondità / Origine e continuità.
- **Fonte:** Benji Taylor (`@benjitaylor`, Head of Design @X), 21/12/2026, lancio UI Liquid Glass su X iOS, https://x.com/benjitaylor/status/2135119188708741519 (video analizzato con `watchVideo`).
- **Cosa mostra:** Barra di navigazione inferiore flottante a pillola di X su iOS in materiale «Liquid Glass» scuro: sfocatura di sfondo ad alto raggio (che trasforma foto e testo sottostanti in aloni cromatici diffusi lasciando perfettamente leggibili le icone) e bordo superiore interno luminoso da `1 px` (*specular highlight*) che crea spessore ottico. Sopra la tab bar siede una pillola ausiliaria dinamica che fa morphing in-place tra widget di stato (Spaces/audio, player con avanzamento, risultati live) e campo di input («Ask Grok», «Message»). Al cambio tab, l'indicatore attivo slitta con fisica elastica (*spring*) e il FAB circolare si riposiziona cambiando materiale da blu pieno a vetro scuro.
- **Perché funziona:** Separare lo strato di controllo dal feed con blur profondo + bordo speculare mantiene alto il contrasto anche su contenuti visivamente caotici; la pillola contestuale in morphing e la coreografia coordinata con il FAB eliminano tagli secchi e barre sovrapposte, rendendo immediato il cambio di contesto.
- **Quando usarla:** App mobile o web app con barra inferiore flottante e controlli contestuali (ricerca rapida, player, chat/assistente) sopra feed ricchi di immagini.
- **Quando evitarla:** Su siti editoriali o e-commerce classici dove una barra flottante copre contenuti o CTA sticky; evitare `backdrop-filter` pesanti senza fallback solido (`@supports`) e rispettare sempre `prefers-reduced-motion`.
- **Come ricrearla (HTML + CSS):**
```html
<div class="glass-dock">
  <div class="glass-pill glass-aux" role="region" aria-label="Controllo contestuale">
    <span>Chiedi o filtra...</span>
  </div>
  <nav class="glass-pill glass-tabs" aria-label="Navigazione principale">
    <a class="is-active" href="#home">Home</a>
    <a href="#cerca">Cerca</a>
    <a href="#chat">Chat</a>
  </nav>
</div>
```
```css
.glass-dock { position: fixed; inset: auto 16px 16px; display: grid; gap: 10px; justify-items: center; z-index: 40; }
.glass-pill {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px;
  border-radius: 999px; color: #fff;
  background: rgba(18, 20, 24, .72);
  border: 1px solid rgba(255, 255, 255, .10);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 12px 32px rgba(0, 0, 0, .35);
  transition: width .32s cubic-bezier(.22, 1.2, .36, 1), background .2s ease;
}
@supports (backdrop-filter: blur(1px)) {
  .glass-pill { backdrop-filter: blur(24px) saturate(180%); -webkit-backdrop-filter: blur(24px) saturate(180%); }
}
.glass-tabs a { padding: 8px 14px; border-radius: 999px; color: inherit; text-decoration: none; font-size: .875rem; }
.glass-tabs a.is-active { background: rgba(255, 255, 255, .16); font-weight: 600; }
@media (prefers-reduced-motion: reduce) { .glass-pill { transition: none; } }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve**. Il vetro scuro pesante stona sul tono caldo/chiaro di benesserezen.shop; utile al massimo il principio della continuità in-place per mini-barre contestuali.
  - **Don't Mind the Gap:** **evitare** (pattern troppo orientato a mobile app nativa).

### Micro-copy CTA con riduzione del rischio direttamente sul bottone («Risk-Reversal CTA»)
- **Categoria:** Gerarchia e attenzione / Feedback e conferma.
- **Fonte:** Oliver Kenyon (`@oliverkenyon`), 21/12/2026, test A/B su e-commerce integratori (dashboard Intelligems + prima/dopo), https://x.com/oliverkenyon/status/2134984996339212447
- **Cosa mostra:** Confronto prima/dopo sulla hero homepage di un e-commerce di integratori: ogni bottone «Shop Now» diventa «Try It Risk Free», mantenendo identici pagina, offerta e garanzia. Nel test A/B su Intelligems (Control vs New Group 1), il tasso di conversione sale del **+19,90%** (da `1,96%` a `2,36%`, intervallo `+2%` / `+41%`) e il fatturato per visitatore cresce del **+14,18%** (da `$1,23` a `$1,40`), con un leggero calo dell'AOV (`-4,77%`, da `$62,62` a `$59,63`).
- **Perché funziona:** «Acquista ora» chiede un impegno immediato; «Prova senza rischi» sposta la garanzia esattamente nel punto focale dove nasce l'esitazione (l'etichetta del bottone), riducendo l'attrito al clic senza aggiungere blocchi extra di testo.
- **Quando usarla:** Hero homepage e CTA principali di e-commerce o servizi che offrono davvero una garanzia concreta (reso facile, rimborso, lezione di prova), soprattutto su traffico freddo.
- **Quando evitarla:** Se non esiste una garanzia reale e trasparente (promettere «senza rischi» senza copertura brucia fiducia), oppure su bottoni esplorativi di navigazione dove la formula crea confusione.
- **Come ricrearla (HTML + CSS):**
```html
<div class="hero-cta-wrap">
  <a class="cta-primary" href="/collections/bestseller">Prova senza rischi</a>
  <p class="cta-reassurance">Reso facile entro 30 giorni · Spedizione tracciata</p>
</div>
```
```css
.hero-cta-wrap { display: inline-flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.cta-primary {
  display: inline-flex; align-items: center; justify-content: center; min-height: 48px;
  padding: 0 24px; border-radius: 999px; background: #141414; color: #fff;
  font-weight: 600; text-decoration: none;
}
.cta-reassurance { margin: 0; font-size: .8125rem; opacity: .72; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**, adattando il copy al tono naturale e sincero di Simona (es. *«Prova con reso facile»* o formula coerente con la garanzia reale dello store, mai slogan americani aggressivi).
  - **Don't Mind the Gap:** **tenere**. Ottimo per la CTA della prima lezione conoscitiva o prova senza impegno.

## 22/12/2026: quarto reel Instagram inviato da Michael (@luiginunesbiz)

### Opzioni di consegna «date first» (data reale invece di giorni lavorativi, prezzi su un bordo, default intelligente)
- **Categoria:** Gerarchia e attenzione / Bersagli e numero di scelte.
- **Fonte:** Nunes (`@luiginunesbiz`), 21/12/2026, «Don’t ever do this when making your checkout page» (titolo a schermo: «Stop making people count days at checkout», ~19 s), https://www.instagram.com/reel/DhOhuSdxw_5/ (link di condivisione: https://www.instagram.com/share/Bql53o_qmZ).
- **Cosa mostra:** Restyling passo-passo del selettore consegna in un checkout mobile (modello Amazon): si parte da 3 radio non selezionati con «1 working day», «1–2 working days», «3–5 working days» e bottone «Continue» disabilitato, e si arriva a righe che si capiscono con un'occhiata.
- **Le 4 regole viste a schermo:**
  1. **Show the date:** «3–5 giorni lavorativi» obbliga a contare sul calendario (weekend, festivi). Al suo posto date concrete: *«Tomorrow, 26 Mar»*, *«Friday, 27 Mar»*, *«Mon 30 Mar – Wed 1 Apr»*.
  2. **Date first:** la data di arrivo diventa il testo primario (grande, bold, verde rassicurante); il nome del metodo («One-Day Delivery», «Standard Delivery») scende sotto, piccolo e grigio.
  3. **Prices on one edge:** `£4.99` / `FREE` tutti sul bordo destro, su un unico asse verticale, confrontabili senza rileggere la riga.
  4. **Picked for them:** l'opzione scelta dalla maggioranza è già selezionata (radio attivo, contenitore evidenziato) e «Continue» è subito attivo invece che grigio.
- **Perché funziona:** togliere i conti mentali riduce il carico cognitivo: l'utente vuole sapere «quando arriva», non «quanti giorni lavorativi». Mettere per primo ciò che conta rispetta l'ordine di lettura. Prezzi allineati su un solo asse si scansionano in verticale con un colpo d'occhio. Il default intelligente sfrutta l'effetto default e toglie un tap (Fitts: un bersaglio in meno da colpire) alla maggioranza.
- **Quando usarla:** selettori di spedizione in checkout, micro-fiducia spedizione in PDP, Cart Drawer, prenotazioni o qualsiasi scelta tra opzioni con tempi diversi.
- **Quando evitarla:** MAI mostrare date promesse se magazzino o corriere non le rispettano davvero (una data mancata costa più di una stima vaga): calcolarle con margine reale. MAI pre-selezionare l'opzione più cara come dark pattern: il default deve essere quella più scelta o più conveniente per il cliente. Evitare la data precisa per prodotti su ordinazione con tempi incerti.
- **Codice:** [`codice/opzioni-consegna-checkout-luiginunesbiz.md`](codice/opzioni-consegna-checkout-luiginunesbiz.md) (HTML radio group + CSS light / BZ scura / BZ crema, prezzi `tabular-nums`, helper JS per la finestra di consegna in italiano con weekend, festivi e cut-off ore 14:00).
- **Compatibilità Benessere Zen:** **tenere**. Sul checkout nativo di Shopify standard le righe spedizione non si ridisegnano liberamente (serve Shopify Plus), ma le prime 3 regole si applicano subito: nella **micro-fiducia spedizione in PDP** (sotto «Aggiungi al carrello», es. «Arriva gio 24 – mar 29 dic · Gratis sopra 45 €») e nel **Cart Drawer** insieme alla soglia di spedizione gratuita `45 €`, calcolando la data su giorni lavorativi reali con cut-off e margine. Token: superficie `#201E1B` su `#141312`, data in Baskervville, accento `#C9A96E`; variante chiara su crema `#ECE4D6` / `#EEE7DB`.
- **Compatibilità Don't Mind the Gap:** **solo il principio** (date reali invece di «entro X giorni» per lezioni o consegne materiali).
---

## 23/12/2026: giro giornaliero su X e Instagram (Atlante UI/UX)

### Menu di navigazione con micro-descrizione di specifica sotto ogni categoria (vs thumbnail)
- **Categoria:** Gerarchia e attenzione / Bersagli e numero di scelte.
- **Fonte:** Oliver Kenyon (`@oliverkenyon`, ConversionWise), 22/12/2026, test A/B su drawer mobile e-commerce (Wraylock), https://x.com/oliverkenyon/status/2135438639710576909
- **Cosa mostra:** Confronto prima/dopo di un menu mobile a drawer per uno store sportivo. Nel *Prima*, 6 categorie secche (*Rackets, Strings and stringing, Court shoes, Apparel, Bags, Clearance*) seguite da 10 link informativi impilati con lo stesso peso visivo. Nel test A/B a due varianti, la Variante 1 (miniature/thumbnail accanto alle categorie) ha perso; la Variante 2 (zero immagini) ha vinto netto con **+$0,77 per sessione (+$151.192/mese)** grazie a 3 interventi:
  1. **Una riga di specifica per categoria:** sotto ogni voce compare una breve descrizione grigia che risponde al dubbio reale del cliente (es. sotto *Bags*: «Six to fifteen racket capacity, with thermal linings»; sotto *Rackets*: «Head size, balance and grip explained on every model»).
  2. **Testimonianza nel menu:** un singolo riquadro compatto con una recensione specifica che rassicura sulla scelta della taglia/modello.
  3. **Link secondari declassati:** i 10 link informativi (*Delivery, Returns, Journal, Contact...*) vengono compattati in fondo su righe inline in corpo piccolo e grigio, smettendo di competere con le categorie di acquisto.
- **Perché funziona:** Una miniatura di una borsa da tennis dice solo che è una borsa — cosa che il nome già comunicava. Quando le categorie sono chiare ma l'utente esita sulle specifiche o sulle differenze tra collezioni, una frase concreta risolve l'incertezza prima ancora del clic. Declassare i link di servizio pulisce la gerarchia e lascia l'attenzione sulle scelte principali.
- **Quando usarla:** Menu mobile a drawer e mega-menu di cataloghi dove i nomi delle categorie sono espliciti ma il cliente ha bisogno di capire *cosa distingue* ogni sezione (es. formati, materiali, uso, fascia).
- **Quando evitarla:** Su cataloghi puramente visivi di moda/estetica con nomi generici (*Abiti, Cappotti*) dove lo stile si giudica a colpo d'occhio e le foto funzionano meglio; evitare anche frasi di riempimento vuote («Scopri la nostra selezione») che allungano il menu senza dare informazioni reali.
- **Come ricrearla (HTML + CSS):**
```html
<nav class="drawer-nav" aria-label="Categorie">
  <ul class="drawer-cats">
    <li>
      <a href="/collections/incensi">
        <strong>Incensi naturali</strong>
        <span>Bastoncini, coni e resine arrotolati a mano</span>
      </a>
    </li>
    <li>
      <a href="/collections/oli-profumati">
        <strong>Oli profumati</strong>
        <span>Essenze pure roll-on e per diffusore, senza alcol</span>
      </a>
    </li>
  </ul>
  <blockquote class="drawer-proof">
    <p>«Profumazioni autentiche e spedizione curata, riordinati tre volte.»</p>
    <cite>Elena M. · cliente verificata</cite>
  </blockquote>
  <div class="drawer-meta">
    <a href="/pages/spedizioni">Spedizioni</a>
    <a href="/pages/resi">Resi</a>
    <a href="/pages/contatti">Contatti</a>
    <a href="/blogs/diario">Diario</a>
  </div>
</nav>
```
```css
.drawer-cats { list-style: none; margin: 0; padding: 0; display: grid; }
.drawer-cats a {
  display: grid; gap: 2px; padding: 12px 24px 12px 0; position: relative;
  border-bottom: 1px solid rgba(20, 19, 18, .1); text-decoration: none; color: inherit;
}
.drawer-cats a::after { content: "›"; position: absolute; right: 4px; top: 50%; transform: translateY(-50%); opacity: .5; }
.drawer-cats strong { font-size: .95rem; font-weight: 600; }
.drawer-cats span { font-size: .8rem; opacity: .68; line-height: 1.35; }
.drawer-proof {
  margin: 14px 0; padding: 12px 14px; border-radius: 10px;
  background: rgba(20, 19, 18, .04); font-size: .8rem; line-height: 1.45;
}
.drawer-proof p { margin: 0 0 4px; }
.drawer-proof cite { font-style: normal; opacity: .65; font-size: .75rem; }
.drawer-meta { display: flex; flex-wrap: wrap; gap: 8px 14px; font-size: .75rem; opacity: .65; }
.drawer-meta a { color: inherit; text-decoration: none; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Perfetto per il drawer mobile di benesserezen.shop, dove categorie come *Ayurveda*, *Incensi*, *Cristalli* o *Oli profumati* beneficiano molto di 1 riga concreta che orienta anche chi non conosce i termini. Compattare in fondo i link di servizio (*Spedizioni, Resi, Chi siamo, Contatti*) e usare una recensione reale solo se verificata.
  - **Don't Mind the Gap:** **tenere**. Utile nel menu corsi/percorsi per chiarire in una riga livello e formato di ogni voce (*Lezioni individuali*, *Preparazione esami*, *Conversazione*).

### Tile di scaglioni quantità («Quantity Breaks») al posto dello stepper +/-
- **Categoria:** Bersagli e numero di scelte / Gerarchia e attenzione.
- **Fonte:** Oliver Kenyon (`@oliverkenyon`, ConversionWise), 22/12/2026, prima/dopo PDP candele (Coombe & Ash), https://x.com/oliverkenyon/status/2135347356774044104
- **Cosa mostra:** Su una scheda prodotto di candele artigianali (£38 l'una), lo stepper neutro `[- 1 +]` viene sostituito da **3 tile affiancate selezionabili**: `1 candle · £38 each`, `2 candles · £34.20 each` con pillola superiore `SAVE £7.60` (**pre-selezionata** con bordo e fondo caldo), e `3 candles · £32.30 each` con pillola `SAVE £17.10`. Nota implementativa importante: il totale sulla CTA (`Add to basket — £68.40`) deve aggiornarsi in tempo reale alla tile scelta.
- **Perché funziona:** Lo stepper `[- 1 +]` è un controllo neutro che non propone nulla, quindi quasi tutti restano su `1`. Tre tile prezzate spostano la domanda mentale da *«lo voglio?»* a *«quanti ne prendo?»*, normalizzano l'acquisto multiplo e rendono visibile il prezzo unitario che scende. Due regole chiave: mostrare il risparmio **in valuta** (*«Risparmi 7,60 €»*, concreto) invece che in percentuale (*«-10%»*, calcolo mentale), e **pre-selezionare lo scaglione intermedio**, non il più alto, così suona come consiglio onesto e non come spinta aggressiva.
- **Quando usarla:** Prodotti consumabili, da riordinare, da regalare o acquistabili in set (candele, incensi, oli essenziali, saponi, tisane, integratori).
- **Quando evitarla:** Su articoli di cui il cliente compra naturalmente un solo pezzo (un singolo oggetto d'arredo costoso, un corso singolo): forzare gli scaglioni lì appare avido e riduce fiducia.
- **Come ricrearla (HTML + CSS + JS):**
```html
<fieldset class="qty-tiers" aria-label="Scegli quantità">
  <legend class="qty-label">QUANTITÀ</legend>
  <div class="qty-grid">
    <label class="qty-tile">
      <input type="radio" name="qty" value="1" data-total="18.00">
      <strong>1</strong><span>pezzo</span><em>18,00 € cad.</em>
    </label>
    <label class="qty-tile">
      <input type="radio" name="qty" value="2" data-total="32.40" checked>
      <b class="qty-badge">RISPARMI 3,60 €</b>
      <strong>2</strong><span>pezzi</span><em>16,20 € cad.</em>
    </label>
    <label class="qty-tile">
      <input type="radio" name="qty" value="3" data-total="45.90">
      <b class="qty-badge">RISPARMI 8,10 €</b>
      <strong>3</strong><span>pezzi</span><em>15,30 € cad.</em>
    </label>
  </div>
</fieldset>
<button class="qty-cta" type="button">Aggiungi al carrello — <span id="cta-total">32,40 €</span></button>
```
```css
.qty-tiers { border: 0; padding: 0; margin: 0 0 14px; }
.qty-label { font-size: .75rem; letter-spacing: .08em; opacity: .7; margin-bottom: 10px; }
.qty-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.qty-tile {
  position: relative; display: grid; justify-items: center; gap: 2px;
  padding: 16px 8px 12px; border-radius: 12px; cursor: pointer;
  border: 1.5px solid rgba(20, 19, 18, .14); background: #fff; text-align: center;
  transition: border-color .16s ease, background .16s ease;
}
.qty-tile input { position: absolute; opacity: 0; pointer-events: none; }
.qty-tile:has(input:checked) { border-color: #8c5a2b; background: rgba(140, 90, 43, .06); }
.qty-tile:has(input:focus-visible) { outline: 2px solid #8c5a2b; outline-offset: 2px; }
.qty-badge {
  position: absolute; top: -10px; padding: 2px 8px; border-radius: 999px;
  background: #8c5a2b; color: #fff; font-size: .65rem; font-weight: 700; white-space: nowrap;
}
.qty-tile strong { font-size: 1.05rem; }
.qty-tile span { font-size: .78rem; opacity: .7; }
.qty-tile em { font-style: normal; font-size: .78rem; font-weight: 600; font-variant-numeric: tabular-nums; }
```
```js
document.querySelectorAll('.qty-tile input').forEach((radio) => {
  radio.addEventListener('change', (e) => {
    const total = Number(e.target.dataset.total).toFixed(2).replace('.', ',');
    document.getElementById('cta-total').textContent = `${total} €`;
  });
});
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Ideale sui consumabili di benesserezen.shop (incensi, candele, oli profumati, saponi naturali) se lo store attiva sconti quantità reali; su pezzi unici (statue, lampade, oggetti singoli) tenere lo stepper classico.
  - **Don't Mind the Gap:** **solo il principio** per pacchetti di lezioni (es. 1 lezione singola vs pacchetto 5 vs pacchetto 10, con risparmio netto in € e prezzo per singola lezione in evidenza).


## 23/12/2026: reel Instagram inviato da Michael (@veloxthemes)
Fonte: @veloxthemes («Velox Themes | UI Library for Your AI Agent»), https://www.instagram.com/reel/Dgz1vuQOauE/ (share: https://www.instagram.com/share/FSPzIUk-1), pubblicato 11/12/2026. Analizzato con watchVideo: 4 componenti, 2 tenuti, 2 scartati.
Codice: [`codice/tab-servizi-e-cta-avatar-veloxthemes.md`](codice/tab-servizi-e-cta-avatar-veloxthemes.md)

### Tab servizi con indicatore verticale scorrevole + crossfade immagine
- **Cosa mostra:** due colonne; a sinistra 3 servizi in lista, una barra verticale nera scivola sull'asse Y fino alla voce attiva (nera bold, freccia piena; le altre grigie, freccia outline); a destra un'immagine quadrata arrotondata cambia con un crossfade rapido.
- **Perché funziona:** la barra che si sposta (invece di comparire) collega visivamente la voce precedente alla nuova: continuità e orientamento. Una sola immagine alla volta riduce il carico e lega testo e visual.
- **Quando usarla:** pagine servizi, pagina negozio fisico, 3–5 voci al massimo. **Quando evitarla:** liste lunghe o contenuti che vanno confrontati insieme; su touch non affidarsi all'hover (tap o accordion, immagine sopra).
- **Come ricrearla:** Pattern A nel file codice (transform + opacity, 240 ms, tastiera con frecce, ARIA tabs, prefers-reduced-motion).

### CTA «Tu + Io» con avatar
- **Cosa mostra:** bottone pillola «BOOK A CALL»; all'hover il testo sparisce, due avatar (tua foto a sinistra, cerchio «YOU» a destra) entrano dai bordi con leggero spring e compare «LET'S TALK!» al centro.
- **Perché funziona:** dà un volto all'azione: chi clicca vede con chi parlerà, abbassa l'ansia del contatto e rende umana una CTA di servizio.
- **Quando usarla:** servizi 1-a-1, consulenze, personal brand. **Quando evitarla:** CTA e-commerce transazionali («Aggiungi al carrello»), dove l'animazione è solo rumore.
- **Come ricrearla:** Pattern B nel file codice (CSS puro, 220 ms senza overshoot eccessivo; su touch gli avatar sono già visibili; prefers-reduced-motion).

### Scartati dal reel
- **«Us vs Them» con 3D tilt che segue il mouse:** decorativo, solo desktop, nessun valore funzionale.
- **Pricing card con flip 3D di 180°:** impedisce il confronto affiancato, goffo e pesante su mobile; meglio un toggle pulito da 150–180 ms.

### Compatibilità
- **Benessere Zen:** tab servizi **tenere** (pagina negozio a Cento, rituali/consulenze), su 430 px tap con immagine sopra; CTA avatar **evitare** sulle CTA d'acquisto, ok solo per un'eventuale consulenza in negozio/WhatsApp.
- **Don't Mind the Gap:** **tenere** entrambi: tab per i tipi di lezione, CTA avatar per prenotare con Annalisa (avatar sempre visibili su mobile).
## 24/12/2026: giro giornaliero su X e Instagram (Atlante UI/UX)

### Prezzo unitario al posto del totale nei bundle («Price-Per-Unit Bundle Framing»)
- **Categoria:** 7. Gerarchia e attenzione / 6. Bersagli e numero di scelte
- **Fonte:** @oliverkenyon (Oliver Kenyon, ConversionWise), https://x.com/oliverkenyon/status/2135709769235120540, 23/12/2026 (test A/B reale su Intelligems, brand e-commerce di solette da 7 cifre; prima/dopo e dashboard verificati visivamente).
- **Cosa mostra:** selettore bundle a 3 tile sulla scheda prodotto (`1 Pair`, `2 Pairs` con badge `Popular`, `4 Pairs` con badge `Best value`). Prima ogni tile mostrava il prezzo totale (`$59.95`, `$109.90`, `$199.80`); dopo mostra il prezzo unitario (`$59.95 per pair`, `$54.95 per pair`, `$49.95 per pair`), a parità di prodotti, sconti e totale finale. Risultati del test A/B: **+10,19% Revenue per Visitor** ($6,56 → $7,23, stimati +$31.189/mese), **+10,10% Profit per Visitor**, **+9,18% Conversion Rate** (8,67% → 9,46%, +371 ordini/mese), **+1,03% unità medie per ordine**.
- **Perché funziona:** cambia l'ancora cognitiva senza alterare l'offerta. Il totale crescente fa percepire il bundle più grande come «spesa più alta» (`$199.80`), generando attrito; il prezzo unitario decrescente (`$59.95 → $54.95 → $49.95`) trasforma lo stesso scaglione in «scelta più conveniente». Il totale va sempre mantenuto trasparente sulla CTA o subito sotto per evitare sorprese al carrello.
- **Quando usarla:** bundle multi-pezzo di unità identiche o consumabili (incensi, candele, oli, pacchetti di lezioni). **Quando evitarla:** kit misti di prodotti diversi non divisibili in un'unità chiara, o quando il totale complessivo non è visibile prima del clic su acquista.
- **Come ricrearla:**
```html
<fieldset class="bundle-grid" aria-label="Seleziona quantità">
  <label class="bundle-tile">
    <input type="radio" name="bundle" value="1" data-total="12.00" />
    <span class="bundle-qty">1 pezzo</span>
    <strong class="bundle-unit">12,00 €</strong>
    <span class="bundle-sub">al pezzo</span>
  </label>
  <label class="bundle-tile is-featured">
    <span class="bundle-badge">Più scelto</span>
    <input type="radio" name="bundle" value="3" data-total="30.00" checked />
    <span class="bundle-qty">3 pezzi</span>
    <strong class="bundle-unit">10,00 €</strong>
    <span class="bundle-sub">al pezzo · totale 30,00 €</span>
  </label>
  <label class="bundle-tile">
    <span class="bundle-badge">Miglior valore</span>
    <input type="radio" name="bundle" value="5" data-total="45.00" />
    <span class="bundle-qty">5 pezzi</span>
    <strong class="bundle-unit">9,00 €</strong>
    <span class="bundle-sub">al pezzo · totale 45,00 €</span>
  </label>
</fieldset>
```
```css
.bundle-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; border: 0; padding: 0; }
.bundle-tile { position: relative; display: grid; place-items: center; gap: 2px; padding: 14px 10px; border: 1.5px solid #d9d6cf; border-radius: 12px; cursor: pointer; text-align: center; }
.bundle-tile:has(input:checked) { border-color: #1c1917; background: #faf8f5; }
.bundle-tile input { position: absolute; opacity: 0; pointer-events: none; }
.bundle-unit { font-size: 1.125rem; font-variant-numeric: tabular-nums; }
.bundle-sub { font-size: 0.75rem; color: #6b6560; }
.bundle-badge { position: absolute; top: -10px; padding: 2px 8px; border-radius: 999px; background: #1c1917; color: #fff; font-size: 0.6875rem; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Completa i *Quantity Breaks* (23/12) sui consumabili di benesserezen.shop (incensi, candele, oli profumati, saponi naturali): prezzo unitario in grande + totale sempre leggibile. Non applicabile a pezzi unici (statue, lampade).
  - **Don't Mind the Gap:** **tenere**. Perfetta per i pacchetti di lezioni di Annalisa (es. singola vs 5 vs 10 lezioni: prezzo «a lezione» in evidenza e totale del pacchetto subito sotto).

### Transizioni attivate dallo scroll senza JavaScript («Flop-a-Prop on Scroll»)
- **Categoria:** 3. Ingressi e sequenza
- **Fonte:** @argyleink (Adam Argyle, Design Engineer @Shopify), https://x.com/argyleink/status/2135996640171536618 e https://nerdy.dev/scroll-flips-a-prop, 24/12/2026.
- **Cosa mostra:** un `@keyframes` minimale commuta una custom property CSS (`--in-view: yep`) tramite `animation-timeline: view()` e `animation-range: contain`. Un `@container style(--in-view: yep)` legge quella proprietà e attiva normali `transition` CSS sull'elemento figlio. Lo scroll fa solo da interruttore di stato: il movimento resta una transizione indipendente, non legata fotogramma per fotogramma alla rotellina.
- **Perché funziona:** elimina `IntersectionObserver` in JavaScript per i reveal allo scroll, mantiene separati *trigger* e *curva di ingresso*, ed è sicuro per i browser meno recenti grazie al degrado progressivo con `@supports (animation-timeline: view())` e `@container not style(--in-view: yep)` (nessun contenuto resta mai invisibile se la feature non è supportata).
- **Quando usarla:** ingressi leggeri di sezioni editoriali, card narrative o blocchi sotto la piega usando solo `opacity` e `transform`. **Quando evitarla:** hero e contenuti *above the fold* (non ritardare mai LCP), oppure effetti pesanti come `filter: blur()` su liste lunghe mobile.
- **Come ricrearla:**
```css
@keyframes in-view {
  from, to { --in-view: yep; }
}

.reveal-track {
  container-type: normal;
  animation: in-view linear both;
  animation-timeline: view();
  animation-range: contain;
}

.reveal-item {
  transition:
    opacity var(--bz-dur-ui, 250ms) var(--bz-ease-enter, cubic-bezier(.2,.7,.1,1)),
    transform var(--bz-dur-ui, 250ms) var(--bz-ease-enter, cubic-bezier(.2,.7,.1,1));
}

@supports (animation-timeline: view()) {
  @container not style(--in-view: yep) {
    .reveal-item {
      opacity: 0;
      transform: translateY(12px);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal-item { transition: none; transform: none; }
}
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere** (solo `opacity` + `translateY(12px)`, senza `blur()`, mai sopra la piega, durate dai token `--bz-dur-ui`).
  - **Don't Mind the Gap:** **tenere** per ingressi puliti delle sezioni sotto la piega senza aggiungere JS.

### Espansione progressiva da colonna feed a workspace a doppio rail (X Money web)
- **Categoria:** 2. Origine e continuità
- **Fonte:** @benjitaylor (Benji Taylor, Head of Design @x), https://x.com/benjitaylor/status/2135961558954267094, 24/12/2026 (video analizzato con `watchVideo`).
- **Cosa mostra:** nel redesign web di X Money l'utente parte dal layout standard a 3 colonne con sidebar globale espansa (icone + etichette) e vista Money nella colonna centrale. Entrando nel workspace dedicato, la sidebar globale si comprime in un rail di sole icone (tenendo evidenziata la sezione attiva), entra una sidebar secondaria locale (*Overview, Activity, Accounts, Cards, Recipients, Settings*) e la colonna centrale si espande a piena larghezza con 3 fasce ordinate: pillole Quick Actions, card saldo/grafico (preceduta da skeleton loader breve) e tabella attività multi-colonna.
- **Perché funziona:** combina *progressive disclosure* e continuità spaziale. Non affolla la navigazione globale quando non serve, mantiene un'ancora immediata per tornare al resto della piattaforma (rail icone) e libera spazio orizzontale reale per dati densi (grafici e tabelle).
- **Quando usarla:** web app, dashboard, aree riservate o strumenti con sotto-sezioni dense ospitati dentro un prodotto più ampio. **Quando evitarla:** storefront e-commerce vetrina, siti editoriali semplici e viewport mobile stretti (dove i due rail vanno sostituiti da bottom bar/drawer + tab orizzontali).
- **Come ricrearla:**
```css
.app-shell {
  display: grid;
  grid-template-columns: 240px 0px 1fr;
  transition: grid-template-columns 250ms cubic-bezier(.2, 0, 0, 1);
}
.app-shell[data-workspace="expanded"] {
  grid-template-columns: 64px 220px 1fr;
}
.local-nav {
  overflow: hidden;
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity 200ms ease, transform 200ms cubic-bezier(.2, .7, .1, 1);
}
.app-shell[data-workspace="expanded"] .local-nav {
  opacity: 1;
  transform: translateX(0);
}
@media (prefers-reduced-motion: reduce) {
  .app-shell, .local-nav { transition: none; transform: none; }
}
```
- **Compatibilità:**
  - **Benessere Zen:** **non portare** sullo storefront pubblico (struttura da web app/dashboard); **solo se serve** come riferimento per eventuali pannelli interni.
  - **Don't Mind the Gap:** **solo se serve** per un'eventuale futura area riservata studenti/materiali su desktop; non sulla landing pubblica.
## 24/12/2026: profilo Instagram inviato da Michael (@cielowebdesign)

### Spinner ritardato di 250 ms dentro il pulsante (anti-flicker)
- **Categoria:** 1. Feedback e conferma / 5. Tempo e frequenza
- **Fonte:** @cielowebdesign (Cielo | Components for Apps and Sites), https://www.instagram.com/reel/DhQ6iqwMvua/, 22/12/2026 (video analizzato con `watchVideo`).
- **Cosa mostra:** confronta un salvataggio rapido (~150 ms) in cui lo spinner appare subito (creando un lampo/sfarfallio che fa sembrare rotta l'interfaccia) con la regola del **ritardo di 250 ms**: se l'operazione finisce entro 250 ms, il pulsante passa direttamente a `✓ Salvato` senza mai mostrare lo spinner; se supera i 250 ms, lo spinner entra **dentro il pulsante premuto** (senza svuotare la card o spostare il layout). Per attese lunghe di più secondi si sostituisce lo spinner con una barra di avanzamento reale e micro-copy di stato (*«Caricamento...» → «Preparazione...»*).
- **Perché funziona:** un lampo di 100–150 ms non è abbastanza lungo per essere letto ma basta a far percepire instabilità e lentezza. Tenere lo spinner dentro il pulsante premuto preserva il contesto visivo della pagina e concentra l'attenzione sul punto esatto in cui l'utente ha agito.
- **Quando usarla:** pulsanti AJAX di salvataggio, *Aggiungi al carrello*, applicazione coupon, filtri rapidi e invio form. **Quando evitarla:** azioni sicuramente lunghe multi-secondo (esportazioni, upload file pesanti), dove serve subito una barra di avanzamento con fasi chiare.
- **Come ricrearla:**
```js
async function runWithDelayedSpinner(btn, asyncTask, delayMs = 250) {
  btn.disabled = true;
  const label = btn.textContent;
  btn.style.minWidth = `${btn.offsetWidth}px`; // evita salti di larghezza
  const timer = setTimeout(() => {
    btn.dataset.state = "loading";
    btn.setAttribute("aria-busy", "true");
  }, delayMs);
  try {
    await asyncTask();
    clearTimeout(timer);
    btn.dataset.state = "done";
    btn.textContent = "✓ Aggiunto";
  } finally {
    clearTimeout(timer);
    btn.removeAttribute("aria-busy");
    btn.disabled = false;
    setTimeout(() => {
      btn.dataset.state = "idle";
      btn.textContent = label;
      btn.style.minWidth = "";
    }, 1200);
  }
}
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere**. Perfetto per i pulsanti AJAX `+ Carrello` in PDP, collezioni e `[[bz-card]]` nelle guide, così le risposte veloci di Shopify non sfarfallano mai e quelle lente danno feedback pulito dentro il bottone.
  - **Don't Mind the Gap:** **tenere** per form di contatto/prenotazione e azioni rapide del portale.

### Selettore quantità con numero centrale digitabile
- **Categoria:** 6. Bersagli e numero di scelte
- **Fonte:** @cielowebdesign (Cielo | Components for Apps and Sites), https://www.instagram.com/reel/Dgfnz6xhdeb/, 03/12/2026 (video analizzato con `watchVideo`).
- **Cosa mostra:** uno stepper a pillola (`−  11  +`) in cui il numero centrale non è testo statico ma un vero campo numerico editabile. Al passaggio del cursore appare un bordo tratteggiato discreto; al tap/clic entra il cursore di testo, si digita `20` in un attimo e si conferma. I bottoni `−` e `+` restano per gli scatti da 1 (e la pressione prolungata come scorciatoia opzionale).
- **Perché funziona:** arrivare a 10 o 20 pezzi cliccando `+` è faticoso e quasi nessuno scopre che si può tenere premuto il tasto. Rendere il numero un vero input (`inputmode="numeric"`) non sporca il design compatto dello stepper ma elimina l'attrito per ordini multipli.
- **Quando usarla:** carrelli e-commerce, ordini multipli di consumabili, configuratori di quantità/posti/ore. **Quando evitarla:** pezzi unici o cataloghi dove quasi tutti comprano 1–3 unità e gli scaglioni prezzati (*Quantity Breaks*) funzionano meglio.
- **Come ricrearla:**
```html
<div class="stepper" role="group" aria-label="Quantità">
  <button type="button" class="stepper-btn" data-step="-1" aria-label="Diminuisci">−</button>
  <input class="stepper-val" type="text" inputmode="numeric" pattern="[0-9]*" value="1" aria-label="Quantità desiderata">
  <button type="button" class="stepper-btn" data-step="1" aria-label="Aumenta">+</button>
</div>
```
```css
.stepper { display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px; border: 1px solid rgb(0 0 0 / 12%); }
.stepper-btn { min-width: 44px; min-height: 44px; border-radius: 999px; border: 0; background: transparent; cursor: pointer; }
.stepper-val { width: 3ch; min-height: 44px; text-align: center; font-variant-numeric: tabular-nums; border: 1px dashed transparent; border-radius: 8px; background: transparent; }
.stepper-val:hover { border-color: rgb(0 0 0 / 22%); }
.stepper-val:focus-visible { border-style: solid; border-color: currentColor; outline: none; }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere** nel cart drawer e sui consumabili senza scaglioni fissi (incensi, candele, bomboniere/ordini multipli); su prodotti singoli a 1 pezzo non è prioritario.
  - **Don't Mind the Gap:** **solo se serve** (es. selezione numero di ore/lezioni personalizzate).
## 24/12/2026: post X inviato da Michael (@gkurttech)

### Checklist «How to unslop your UI» — 10 segnali di UI generata da IA e fix immediati
- **Categoria:** 7. Gerarchia e attenzione
- **Fonte:** @gkurttech (Gokhan Kurt, UI engineer), https://x.com/gkurttech/status/2136014514784989589, 24/12/2026 (video 63s analizzato con `watchVideo`).
- **Cosa mostra:** 10 prima/dopo secchi sui tic visivi più comuni delle interfacce AI-generated e il relativo intervento per ripulirle:
  1. **Niente bordi colorati a sinistra** su ogni riga/card (sostituire con spaziatura pulita).
  2. **Togli il testo extra:** elimina i micro-testi grigi esplicativi sotto ogni titolo, etichetta di campo e bottone quando la label basta da sola.
  3. **Mai annidare modali** (3 modali impilati uno sopra l'altro): integra le sotto-scelte inline nel modale principale (es. campo ricerca + chip selezionati).
  4. **Copy semplice nelle etichette UI:** nomi funzionali (*File, Spazio, Backup*) al posto di frasi da marketing (*«I tuoi file, finalmente liberi»*).
  5. **Rivedi e taglia ancora:** rimuovi banner di benvenuto, KPI card riempitive e cornici tratteggiate decorative che rubano spazio al contenuto operativo.
  6. **I badge servono solo per le eccezioni:** gli stati normali (*Consegnato, In orario, Disponibile*) restano testo neutro; il badge colorato si usa solo per ciò che richiede attenzione (*In ritardo, Ultimi pezzi, Esaurito*).
  7. **Zero layout shift (CLS):** dichiara sempre `aspect-ratio` o altezza fissa sul contenitore immagine prima del caricamento, così testi e bottoni sotto non saltano mai.
  8. **Rendi cliccabile l'intera riga:** sostituisci il micro-bottone `Vedi` isolato a destra con hover su tutta la riga e chevron discreta (`>`).
  9. **Ancora il totale al punto d'azione:** come nelle app e-commerce reali, il totale ordine sta attaccato sopra la CTA di conferma, mai scollegato in cima alla schermata.
  10. **Skeleton fedele alla forma finale:** lo skeleton di caricamento deve replicare la geometria esatta delle righe reali (es. cerchio avatar + 2 righe), mai una griglia generica di rettangoli.
- **Perché funziona:** le interfacce «slop» non falliscono per un singolo errore, ma per l'accumulo di decorazioni automatiche (bordi, badge ovunque, testi ridondanti, KPI inutili, modali su modali) che alzano il rumore visivo e nascondono ciò che conta. Ogni fix toglie attrito cognitivo o fisico (legge di Fitts sulla riga cliccabile, gerarchia sui badge d'eccezione, stabilità percettiva con CLS zero).
- **Quando usarla:** come passata di revisione finale su qualsiasi pagina, dashboard, carrello, lista ordini o scheda prodotto prima del rilascio. **Quando evitarla:** non applicare il punto 4 (copy asciutto) ai titoli editoriali o narrativi dove la voce del brand è il valore (vale per etichette UI, tab, form e navigazione).
- **Come ricrearla:**
```css
/* 6. Badge solo per eccezioni */
.status { color: var(--ink-muted, #666); font-size: 0.875rem; }
.status[data-exception="true"] {
  display: inline-flex; padding: 2px 8px; border-radius: 999px;
  background: rgb(185 28 28 / 12%); color: #991b1b; font-weight: 500;
}

/* 7. Zero layout shift sulle immagini */
.media-frame { aspect-ratio: 4 / 5; overflow: hidden; background: var(--surface-2, #eee); }
.media-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* 8. Intera riga cliccabile (Fitts) */
.list-row {
  display: flex; align-items: center; justify-content: space-between;
  min-height: 48px; padding: 12px 16px; text-decoration: none; color: inherit;
  transition: background-color 150ms ease;
}
.list-row:hover, .list-row:focus-visible { background: rgb(0 0 0 / 4%); }
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere** tutta la checklist (soprattutto badge solo per eccezioni come *Esaurito / Ultimi pezzi*, zero layout shift sulle foto prodotto, riga intera cliccabile in ricerca/account, totale attaccato alla CTA nel carrello, copy asciutto su form e controlli).
  - **Don't Mind the Gap:** **tenere** per form, portale materiali, liste lezioni e pagine corsi (zero modali annidati, zero micro-testi superflui, zero bordi colorati a sinistra).
## 24/12/2026: 16 post X inviati da Michael (batch colore/brand/UI)

### Palette naturale tradotta in 4 token UI con contrasto AAA dichiarato (@tamina_queen_s)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @tamina_queen_s (Tamina), https://x.com/tamina_queen_s/status/2136087580886376887, 24/12/2026 (12 immagini verificate una per una).
- **Cosa mostra:** 12 palette «nature-inspired» (Glacier Slate, Midnight Pine, Monsoon Moss, Volcanic Basalt, Lavender Meadow, Aurora Night, Alpine Dusk…) costruite sempre con la stessa scheda: una foto di natura al centro e, sopra e sotto, 4 riquadri con ruolo dichiarato, HEX, RGB e posizione percentuale. I ruoli sono sempre gli stessi: `--bg · background` (0%), `--surface · panels` (24%), `--accent · primary action` (74%) e `--text · foreground` (92%). In basso c'è il blocco CSS pronto (`[data-theme="glacier-slate"] { --bg: #F2F6F9; --surface: #E1EAF0; --accent: #1F6F8B; --text: #142A36; }`) e due misure di contrasto: testo su sfondo e testo su superficie, tutte `AAA` (da 12,2:1 a 15,7:1 nelle schede controllate). Metà schede sono `LIGHT UI`, metà `DARK UI`, ognuna con un caso d'uso scritto (es. «Docs and analytics dashboards», «Monitoring and observability UIs», «Landing pages and portfolios»).
- **Perché funziona:** una palette smette di essere un campionario di colori belli quando ogni colore ha un mestiere fisso (è la stessa logica della regola 60-30-10, qui in versione token). Le percentuali sulla scala 0–92% dicono anche la gerarchia di luminosità: fondo e superficie vicini tra loro, testo lontanissimo, accento in mezzo e riservato all'azione primaria. Dichiarare il contrasto misurato trasforma il gusto in una scelta verificabile.
- **Quando usarla:** per impostare o rivedere i token colore di un tema (chiaro o scuro), per scegliere palette stagionali o di collezione partendo da una foto reale, per confrontare due direzioni cromatiche con numeri invece che a occhio. **Quando evitarla:** come ricetta da copiare tale e quale (le foto sono decorative e le palette servono da spunto); non aggiungere un quinto o sesto colore «perché bello» senza dargli un ruolo; non usare l'accento per testi lunghi.
- **Come ricrearla:**
```css
/* Stessa struttura a 4 ruoli della scheda: fondo, superficie, accento, testo */
[data-theme="glacier-slate"] {
  --bg: #F2F6F9;       /* 0%  · fondo pagina */
  --surface: #E1EAF0;  /* 24% · card e pannelli */
  --accent: #1F6F8B;   /* 74% · solo azione primaria */
  --text: #142A36;     /* 92% · testo */
}
body { background: var(--bg); color: var(--text); }
.card { background: var(--surface); }
.btn-primary { background: var(--accent); color: var(--bg); }
```
```js
// Controllo contrasto WCAG testo/fondo e testo/superficie prima di approvare una palette
const lum = (hex) => {
  const [r, g, b] = hex.match(/\w\w/g).map(h => parseInt(h, 16) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(1);
};
console.log(contrast("#142A36", "#F2F6F9"), contrast("#142A36", "#E1EAF0")); // ≈ 13.7 e 12.2
```
- **Compatibilità:**
  - **Benessere Zen:** **tenere come metodo**, non come palette: usare la struttura a 4 ruoli + contrasto dichiarato per documentare i colori già approvati del brand (ossidiana, oro, crema) e per eventuali tinte di famiglia/collezione scelte da Michael; non sostituire la palette BZ con quelle del post.
  - **Don't Mind the Gap:** **tenere** per documentare i token di portale e materiali con contrasto AAA verificato.

### Sito giocoso con pannelli impilati a «cartella» e un solo personaggio ricorrente (Tuck, via @uihssn)
- **Categoria:** 9. Brand identity, logo e sistemi visivi / 7. Gerarchia e attenzione
- **Fonte:** @uihssn (Ahmed, design partner), https://x.com/uihssn/status/2135752263738241457, 23/12/2026 («The internet needs more playful websites like this.»; 5 immagini della landing Tuck verificate una per una).
- **Cosa mostra:** la landing di *Tuck*, un archivio personale di documenti. Ogni sezione è un pannello a tutta larghezza con angoli superiori molto arrotondati che **si sovrappone** a quello precedente come una cartellina infilata sopra l'altra; ogni pannello ha un colore pieno diverso (corallo, giallo, azzurro, blu notte, rosa, verde, crema). Un solo personaggio, due grandi occhi tondi blu, spunta da dietro i bordi dei pannelli, dai cassetti e perfino dentro il wordmark `tuck` del footer (gli occhi sostituiscono il foro della `u`). Le sezioni spiegano il prodotto con scene illustrate: «Three moves. No filing.» (3 passi numerati con pallino colorato), «Five folders. That's your whole life.» (5 colonne-cartella colorate: Home, Money, Travel, Family, Health), ricerca in linguaggio naturale con chip di esempio, timeline annuale «It sleeps until you need it.» su fondo notte, pricing a 3 cartelle (Pocket $0, Drawer $4, Whole house $7). Tipografia: un grottesco molto bold e tondo per titoli e wordmark, testo piccolo asciutto.
- **Perché funziona:** la giocosità non è sparsa a caso, è costruita su due regole ripetute: (1) la forma «cartella impilata» racconta il prodotto stesso (mettere via le cose in cartelle) e dà ritmo e profondità allo scroll senza effetti pesanti; (2) un unico motif (gli occhi) torna in punti diversi e rende il brand riconoscibile anche senza logo, come il *Single-Motif Brand System* già in libreria. I colori pieni cambiano a ogni sezione ma la struttura resta identica, quindi la pagina è vivace ma ordinata.
- **Quando usarla:** landing di prodotti consumer, brand con tono caldo e simpatico, pagine che devono spiegare un processo in 3 passi o categorie in poche colonne illustrate; sistemi visivi dove serve un personaggio/mascotte semplice. **Quando evitarla:** prodotti premium, lusso o istituzionali dove il tono giocoso abbassa la percezione di valore; pagine dense di informazioni (tabelle, confronti) dove i pannelli colorati diventano rumore; non mescolare più mascotte o stili di illustrazione diversi.
- **Come ricrearla:**
```html
<section class="panel" style="--panel:#FF6B4A">…hero…</section>
<section class="panel" style="--panel:#FFD23F">…3 passi…</section>
<section class="panel" style="--panel:#5BB8F5">…integrazioni…</section>
```
```css
.panel {
  position: relative;
  background: var(--panel);
  border-radius: 48px 48px 0 0;
  margin-top: -48px;          /* si sovrappone al pannello precedente come una cartella */
  padding: clamp(48px, 8vw, 120px) clamp(20px, 6vw, 96px);
}
.panel:first-child { margin-top: 0; border-radius: 0; }
.panel + .panel { box-shadow: 0 -12px 32px rgb(0 0 0 / 6%); } /* stacco morbido, niente glow */
@media (max-width: 600px) { .panel { border-radius: 28px 28px 0 0; margin-top: -28px; } }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve**: l'idea del pannello impilato a bordo arrotondato può dare ritmo a una landing narrativa o a una pagina collezione, ma con i colori del brand (crema, ossidiana, oro) e senza mascotte a occhi; l'estetica esoterica scelta da Simona resta sopra.
  - **Don't Mind the Gap:** **non portare** il tono giocoso e i colori pieni multipli su portale e materiali; al massimo la struttura «3 passi numerati» come schema di contenuto.

### Coppia accento acido + neutro scuro caldo con scala tonale e contrasto dichiarato (Citron / Graphite, @DevDsgn)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @DevDsgn (Dev Patel, designer who codes), https://x.com/devdsgn/status/2135826986836849064, 23/12/2026 (7 immagini verificate).
- **Cosa mostra:** una palette di 2 colori ispirata a hi-fi e vinili vintage: **Citron `#EBE363`** (giallo-lime acido) e **Graphite `#292827`** (nero caldo). Le schede mostrano: il colore pieno con nome, HEX e rapporto di contrasto stampato in alto (Citron `11.00:1`), la scala tonale a 12 gradini dal quasi bianco al quasi nero con il colore base marcato da un pallino, foto d'atmosfera coerenti (giradischi con testina verde lime, cassa nera su parete citron, dischi in vinile, poltrona in una stanza giallo lime con luce a taglio) e una prova tipografica `Aa / TEXT` con il colore del testo su fondo chiaro e il pallino del colore.
- **Perché funziona:** due colori soli, uno chiarissimo e saturo e uno scurissimo e caldo, danno contrasto forte senza diventare freddi o «tech». La scala tonale trasforma la coppia in un sistema usabile (fondi tenui, bordi, testo secondario) e il contrasto dichiarato dice subito dove il colore può fare da testo e dove solo da fondo. Le foto mostrano la palette applicata a materiali reali, così si capisce il tono prima di usarla.
- **Quando usarla:** identità con carattere deciso ma caldo (musica, artigianato, food, editoria), temi scuri con un solo accento luminoso, scelta di un accento per CTA o dettagli su fondo quasi nero. **Quando evitarla:** quando il brand ha già una palette approvata da rispettare; non usare il citron come testo su fondi chiari (contrasto insufficiente) né come fondo esteso accanto a foto prodotto che devono restare fedeli.
- **Come ricrearla:**
```css
:root {
  --citron: #EBE363;
  --graphite: #292827;
  /* scala derivata: mescola il colore base con bianco o nero */
  --citron-100: color-mix(in oklab, var(--citron) 18%, white);
  --citron-300: color-mix(in oklab, var(--citron) 55%, white);
  --citron-700: color-mix(in oklab, var(--citron) 70%, black);
  --graphite-600: color-mix(in oklab, var(--graphite) 70%, white);
}
.dark-stage { background: var(--graphite); color: var(--citron); } /* 11:1, testo accento su scuro */
```
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve** come reference di metodo (coppia + scala + contrasto dichiarato); il citron non entra nella palette BZ approvata (ossidiana, oro, crema).
  - **Don't Mind the Gap:** **solo se serve** per eventuali temi scuri con accento unico; non nei materiali didattici senza motivo.

## 24/12/2026: recupero dei 13 post scartati dal batch (richiesta di Michael: «tieni tutto, anche i colori come abbinamenti che funzionano»)

> Nota di metodo: questi post erano stati scartati come campionari o promo. Su richiesta esplicita di Michael ora sono salvati come **riferimenti visivi di abbinamento** (palette, coppie, gradienti, font). Dove il post originale era promozionale o una CTA, la scheda lo dice. Gli HEX sono quelli stampati sulle immagini; dove non erano scritti (wallpaper, font) sono campionati dai pixel delle immagini scaricate. I rapporti di contrasto indicati li ho calcolati io con la formula WCAG.

### 6 coppie di colore inattese ispirate ai gelati (Cherry/Sky, Cobalt/Blush, Ganache/Mallow, Emerald/Marigold, Cerise/Custard, Damson/Gelato, @angelvelvt)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @angelvelvt (Velvet angel), https://x.com/angelvelvt/status/2135873838390935896, 24/12/2026 ore 00:03 (ora di Roma) («6 unexpected color pairings, ranked by how hungry they made me»; 6 immagini verificate).
- **Cosa mostra:** 6 immagini divise a metà, sopra una foto di frutta o crema colorata (ciliegie, blu elettrico, cioccolato, menta, lamponi, mirtilli) e sotto una foto di gelato a palline del secondo colore. Al centro due riquadri affiancati con nome, HEX, RGB e CMYK:
  1. **Cherry `#BC0829`** + **Sky `#A9DAFF`** — rosso ciliegia intenso su azzurro ghiaccio.
  2. **Cobalt `#163DDF`** + **Blush `#FFAA98`** — blu cobalto saturo su pesca rosato.
  3. **Ganache `#502417`** + **Mallow `#FFA5CD`** — marrone cioccolato su rosa marshmallow.
  4. **Emerald `#008859`** + **Marigold `#FFB51C`** — verde smeraldo su giallo calendula.
  5. **Cerise `#C2185B`** + **Custard `#FFE9A0`** — lampone su giallo crema.
  6. **Damson `#552052`** + **Gelato `#B9DD78`** — prugna scura su verde pistacchio chiaro.
- **Ruoli consigliati:** il colore saturo o scuro (Cherry, Cobalt, Ganache, Emerald, Cerise, Damson) fa da **accento forte / fondo di sezione / testo**; il colore chiaro e pastello (Sky, Blush, Mallow, Marigold, Custard, Gelato) fa da **fondo o superficie**. Esempio: fondo Sky, testo e bottoni Cherry.
- **Perché funziona:** sono coppie quasi complementari (rosso/azzurro, blu/arancio-pesca, viola/verde) ma con una differenza di luminosità netta: un colore è pieno e saturo, l'altro è chiaro e morbido. Così il contrasto resta leggibile e l'abbinamento sembra «goloso» e non aggressivo. Le coppie 3 (7,2:1) e 6 (8,0:1) hanno contrasto sufficiente anche per testo; 1 (4,4:1), 2 (4,1:1) e 5 (4,9:1) reggono testo grande o elementi grafici; 4 (2,5:1) va usata solo come accostamento di superfici, con testo scuro sopra.
- **Quando usarla:** packaging, collezioni stagionali, sezioni promo o social con tono vivace, scelta di un accento inatteso su fondo pastello. **Quando evitarla:** interfacce sobrie o istituzionali; non usare le due tinte entrambe come testo; la coppia Emerald/Marigold non va usata per testo su fondo colorato.
- **Come ricrearla:**
```css
:root {
  --cherry: #BC0829;  --sky: #A9DAFF;
  --ganache: #502417; --mallow: #FFA5CD;   /* 7,2:1 */
  --damson: #552052;  --gelato: #B9DD78;   /* 8,0:1 */
}
.pairing-card { background: var(--mallow); color: var(--ganache); }
.pairing-card .btn { background: var(--ganache); color: var(--mallow); }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo come reference di abbinamento**; la palette BZ approvata (ossidiana, oro, crema) resta quella. Ganache/Mallow e Damson/Gelato sono le più vicine al tono caldo/esoterico.
  - **Don't Mind the Gap:** **non portare** queste coppie sature nei materiali didattici; al massimo come spunto per illustrazioni.

### 20 palette gradiente verticali con 3 stop e scala a 5 tinte (@yahyavision)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @yahyavision (Yahyavision), https://x.com/yahyavision/status/2136107126615420997, 24/12/2026 ore 15:30 (ora di Roma) («Gradient Color Palettes»; 20 immagini verificate).
- **Cosa mostra:** 20 schede, ognuna un gradiente verticale (`angle 180°`) con nome, tre stop (`FROM`, `VIA`, `TO`) e in basso 5 pastiglie che campionano il gradiente. Elenco (FROM → VIA → TO):
  - midnight-bloom `#0A0A1F → #7B2CBF → #FFC2E0` · grape-soda `#F3E8FF → #9333EA → #2E1065` · peacock `#083D2E → #1C9B88 → #2A1E7A` · electric-dream `#00F5D4 → #4361EE → #F15BB5`
  - cherry-cola `#FFE4E1 → #C0262E → #2A0A0D` · rose-gold `#FFF4EC → #E8A598 → #7A4A57` · steel-sky `#F1F5F9 → #94A3B8 → #0F172A` · tropical-punch `#FFE14D → #FF4F79 → #5A189A`
  - volcanic `#0D0D0D → #A10E0E → #FFB347` · cotton-candy `#FFD6EC → #D6B8FF → #C9F2FF` · matcha-latte `#F7F3E3 → #A9C97A → #24452C` · deep-ocean `#E0F7FF → #2A8FD8 → #0A1A4A`
  - coral-reef `#FFE5D9 → #FF6F61 → #6B1E4F` · lilac-haze `#F6F0FF → #B49CFF → #3B2F9E` · desert-sand `#FFF5E1 → #E0A960 → #5E3B23` · neon-citrus `#F4FF61 → #6FE08A → #0A5C7A`
  - sea-glass `#F2FFFB → #8FD9C4 → #2F5D62` · watermelon `#FFE3E3 → #FF4D6D → #1F7A4C` · mango-tango `#FFF1B8 → #FF8A30 → #8E1F4A` · aurora-night `#0B1033 → #2E8BC0 → #D6FFE9`
- **Ruoli consigliati:** negli schemi chiari (rose-gold, steel-sky, matcha-latte, sea-glass, desert-sand, cotton-candy) lo stop `FROM` chiaro è il **fondo**, il `VIA` è **superficie/accento tenue**, il `TO` scuro è il **testo**. Negli schemi scuri (midnight-bloom, peacock, volcanic, aurora-night) il `FROM` scuro è il **fondo** e il `TO` chiaro è il **testo o accento luminoso**.
- **Perché funziona:** ogni gradiente passa da una tinta all'altra restando nella stessa famiglia di luminosità o attraversandola in modo continuo, quindi non ci sono «salti» sporchi. Le 5 pastiglie mostrano che un gradiente è anche una scala: si possono estrarre colori pieni coerenti per bottoni, chip e bordi senza inventare nuove tinte.
- **Quando usarla:** sfondi di hero o di card promozionali, copertine, social, scelta rapida di una scala coerente partendo da un'atmosfera (notte, matcha, deserto). **Quando evitarla:** dietro testo lungo o moduli, dove il gradiente riduce il contrasto in modo variabile; evitare gli schemi neon (electric-dream, tropical-punch, neon-citrus) nei brand sobri; niente gradienti con glow.
- **Come ricrearla:**
```css
.hero-matcha {
  background: linear-gradient(180deg, #F7F3E3 0%, #A9C97A 50%, #24452C 100%);
}
/* colori pieni estratti dalla scala del gradiente */
:root { --matcha-bg: #F7F3E3; --matcha-accent: #A9C97A; --matcha-text: #24452C; }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo come reference**; eventuali gradienti solo tenui e nei toni del brand. Desert-sand e matcha-latte sono i più vicini come calore.
  - **Don't Mind the Gap:** **solo se serve** per copertine o intestazioni, mai dietro il testo delle lezioni.

### 12 palette mensili 2027 a 4 stop con ruoli di luminosità (@rebecca_mqwy)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @rebecca_mqwy (Rebecca Miller), https://x.com/rebecca_mqwy/status/2135800857149214899, 23/12/2026 ore 19:13 (ora di Roma) («Color palette for 2027»; 12 immagini verificate).
- **Cosa mostra:** una scheda per mese, con foto di stagione al centro e 4 colori della stessa tinta a luminosità crescente, marcati 0%, 22%, 80%, 100%, più 4 pastiglie in basso. Ogni palette ha un nome:
  | Mese | Nome | 0% fondo | 22% superficie | 80% accento | 100% testo | testo/fondo |
  |---|---|---|---|---|---|---|
  | Gennaio | Hoarfrost Silver | `#F2F6FA` | `#C9D6E3` | `#6F8AA6` | `#1E2C3D` | 13,0:1 |
  | Febbraio | Winterberry | `#FFECEC` | `#F4A9A8` | `#B8323A` | `#4A0D14` | 13,6:1 |
  | Marzo | Daffodil Light | `#FFF8DC` | `#FEE38A` | `#E8B01E` | `#6B4A05` | 7,6:1 |
  | Aprile | Wisteria Haze | `#F4EEFF` | `#CDB8F0` | `#8A63C9` | `#2E1A52` | 13,4:1 |
  | Maggio | Peony Blush | `#FFF0F3` | `#F8BCCB` | `#D9607E` | `#5C1426` | 12,0:1 |
  | Giugno | Garden Mint | `#EEFBF3` | `#A8E6C1` | `#3BAE73` | `#0D3D27` | 11,5:1 |
  | Luglio | Summer Peach | `#FFF3E8` | `#FFC79E` | `#F08A4B` | `#6A2A0E` | 9,9:1 |
  | Agosto | Sunflower Gold | `#FFF7D6` | `#FFD95A` | `#E59A0B` | `#4F2A03` | 11,7:1 |
  | Settembre | Harvest Grape | `#F3ECF7` | `#C6A6D6` | `#6E3F8C` | `#24102F` | 15,3:1 |
  | Ottobre | Copper Oak | `#FFF1E2` | `#F5B27A` | `#B5541E` | `#3E1606` | 14,3:1 |
  | Novembre | Misty Wheat | `#F7F1E6` | `#E0CDA8` | `#9C8158` | `#3A2C1A` | 12,0:1 |
  | Dicembre | Twilight Snow | `#EEF1FF` | `#B7C2F2` | `#4B5BB8` | `#10163F` | 15,4:1 |
- **Perché funziona:** è una palette monocromatica con gerarchia di luminosità già decisa: fondo quasi bianco tinto, superficie chiara, accento medio, testo scurissimo della stessa tinta. Il testo sul fondo supera sempre 7,6:1 e sulla superficie sempre 6,4:1, quindi ogni mese è usabile come tema chiaro coerente. Cambiando solo la tinta si ottiene una collezione stagionale senza perdere struttura.
- **Quando usarla:** temi stagionali o mensili (newsletter, collezioni, calendari), landing di collezione, pagine evento. **Quando evitarla:** come tema unico di un brand che ha già una palette; l'accento (80%) spesso non regge testo bianco (Marzo 2,0:1, Agosto 2,3:1, Luglio 2,5:1): su accento giallo/pesca usare il testo scuro 100%.
- **Come ricrearla:**
```css
[data-month="ottobre"] { --bg:#FFF1E2; --surface:#F5B27A; --accent:#B5541E; --text:#3E1606; }
[data-month="novembre"] { --bg:#F7F1E6; --surface:#E0CDA8; --accent:#9C8158; --text:#3A2C1A; }
body { background: var(--bg); color: var(--text); }
.card { background: color-mix(in oklab, var(--surface) 45%, var(--bg)); }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve** per collezioni stagionali; Ottobre (Copper Oak) e Novembre (Misty Wheat) sono i più vicini a crema/oro/terra. Non sostituiscono la palette approvata.
  - **Don't Mind the Gap:** **solo se serve** per distinguere moduli o livelli con tinte diverse mantenendo la stessa struttura.

### 6 coppie di colore «dal cibo» caldo/freddo o scuro/crema (@rebecca_mqwy)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @rebecca_mqwy (Rebecca Miller), https://x.com/rebecca_mqwy/status/2135834075730727145, 23/12/2026 ore 21:25 (ora di Roma) («Color palette from nature»; 6 immagini verificate).
- **Cosa mostra:** 6 immagini con due foto di ingredienti sovrapposte e due riquadri con nome e HEX:
  1. **Turmeric `#E3A72F`** + **Blueberry `#3B4A8C`** — curcuma su mirtilli.
  2. **Matcha `#8FAE5A`** + **Raspberry `#C7345A`** — matcha su lamponi.
  3. **Espresso `#482E22`** + **Oat Milk `#EADFC9`** — caffè su crema d'avena.
  4. **Tangerine `#F28A2E`** + **Blue Curaçao `#1D8CC5`** — mandarini su ghiaccio blu.
  5. **Blackberry `#3B1F3E`** + **Key Lime `#B5CC4A`** — more su lime.
  6. **Watermelon `#E8505B`** + **Honeydew `#C9E3A8`** — anguria su melone verde.
- **Ruoli consigliati:** nelle coppie con un colore scuro (Espresso/Oat Milk, Blackberry/Key Lime) lo scuro è **testo o fondo scuro** e il chiaro è **fondo o testo su scuro**. Nelle coppie di media luminosità (Turmeric/Blueberry, Tangerine/Blue Curaçao) uno fa da **fondo di sezione** e l'altro da **accento/illustrazione**.
- **Perché funziona:** contrasto caldo/freddo (giallo-arancio contro blu, verde contro rosso) oppure scuro/chiaro netto. Espresso/Oat Milk (9,4:1) e Blackberry/Key Lime (8,1:1) sono leggibili come testo; le altre (2,1–3,9:1) funzionano come accostamento di superfici, non come testo su colore.
- **Quando usarla:** food, beverage, benessere, packaging, illustrazioni; Espresso/Oat Milk come base neutra calda per pagine editoriali. **Quando evitarla:** Matcha/Raspberry e Watermelon/Honeydew per testo; non mescolare più coppie nella stessa schermata.
- **Come ricrearla:**
```css
:root { --espresso:#482E22; --oat-milk:#EADFC9; --blackberry:#3B1F3E; --key-lime:#B5CC4A; }
.editorial { background: var(--oat-milk); color: var(--espresso); }      /* 9,4:1 */
.dark-band { background: var(--blackberry); color: var(--key-lime); }   /* 8,1:1 */
```
- **Compatibilità:**
  - **Benessere Zen:** **Espresso/Oat Milk tenere come reference** di neutro caldo vicino a crema/terra; le altre solo come spunto per collezioni.
  - **Don't Mind the Gap:** **solo se serve** Espresso/Oat Milk per copertine calde; evitare le coppie sature.

### 5 gradienti botanici sfocati con grana e palette a 5 tinte (@prem_uiux)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @prem_uiux (Prem Pandey), https://x.com/prem_uiux/status/2135956907416531293, 24/12/2026 ore 05:33 (ora di Roma) («Some Gradient Inspirations 🌺»; 5 immagini verificate).
- **Cosa mostra:** 5 sfondi astratti con fiori molto sfocati, grana da pellicola e texture, titolo in serif chiaro e breve descrizione; in basso una striscia di 5 colori con HEX:
  1. **solaris poppy drift** — `#EF3B36` `#FB763E` `#EF939E` `#FFBC52` `#FFF5E8` (papavero rosso/arancio/rosa/giallo, crema).
  2. **midnight iris wind** — `#3D40A9` `#5F5BC3` `#947ECB` `#7FCDE3` `#CFCFFF` (iris blu/viola, ciano, lavanda).
  3. **matcha moss aura** — `#859530` `#A8C73B` `#D1E57A` `#9FDF94` `#EFF9E1` (verdi matcha e muschio).
  4. **terracotta peony haze** — `#7E290C` `#CC5722` `#D16264` `#DF7A60` `#F7D3BF` (terracotta, siena, rosa antico, pesca).
  5. **glacier lotus echo** — `#1C4F91` `#4EBAEA` `#92A7EC` `#F69757` `#769749` (cobalto, azzurro, pervinca, con accento arancio e verde).
- **Ruoli consigliati:** la tinta più chiara (crema/lavanda chiarissima) è il **fondo**; le tinte medie sono **superfici e illustrazioni**; la più scura o satura è **testo o accento**. In terracotta: fondo `#F7D3BF`, testo `#7E290C`.
- **Perché funziona:** ogni palette nasce da un'immagine sfocata, quindi le tinte sono vicine tra loro in temperatura e saturazione e si mescolano senza stacchi. La grana toglie l'effetto «gradiente digitale lucido». Glacier lotus è l'eccezione: ha due accenti complementari (arancio e verde) su base blu, utile per un tocco vivace.
- **Quando usarla:** sfondi decorativi di hero, copertine, social, moodboard di brand naturali o floreali. **Quando evitarla:** dietro testo o prodotti (lo sfondo sfocato ruba attenzione e altera i colori del prodotto); non usare come glow; in UI tenere i colori pieni estratti, non lo sfondo fotografico.
- **Come ricrearla:**
```css
:root { --terra-900:#7E290C; --terra-600:#CC5722; --terra-400:#DF7A60; --terra-100:#F7D3BF; }
.hero-terra {
  background: radial-gradient(120% 90% at 30% 20%, var(--terra-400), var(--terra-600) 60%, var(--terra-900));
  color: var(--terra-100);
}
/* grana leggera opzionale, solo decorativa */
.hero-terra::after { content:""; position:absolute; inset:0; opacity:.06; background-image:url("noise.png"); pointer-events:none; }
```
- **Compatibilità:**
  - **Benessere Zen:** **terracotta peony haze e matcha moss aura solo come reference** di atmosfera calda/naturale; niente sfondi sfocati dietro i prodotti.
  - **Don't Mind the Gap:** **non portare** gli sfondi sfocati; al massimo le tinte piene per copertine.

### 6 coppie di colore estratte dalla «Notte stellata» di Van Gogh (@MeditateColor)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @MeditateColor (Meditations in Color), https://x.com/meditatecolor/status/2136031633597985093, 24/12/2026 ore 10:30 (ora di Roma) («Six color pairings from Vincent van Gogh's The Starry Night (1889)»; 6 immagini verificate).
- **Cosa mostra:** lo stesso dipinto come fondo e, al centro, due riquadri affiancati con nome, HEX, RGB e CMYK:
  1. **Cobalt Sky `#4E6AA4`** + **Moon Yellow `#CDB53B`**
  2. **Cypress `#131C17`** + **Olive Bush `#576031`**
  3. **Night Roofs `#0B1026`** + **Village Lamp `#A2994C`**
  4. **Slate Swirl `#59749F`** + **Hill Light `#879B9A`**
  5. **Indigo Sky `#151E47`** + **Star Cream `#AEB8B0`**
  6. **Milky Pale `#A9B6AD`** + **Deep Cobalt `#2C457D`**
- **Ruoli consigliati:** Night Roofs, Indigo Sky e Cypress come **fondo scuro** o **testo**; Village Lamp, Moon Yellow e Star Cream come **accento/testo su scuro**; Milky Pale e Hill Light come **superficie chiara**; Cobalt Sky, Slate Swirl e Deep Cobalt come **accento medio o superficie**.
- **Perché funziona:** blu notte e giallo ocra sono complementari ma entrambi smorzati, quindi il contrasto è caldo e notturno, non elettrico. Night Roofs/Village Lamp (6,4:1) e Indigo Sky/Star Cream (7,9:1) sono leggibili come testo; Milky Pale/Deep Cobalt (4,4:1) regge testo grande; Cypress/Olive Bush (2,6:1) e Slate Swirl/Hill Light (1,6:1) sono accostamenti tono su tono, da usare con un terzo colore chiaro per il testo.
- **Quando usarla:** temi notte, meditazione, astrologia, tarocchi, packaging mistico, sezioni scure con un accento oro tenue. **Quando evitarla:** pagine che devono risultare luminose e commerciali; non usare le coppie tono su tono per testo.
- **Come ricrearla:**
```css
:root { --night-roofs:#0B1026; --village-lamp:#A2994C; --indigo-sky:#151E47; --star-cream:#AEB8B0; --milky-pale:#A9B6AD; --deep-cobalt:#2C457D; }
.night { background: var(--night-roofs); color: var(--star-cream); }
.night .accent { color: var(--village-lamp); }      /* 6,4:1 su Night Roofs */
.night .card { background: var(--indigo-sky); }
```
- **Compatibilità:**
  - **Benessere Zen:** **reference utile** per il tono esoterico/notturno scelto da Simona: blu notte + oro tenue è vicino a ossidiana + oro; da proporre solo come spunto, senza cambiare la palette approvata.
  - **Don't Mind the Gap:** **non portare** salvo materiali speciali.

### Palette a 3 colori Chamoisee / Mauve Mist / Sea Fern con scale tonali (@AlexCristache)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @AlexCristache (Alex Cristache, Mindful Motif), post originale https://x.com/alexcristache/status/2135786415375954073, 23/12/2026 ore 18:15 (ora di Roma) («Just like dried flowers, some color combinations are timeless…»); ripubblicato dallo stesso autore citandolo in https://x.com/alexcristache/status/2135902211423006940, 24/12/2026 ore 01:55 (ora di Roma). Le immagini dei due post sono identiche (verificato con md5).
- **Nota sull'accorpamento:** la citazione di @ayaahmed157 (https://x.com/ayaahmed157/status/2135795166275375209) mostra una **palette diversa** (Blaze Orange / Natural Indigo): l'ho salvata nella scheda successiva invece di mescolarla qui.
- **Cosa mostra:** **Chamoisee `#A0785A`** (cammello/cuoio), **Mauve Mist `#C49BD4`** (lilla polveroso), **Sea Fern `#656D54`** (verde felce grigiastro). Il post riporta il contrasto di ciascuno: Chamoisee 5,32:1, Mauve Mist 8,98:1, Sea Fern 5,42:1 (contro bianco o nero a seconda della luminosità). Ci sono still-life di fiori secchi, papaveri e vasi in vetro nei toni della palette e la scala tonale di Sea Fern a 14 gradini (da `#F9FBF5` a `#0B1100`).
- **Ruoli consigliati:** Sea Fern **testo** o fondo scuro tenue; Chamoisee **superficie/accento caldo** (cuoio, legno); Mauve Mist **superficie chiara o accento delicato**. Fondo consigliato: un bianco caldo o il gradino più chiaro della scala (`#F9FBF5`).
- **Perché funziona:** tre colori desaturati, «da fiori secchi», con la stessa morbidezza: nessuno domina e l'insieme risulta elegante e vintage. Il contrasto fra loro è basso (1,4–2,3:1), quindi non vanno sovrapposti come testo: servono come superfici accostate, con testo scuro neutro o Sea Fern su fondo chiaro.
- **Quando usarla:** brand artigianali, botanici, benessere, editoria, packaging naturale, palette autunnali. **Quando evitarla:** prodotti tech o molto energici; non usare Mauve Mist come testo su Chamoisee o Sea Fern.
- **Come ricrearla:**
```css
:root { --chamoisee:#A0785A; --mauve-mist:#C49BD4; --sea-fern:#656D54; --paper:#F9FBF5; }
.dried-flowers { background: var(--paper); color: var(--sea-fern); }
.dried-flowers .card { background: var(--mauve-mist); color: #2A2A2A; }
.dried-flowers .tag { background: var(--chamoisee); color: var(--paper); }
```
- **Compatibilità:**
  - **Benessere Zen:** **reference interessante**: toni naturali e polverosi vicini all'estetica esoterica/botanica; solo come spunto, la palette approvata resta.
  - **Don't Mind the Gap:** **solo se serve** per copertine.

### Coppia complementare Blaze Orange / Natural Indigo con scala continua (@AlexCristache, citata da @ayaahmed157)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** citazione di @ayaahmed157 (Aya Ahmed), https://x.com/ayaahmed157/status/2135795166275375209, 23/12/2026 ore 18:50 (ora di Roma) («This colour palette is awesome 🔥»); post originale di @AlexCristache https://x.com/alexcristache/status/2135409464731914521, 22/12/2026 ore 17:17 (ora di Roma) (6 immagini verificate).
- **Cosa mostra:** **Blaze Orange `#FE6700`** e **Natural Indigo `#003740`** (verde-blu petrolio scurissimo). Contrasto dichiarato 7,15:1 per l'arancio e 12,95:1 per l'indaco. Still-life coerenti (papaveri arancio su fondo petrolio, vaso e drappo arancio, interno verde petrolio con luce calda) e una scala continua a 17 gradini che va dal quasi bianco caldo (`#FFFAF3`) passando per pesca e arancio fino al rosso scuro e al quasi nero (`#1D0000`).
- **Ruoli consigliati:** Natural Indigo **fondo scuro o testo**; Blaze Orange **accento / CTA / dettagli** su fondo scuro; i gradini chiari della scala come **fondi caldi**.
- **Perché funziona:** arancio vivido e petrolio scuro sono quasi complementari e hanno luminosità molto diverse: l'arancio «si accende» sullo scuro senza bisogno di effetti. La scala continua dà tutte le sfumature intermedie per hover, bordi e sfondi tenui.
- **Quando usarla:** temi scuri con un solo accento caldo, sport, musica, food piccante, call to action evidenti. **Quando evitarla:** se il brand ha già un accento approvato; non usare l'arancio come testo su fondo chiaro.
- **Come ricrearla:**
```css
:root { --blaze:#FE6700; --indigo:#003740; --warm-paper:#FFFAF3; }
.dark-hero { background: var(--indigo); color: var(--warm-paper); }
.dark-hero .cta { background: var(--blaze); color: var(--indigo); }   /* ≈ 4,4:1, testo bold grande */
```
- **Compatibilità:**
  - **Benessere Zen:** **solo come reference** di coppia complementare; l'arancio non fa parte della palette BZ.
  - **Don't Mind the Gap:** **non portare** salvo progetti speciali.

### Coppia rosa sorbetto / verde smeraldo con linea disegnata continua (Sorbet / Emerald, @ercankeskinx)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @ercankeskinx (Ercan), https://x.com/ercankeskinx/status/2135957640039559494, 24/12/2026 ore 04:36 (ora di Roma) («You are what you drink. Sorbet #FFA8CC · Emerald #00573F»; 6 immagini verificate).
- **Cosa mostra:** **Sorbet `#FFA8CC`** (rosa confetto) e **Emerald `#00573F`** (verde smeraldo profondo), contrasto dichiarato 4,82:1 per entrambi. Un'immagine surrealista: un camaleonte rosa con la coda lunghissima che scende in una spirale e attraversa il confine tra la metà rosa in alto e la metà verde in basso, diventando verde nella parte rosa e rosa nella parte verde. Seguono le scale tonali di Sorbet (dal rosa chiarissimo al bordeaux) e di Emerald (da `#F1FBF7` a `#00140C`, 14 gradini).
- **Ruoli consigliati:** Emerald **testo, fondo scuro o sezioni**; Sorbet **fondo chiaro, superficie o accento** su verde; i gradini chiari come fondi tenui.
- **Perché funziona:** rosa e verde sono complementari ma qui uno è chiarissimo e l'altro scurissimo, quindi il contrasto di luminosità (4,8:1) sostiene quello di tinta. La linea continua che attraversa le due metà lega i colori in un'unica composizione e il cambio di colore della linea (rosa su verde, verde su rosa) mostra l'inversione dei ruoli.
- **Quando usarla:** beauty, beverage, gelati, brand giocosi ma raffinati, layout a due metà di colore con un elemento grafico che le attraversa. **Quando evitarla:** brand seri o tecnici; Sorbet non va usato come testo su bianco.
- **Come ricrearla:**
```css
:root { --sorbet:#FFA8CC; --emerald:#00573F; }
.split { display:grid; grid-template-rows:1fr 1fr; }
.split .top { background: var(--sorbet); color: var(--emerald); }
.split .bottom { background: var(--emerald); color: var(--sorbet); }   /* 4,8:1 */
```
- **Compatibilità:**
  - **Benessere Zen:** **solo come reference** di abbinamento complementare chiaro/scuro.
  - **Don't Mind the Gap:** **non portare** salvo illustrazioni.

### Direzione cromatica e materica «arancio caldo»: scala dal pesca al ruggine su carbone (@Pulaxki)
- **Categoria:** 9. Brand identity, logo e sistemi visivi
- **Fonte:** @Pulaxki (Pulaski Wallpaper), https://x.com/pulaxki/status/2135792857604624486, 23/12/2026 ore 18:41 (ora di Roma) («Stunning Orange Aesthetic — 4K in bio»; 7 immagini verificate).
- **Nota:** il post originale è **promozionale/CTA** (account di wallpaper, «4K in bio»); il riferimento visivo è stato tenuto come richiesto da Michael.
- **Cosa mostra:** un moodboard arancio: anteprima a griglia di poster e interni, un leopardo su fondo arancio con «FAITH OVER FEAR», la scritta «AMOR» arancione con grande cerchio su crema, una porta di legno intagliato arancio, un vaso di terracotta su scala, farfalle arancio traslucide, e una scheda con 4 pillole sovrapposte su fondo carbone. HEX campionati dai pixel:
  - fondo carbone `#222421`
  - pesca chiaro `#FDC383` · arancio pieno `#FB841C` · arancio bruciato `#D95D03` · ruggine `#A93C04`
  - crema dei poster `#F8E6D8` · arancio dei fondi fotografici `#FD6A03` / `#FB962A`
- **Ruoli consigliati:** carbone **fondo scuro o testo**; crema **fondo chiaro**; arancio pieno **accento/CTA**; pesca e ruggine **superfici e stati** (hover, bordi).
- **Perché funziona:** tutta la serie resta nella stessa famiglia calda, dal pesca al ruggine, e il carbone neutro fa da contrasto scuro che rende l'arancio luminoso. I materiali (legno, terracotta, pelliccia) danno alla tinta una qualità tattile. Contrasto carbone/pesca 9,9:1, carbone/arancio pieno 6,4:1; crema con testo ruggine scuro è molto leggibile.
- **Quando usarla:** moodboard autunnali, food, artigianato, poster, temi caldi ed energici. **Quando evitarla:** come palette di brand se esiste già una palette approvata; l'arancio bruciato e il ruggine non vanno usati come testo su carbone (4,1:1 e 2,5:1).
- **Come ricrearla:**
```css
:root { --charcoal:#222421; --cream:#F8E6D8; --peach:#FDC383; --orange:#FB841C; --burnt:#D95D03; --rust:#A93C04; }
.warm-dark { background: var(--charcoal); color: var(--peach); }
.warm-dark .cta { background: var(--orange); color: var(--charcoal); }
.warm-light { background: var(--cream); color: var(--rust); }
```
- **Compatibilità:**
  - **Benessere Zen:** **solo come reference** materica (legno, terracotta, calore); l'arancio non entra nella palette approvata.
  - **Don't Mind the Gap:** **non portare**.

### 6 abbinamenti font display + font di testo, ognuno su una coppia di colori (Calla/Outfit, Miel/Cormorant Garamond, Perla/Syne, Persiana/Instrument Serif, Concha/Red Hat Display, Corte/Newsreader, @AmandaSartini)
- **Categoria:** 9. Brand identity, logo e sistemi visivi / 7. Gerarchia e attenzione
- **Fonte:** @AmandaSartini (Ama), https://x.com/amandasartini/status/2135774938196042198, 23/12/2026 ore 17:30 (ora di Roma) («i made 6 fonts. each with its perfect pair… comment "fonts"»; 6 immagini verificate).
- **Nota:** il post originale è **engagement bait** («comment "fonts" and i'll send you the link»); il riferimento visivo è stato tenuto come richiesto da Michael.
- **Cosa mostra:** 6 foto di texture (calle, miele, cioccolato con perle, tessuto blu a pieghe, conchiglia, fichi) con due riquadri sovrapposti: sopra il nome del font display in grande, sotto il font di testo abbinato. Colori campionati dai pixel:
  1. **Calla** (serif display corsivo ad alto contrasto) + **Outfit** (sans geometrica) — riquadro verde bosco `#0C3A2F` con testo crema `#EEF4E6`, riquadro verde lime `#A2C35A` con testo verde scuro (11,3:1 e 6,3:1).
  2. **Miel** (serif bold corsivo) + **Cormorant Garamond** (serif editoriale) — miele/ambra `#F4A91C` con testo marrone `#4A1C04` (7,2:1), riquadro marrone con testo ambra.
  3. **Perla** (serif con texture a puntini) + **Syne** (sans larga) — bordeaux `#650B17` con testo cipria `#EFE0DB` (10,1:1).
  4. **Persiana** (sans larga estesa) + **Instrument Serif** (serif corsivo) — blu cobalto `#0E37AD` con riquadro pesca `#FEC279` (6,1:1).
  5. **Concha** (serif tondo con righe) + **Red Hat Display** (sans) — pesca `#FEB9A9` con riquadro bordeaux `#7D131F` (6,4:1).
  6. **Corte** (serif bold con occhielli grandi) + **Newsreader** (serif corsivo) — prugna `#22132A`, crema `#FEE1D3` (14,2:1), rosso `#CF2B43`.
- **Perché funziona:** ogni coppia mette in contrasto due «voci»: un display con personalità (corsivo, texture, larghezza estesa) per il titolo e un font neutro o editoriale per il testo. Il contrasto di forma (serif decorativo contro sans pulita, o sans larga contro serif corsivo) rende chiara la gerarchia. Ogni coppia è presentata su due colori con ruoli invertiti, così si vede che titolo e testo possono scambiarsi fondo e colore.
- **Quando usarla:** scelta rapida di una coppia titolo/testo per landing, packaging, social; ispirazione per font display con carattere. **Quando evitarla:** font display con texture (Perla, Concha) in piccolo o su testi lunghi; non usare più di due famiglie per progetto.
- **Come ricrearla:**
```html
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Outfit&family=Cormorant+Garamond:ital@1&family=Newsreader:ital@1&family=Red+Hat+Display&family=Syne&display=swap" rel="stylesheet">
```
```css
/* coppia 4: sans larga per il titolo, serif corsivo per il testo */
.pair-persiana h1 { font-family: "Syne", sans-serif; font-stretch: expanded; letter-spacing: .02em; }
.pair-persiana p  { font-family: "Instrument Serif", serif; font-style: italic; }
.pair-persiana { background:#0E37AD; color:#FEC279; }
/* coppia 2: serif corsivo editoriale */
.pair-miel h1 { font-family: "Cormorant Garamond", serif; font-style: italic; font-weight: 700; }
```
  (Calla, Miel, Perla, Persiana, Concha e Corte sono font dell'autrice; qui sono indicati sostituti gratuiti simili per stile.)
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve**: serif corsivi ad alto contrasto (stile Calla/Miel) sono coerenti con il tono esoterico; rispettare i font già approvati del brand.
  - **Don't Mind the Gap:** **non portare** i display decorativi; per i materiali didattici restano i font leggibili approvati.

### Carrellata di hero con tipografia gigante dietro il prodotto e colore di fondo che cambia per gusto (@amananimates)
- **Categoria:** 9. Brand identity, logo e sistemi visivi / 7. Gerarchia e attenzione / 3. Ingressi e sequenza
- **Fonte:** @amananimates (Aman Singh, co-founder scrolltide.co), https://x.com/amananimates/status/2136055432061788337, 24/12/2026 ore 12:04 (ora di Roma) («Your problem isn't a lack of creativity, it's a poverty of references. 5 design sites…»; video 32 s, keyframe estratti e guardati).
- **Nota:** il post originale è **promozionale** (lista di siti che rimanda a scrolltide.co e vendita di prompt); il riferimento visivo è stato tenuto come richiesto da Michael.
- **Cosa mostra:** una sequenza di screenshot di siti food/beverage con scorrimento: hero con una **parola gigante** in sans condensata bold dietro il prodotto (MISTRAL con bicicletta, MATCHA con bicchiere, OROSHI con bici rosa, CABERNET SAUVIGNON con bottiglia, KIROKO, HOJICHA, SESAME, LONG FINISH), spesso con il prodotto che copre parte delle lettere creando profondità. Ogni gusto ha il suo **colore di fondo** (blu elettrico, verde matcha chiaro, rosa, crema, bordeaux scuro). Poi pagine prodotto con lattina al centro e frutti che fluttuano intorno, caroselli «SIX WINDS. PICK ONE.» con card affiancate e una card scura evidenziata, sezioni vino «NINE NIGHTS OF PICKING / THE ALLOCATION LIST» su fondo bordeaux quasi nero, configuratore gelato con pannello «Your fridge» e riepilogo prezzo, chiusura con wordmark «cowlick» rosa su fondo scuro.
- **Perché funziona:** la parola gigante dà identità e scala alla hero senza illustrazioni complesse; il prodotto messo davanti alle lettere crea profondità con un solo livello di sovrapposizione. Cambiare il colore di fondo per ogni gusto trasforma la navigazione tra varianti in un cambio di scena riconoscibile. Le card affiancate con una sola card scura evidenziata guidano la scelta senza frecce invasive.
- **Quando usarla:** hero di prodotto con una parola-chiave forte (nome prodotto, gusto), pagine di varianti/gusti, cataloghi beverage o food. **Quando evitarla:** se la parola gigante riduce la leggibilità del nome o copre il prodotto; prodotti con packaging poco leggibile; niente effetti 3D o particelle pesanti se non servono.
- **Come ricrearla:**
```html
<section class="hero" style="--bg:#2F3BE0; --ink:#B9C3FF">
  <h1 class="giant">MISTRAL</h1>
  <img class="product" src="bici.png" alt="">
</section>
```
```css
.hero { position:relative; background:var(--bg); overflow:hidden; min-height:80vh; display:grid; place-items:center; }
.giant { position:absolute; inset:auto 0 30%; margin:0; text-align:center; font: 900 clamp(96px, 24vw, 360px)/0.85 "Anton", "Arial Narrow", sans-serif; color:var(--ink); letter-spacing:-.02em; z-index:1; }
.product { position:relative; z-index:2; width:min(60vw, 640px); }   /* il prodotto sta davanti alle lettere */
```
- **Compatibilità:**
  - **Benessere Zen:** **solo se serve** per una hero di prodotto con nome grande dietro la foto, con i colori del brand; niente frutti fluttuanti o effetti decorativi.
  - **Don't Mind the Gap:** **non portare** la tipografia gigante decorativa nei materiali didattici.
