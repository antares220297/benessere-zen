Atlante: «Profondità su tre piani tramite sovrapposizione (Design in three planes)» (libreria.md:L1355), «Saltare le misure intermedie (Skip the middle sizes)» (L1392), «Legge di Fitts» (L229)

# Specifica di sistema — Three-Plane Depth Stage, sezione PDP Benessere Zen — v4 (finale, pronta per il build)

Versione v4 del 24 dic 2026, con OK esplicito di Michael (16:33 CET) per applicare tutti e 5 i fix dell'audit di Atlante UI/UX alla v3. Un'unica sezione PDP: palcoscenico superiore in stile AURA + piano crema con i 4 trigger. Niente prezzo e niente CTA dentro la sezione: su mobile resta solo la barra fissa `#bbBottom`.

Tavole v4 (3060×1800, Desktop 1440 + iPhone 14 Pro Max 430), in `../pdp-three-plane-v4-24dic/`:
- `three-plane-v4-ametista.png` — Ametista grezza, sfondo `#3F2542`
- `three-plane-v4-incenso.png` — Incenso Satya Ayurveda 15 g, sfondo `#71371F`
- `three-plane-v4-bracciale.png` — Braccialetto con Quarzo Rosa, sfondo `#4C2A45`

Testi: trigger, racconto e micro-dati alla lettera da `copy-pilota-20-trigger-24dic.md`. Trigger attivo mostrato: `Origine e lavorazione`. Nessuna scrittura su Git o Shopify.

## 1. I tre piani
| Piano | Elemento | Note |
| --- | --- | --- |
| 1 | Blocco superiore colorato della famiglia | Colore pieno, senza gradienti; contiene la top row di micro-metadati |
| 2 | Parola monumentale Baskervville 400, **`rgba(243,236,224,0.25)`** | Dietro al prodotto, traslucida: arretra e lascia emergere il prodotto (fix 1) |
| — | Piano inferiore crema caldo `#ECE4D6` | Barra trigger, racconto, 2 micro-dati. **Nessun titolo H3 ripetuto sotto la tab attiva** (fix 2) |
| 3 | Soggetto fotografico scontornato + ombre sagomate | Davanti alla parola, base oltre la linea di stacco |

## 2. Split
- **Desktop 1440:** sezione alta 860 px, blocco colorato 533 px = **62%**, piano crema 327 px = 38%.
- **Mobile 430:** blocco colorato **452 px su 886 px** di corpo schermo = **51,0%** (fix 4, intervallo 50–52%). Possibile grazie ai ~60 px liberati dai fix 2 e 3.

## 3. Top row di micro-metadati
Dentro il blocco colorato, margini 72 px desktop / 22 px mobile, Figtree 16 px desktop / 14 px mobile, peso 500, crema `#F3ECE0`.

| Prodotto | Sinistra | Destra (top row) | Micro-dati in basso | Fonte del dato in alto |
| --- | --- | --- | --- | --- |
| Ametista grezza | Pietre grezze | **Dal lilla al viola** | Pietra dura / Ametista naturale; Lavorazione / Grezza non levigata | micro-badge «Colore → Dal lilla al viola» |
| Incenso Satya Ayurveda 15 g | Incensi e rituali | **15 g** | Origine / Arrotolato a mano in India; Confezione / Astuccio riciclabile | nome prodotto e titolo verificato |
| Braccialetto con Quarzo Rosa | Gioielli e bracciali | **Senza chiusura** | Pietra / Quarzo Rosa naturale; Montatura / Filo elastico resistente | racconto: «nessuna chiusura scomoda» |

Nessun dato ripetuto tra top row e micro-dati in basso (fix 5, REGOLE-ATLANTE L36).

## 4. Parola monumentale e sovrapposizione
Colore `rgba(243,236,224,0.25)` su tutte le tavole (calcolato dal browser). Il bordo superiore del prodotto copre il 15–25% dell'altezza dell'inchiostro della parola (canvas `actualBoundingBox`).

