# KM Zero — Riprogettazione UX/UI e percorso d'acquisto

Intervento sul progetto esistente: restano rotte, carrello, checkout, area personale e struttura dati. Cambiano presentazione, gerarchia dei contenuti, logica prezzi e percorso di acquisto.

## 1. Configurazione centrale (fonte unica)

In `src/data/km-zero.ts`:
- Nuovo blocco `CONFIG_CONSEGNA`: comuni serviti, giorni, fasce, scadenza ordine ("Ordina entro [giorno] alle [ora]"), calcolo della prossima data di consegna.
- Nuovo modello prezzi: `prezzoPrimaConsegna` (pieno) + `prezzoRicorrente` (−10% settimanale, −5% ogni 2 settimane, 0% singolo), esposto da un helper unico `calcolaPrezzi(cassetta, frequenza)` usato da card, pagina prodotto, carrello e checkout.
- Rimozione da tutte le stringhe pubbliche di "dimostrativo", "nome dimostrativo", "contenuto dimostrativo", "facilmente modificabile" (le note restano solo come commenti di codice).
- `extras` mantenuti nei dati ma con flag `disponibile: false` e nascosti ovunque nel percorso pubblico.
- Struttura dati pronta (vuota) per recensioni/testimonianze e metriche reali: la sezione prova sociale si renderizza solo se l'array non è vuoto.
- Sostituzione delle emoji prodotto con miniature fotografiche/illustrazioni coerenti.

## 2. Immagini

Genero nuove fotografie distinte e ottimizzate: hero (cassetta reale/raccolta), tre cassette diverse tra loro, raccolta della settimana (cassetta aperta), sezione CTA finale. Le foto già caricate dall'utente (campo, Orto del Trigno) restano. Tutte con `loading="lazy"` (tranne hero), dimensioni esplicite e alt descrittivi.

## 3. Header

- Sticky, compatto allo scroll.
- Barra informativa sopra il menu con comuni serviti e scadenza ordine, alimentata dalla configurazione centrale.
- Icone account e carrello con label testuale su desktop.

## 4. Homepage (più corta del ~25–30%, sezioni visivamente diverse)

Ordine: Hero fotografica a due colonne → barra prove (4 elementi) → selettore cassetta ("In quanti siete?") → raccolta della settimana (composizione editoriale, 5–7 prodotti) → storia produttore → come funziona (3 passi) → "Ogni settimana, solo quando vuoi" (Ricevi / Salta / Modifica) → "Più locale, meno passaggi" → prova sociale (solo se dati reali) → CTA finale fotografica → newsletter ("Ogni lunedì, scopri cosa raccogliamo").

Copy esattamente come indicato. Rimosse: sezione extra "Prossimamente", ripetizioni su 24h/flessibilità/nessun vincolo.

Alternanza visiva: sfondi crema/verde scuro/foto full-bleed, testi sovrapposti alle immagini, riduzione forte delle card bianche arrotondate. Arancione solo per stagionalità, urgenza e badge; verde per CTA e fiducia. Microanimazioni leggere su hover.

## 5. Card cassetta (nuovo componente semplificato)

Solo: foto distinta, nome (contrasto garantito), persone, peso, prezzo trasparente ("16 € la prima · 14,40 € dalla seconda"), badge "La più scelta" sulla Classica, una sola CTA "Scegli la Piccola/Classica/Famiglia". Niente elenco prodotti, produttori, selettore frequenza, disclaimer.

## 6. Pagina catalogo `/cassette`

Titolo + intro breve, tre cassette, confronto compatto, spiegazione sintetica delle frequenze, CTA. Rimossi filtri per persone, tabella duplicata, doppio blocco singolo/ricorrente, FAQ già presenti altrove.

## 7. Pagina prodotto (priorità conversione)

Nuovo ordine: foto → nome + beneficio → persone/peso/provenienza → contenuto della settimana → esclusioni (max 2) → frequenza → quantità → CTA acquisto → produttori → conservazione → cassette correlate.

- CTA dinamica: "Aggiungi — 24,00 €" / "Ricevila ogni settimana — 24,00 € oggi, poi 21,60 €".
- Esclusioni: testo "Puoi escludere fino a 2 prodotti", contatore "0 di 2 esclusioni utilizzate", opzioni disabilitate con spiegazione al raggiungimento del limite.
- Rimosso il catalogo extra dalla pagina.
- CTA sticky su mobile con frequenza, prezzo e pulsante.

## 8. Carrello e checkout

- Carrello: frequenza leggibile, "paghi oggi" vs "dalla seconda consegna", data prima consegna, prossima ricorrenza, costo e soglia consegna gratuita, possibilità di modificare/interrompere. Rimosso il richiamo agli extra.
- Checkout: layout dedicato senza navigazione principale e senza footer esteso (logo, ritorno al carrello, assistenza), riepilogo sempre visibile e consultabile da mobile, verifica comune prima dei dati completi, metodi di pagamento e rassicurazioni vicino alla CTA finale. Step esistenti mantenuti.

## 9. Produttori e Chi siamo

- Scheda produttore più umana: foto, volto/azienda, comune, distanza, cosa coltiva, storia breve, prodotti nella cassetta attuale, link alle cassette.
- Chi siamo riscritto in narrazione concreta: problema, soluzione, territorio di partenza, visione.

## 10. Pulizia e qualità

- Footer: icone social nascoste finché non esistono link reali.
- Badge "Edit with Lovable" nascosto in pubblicazione.
- Verifica finale su tutte le pagine (home, catalogo, tre cassette, produttori, dettaglio, come funziona, chi siamo, carrello, checkout, area personale): overflow orizzontale, contrasto, focus visibile, tap target ≥44 px, gerarchia H1/H2/H3, alt text, nessun layout shift all'idratazione, nessun importo a zero durante il caricamento del carrello.

## Note tecniche

Nuovi componenti riutilizzabili: `TopBar`, `CassettaCardCompact`, `PrezzoRicorrente`, `FrequenzaSelector`, `SectionFoto`, `StickyBuyBar`, `RaccoltaSettimana`. Nessun testo, prezzo, giorno o soglia duplicato nei componenti: tutto letto dalla configurazione. Nessun dato, recensione o certificazione inventata. Cart context e persistenza localStorage invariati nella firma pubblica, estesi solo per il prezzo prima/successive consegne.