| Prodotto | Parole | Desktop | Mobile |
| --- | --- | --- | --- |
| Ametista grezza | `Ametista` centrata, 230 / 104 px | 20,0% | 16,3% |
| Incenso Satya Ayurveda | `Masala` alto a sinistra, `India` corsivo in basso a destra, 210 / 96 px | 19,5% su `India` | 19,4% su `India` |
| Braccialetto con Quarzo Rosa | `Quarzo` alto a sinistra, `Rosa` corsivo in basso a destra, 210 / 100 px | 19,9% su `Quarzo`, 35,2% sulle sfere di `Rosa` | 19,9% su `Rosa` |

Bracciale desktop (fix 1): `Quarzo` spostato da 110 a **150 px** dal bordo sinistro e `Rosa` da 110 a **150 px** dal bordo destro. Distanza orizzontale tra la fine di `Quarzo` e l'inizio di `Rosa`: **48 px**, senza sovrapporre le lettere.

Mobile: con lo split più alto il prodotto scende; le parole mobile sono state abbassate di 52 px per mantenere la sovrapposizione nel 15–25%.

## 5. Soggetto e ombre sagomate
- Incenso e bracciale: scatti dinamici v2. Ametista: foto reale scontornata, senza aloni.
- Base del prodotto **20 px** sotto la linea di stacco (intervallo 18–22 px), desktop e mobile.
- Doppia ombra sul crema: contact shadow corta e densa (ellisse alta 14 px, rgba(24,14,10,.46)) + ambient shadow ampia e morbida (ellisse alta 40 px, rgba(24,14,10,.22)).
- **Ametista (fix 5):** ellissi centrate sulla base della roccia; contact larga 178 px desktop / 148 px mobile, ambient ×1,3. Ombra visibile misurata ~85–100% della larghezza della base.
- **Incenso (fix 5):** seconda ellisse leggera e inclinata (−8°) sotto le punte dei bastoncini a destra, centrata al 90% della larghezza del prodotto, larga il 26%, rgba(24,14,10,.34 → 0).

## 6. Piano inferiore: sezione a 4 trigger
**Desktop:** barra orizzontale sotto ombra e base del prodotto. Voci alte 60 px, Figtree 17 px peso 500, `#5A514A`; attiva `#1F1B18` con sottolineatura 3 px nel colore famiglia, nessun cambio di peso. Filetto 1 px sotto la barra. Sotto, **due colonne** (fix 2): racconto a sinistra, **64%**, Figtree **18 px**, interlinea 1,62; due micro-dati a destra, **30%**, allineati a destra; spazio tra le colonne 6%.

**Mobile 430 (fix 3):** griglia 2×2 di **tab leggere trasparenti**, stesso linguaggio del desktop: nessun fondo, nessun raggio, Figtree peso 500; attiva `#1F1B18` con **sottolineatura 2 px nel colore famiglia**, nessun cambio di peso. Celle alte **48 px** (≥ 44–48 px), filetto 1 px `rgba(31,27,24,.14)` sotto la griglia. Contenuto a **40 px** dalla linea di stacco: base del prodotto a +20 px, quindi **20 px d'aria** tra la base e la prima riga delle tab. Racconto 15 px; due micro-dati su una riga con filetto sopra. Spazio tra blocchi 11 px.

Etichette trigger (dal Copywriter):
- Ametista: `Origine e lavorazione`, `Come riconoscerla`, `Uso e cura pratica`, `Il consiglio di Simona`
- Incenso: `Origine e lavorazione`, `Cosa c'è dentro`, `Uso e cura pratica`, `Il consiglio di Simona`
- Bracciale: `Origine e lavorazione`, `Come riconoscerlo`, `Uso e cura pratica`, `Il consiglio di Simona`

## 7. Clearance mobile
Distanza tra il fondo dei micro-dati e il bordo alto di `#bbBottom`: **33,5 px** su tutte e tre le tavole (≥ 32 px). Tutto il contenuto è visibile a 430×932 senza scorrere.

## 8. Check REGOLE-ATLANTE e anti-slop (v4)
Zero eyebrow, zero tutto maiuscolo, zero `01`/`02`, zero `·`/`|`, zero bordi annidati, zero badge di stato normale, zero glow/gradienti/tilt, zero cambio di peso sullo stato attivo, zero «Cento», zero «ogni pezzo è diverso», zero `Bengaluru`, zero prezzo e zero CTA dentro la sezione. Titolo del trigger ripetuto: 0 occorrenze nel DOM. Intestazione con 3 schede Atlante.
