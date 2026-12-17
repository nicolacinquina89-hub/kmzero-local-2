# Analisi CRO — Percorso di acquisto KM Zero

> Analisi di conversione dell'intero funnel: **Home → /cassette → /cassette/$slug → /carrello → /checkout**, più header/menu, footer e area personale.
> Obiettivo di business: far crescere gli **abbonamenti ricorrenti** alle cassette, con un pubblico **30–65 anni, poco tech**, a Vasto e San Salvo.
> Metodo: lettura del codice di tutte le pagine + percorso reale nel browser (desktop 1280px e mobile 375px).
> **Nota:** questo è un documento di proposte. Nessuna modifica è stata applicata. Le voci di copy vanno approvate prima di essere scritte.

---

## 0. Sintesi: le 10 leve con più impatto

Ordinate per rapporto impatto/sforzo. Dettaglio e motivazione più sotto, pagina per pagina.

| # | Leva | Dove | Priorità | Sforzo | Impatto atteso |
|---|------|------|----------|--------|----------------|
| 1 | **Prova sociale reale** (recensioni + numeri verificati) vicino alle CTA e nel checkout | Tutto il funnel | 🔴 Alta | Medio* | Alto |
| 2 | **Garanzia esplicita** su freschezza/qualità ("non ti piace? lo sostituiamo") vicino alle CTA | Dettaglio, carrello, checkout | 🔴 Alta | Basso | Alto |
| 3 | **Rassicurazione + contatto umano (WhatsApp)** nel checkout, accanto al pulsante | Checkout | 🔴 Alta | Basso | Alto |
| 4 | **Economia della soglia di spedizione gratuita** (30 € vs cassette 9,99–18,99 €): rivedere soglia o spingere 2ª cassetta/extra | Dettaglio, carrello | 🔴 Alta | Basso | Alto |
| 5 | **Riattivare gli extra** (olio, miele, uova…) come upsell per alzare lo scontrino e raggiungere la soglia | Dettaglio, carrello | 🟠 Media | Medio | Alto |
| 6 | **Segnale di prezzo "da 9,99 €/sett."** vicino alla CTA in home (per il 30–65 che vuole sapere subito quanto costa) | Home | 🟠 Media | Basso | Medio |
| 7 | **Toast "aggiunto" con azione "Vai al carrello"** dopo l'add | Dettaglio, home, listing | 🟠 Media | Basso | Medio |
| 8 | **Promo collassata** dietro "Hai un codice?" (ridurre fuga verso Google) | Carrello | 🟠 Media | Basso | Medio |
| 9 | **Countdown/urgenza legittima** sul cutoff "domenica 18:00" | Home, dettaglio, carrello | 🟢 Bassa | Basso | Medio |
| 10 | **Aiuto alla scelta** del formato (micro-quiz "in quanti siete?") | Listing | 🟢 Bassa | Medio | Medio |

\* Sforzo "medio" perché richiede di **raccogliere contenuti reali** (recensioni, numeri): tecnicamente è banale, ma i dati non vanno inventati.

**Il freno numero uno** per questo target è la **fiducia in un servizio nuovo**: oggi il sito è trasparente e ben fatto, ma manca quasi del tutto la prova che "altri come me l'hanno già fatto e si sono trovati bene". È lì che si gioca la quota maggiore di conversioni perse.

---

## 1. Elementi trasversali (valgono su tutto il funnel)

### Cosa funziona già (da non toccare)
- Trasparenza su produttori, comune e **distanza in km**: è un asset di fiducia forte e coerente col posizionamento "KM Zero".
- Promessa di flessibilità ripetuta ("salti o disdici quando vuoi"): abbatte l'ansia da abbonamento.
- Prezzo onesto e leggibile: "prima consegna a prezzo pieno, poi…". Nessun dark pattern.
- CTA primaria coerente e riconoscibile (giallo sole = azione), header con "Ordina ora" sempre presente.

### Problemi e modifiche

**1.1 — Prova sociale assente (🔴 Alta).**
Le recensioni sono un array vuoto, quindi il blocco "Cosa dicono i clienti" **non compare**; non ci sono numeri ("X famiglie servite", "X cassette consegnate"), né foto di clienti, né loghi/menzioni locali.
→ **Azione:** raccogliere 4–6 recensioni reali (nome, comune, 1 frase) e 1–2 numeri verificati, poi mostrarli: in home (sotto l'hero e prima della CTA finale), sul dettaglio (vicino alla CTA) e nel checkout (nel riepilogo). **Mai inventare**: finché non ci sono dati reali, meglio un singolo elemento vero (es. "servizio attivo dal mese X") che testimonianze finte.

**1.2 — Nessuna garanzia esplicita (🔴 Alta).**
C'è la flessibilità, ma non una garanzia sulla qualità del fresco, che è l'obiezione tipica dell'acquisto di frutta/verdura online ("e se arriva roba mezza andata?").
→ **Azione:** aggiungere una micro-garanzia vicino alle CTA di dettaglio/carrello/checkout, del tipo *"Se qualcosa non ti convince, lo sostituiamo o lo rimborsiamo."* (solo se sostenibile operativamente). Alto effetto sul rischio percepito.

**1.3 — Contatto umano poco visibile (🔴 Alta per questo target).**
Il WhatsApp è citato (avviso orario consegna) ma non è mai un canale di assistenza visibile. Il pubblico 30–65 compra se "c'è qualcuno a cui scrivere".
→ **Azione:** rendere visibile un contatto (WhatsApp/telefono) nell'header e soprattutto nel checkout ("Domande? Scrivici su WhatsApp").

**1.4 — Urgenza legittima sotto-sfruttata (🟢 Bassa).**
Il cutoff "domenica alle 18:00" è reale e ripetuto come testo statico.
→ **Azione:** trasformarlo in un segnale dinamico ("Mancano 2 giorni e 4 ore per ricevere lunedì 14") in home/dettaglio/carrello. Urgenza vera, non finta.

---

## 2. Home (`/`)

Pagina lunga e curata, pensata per il cold traffic. L'above-the-fold desktop è ottimo (hero a due colonne, foto della cassetta reale, tag con distanza, value prop, due CTA).

### Cosa funziona
- Headline chiara e identitaria; sotto-testo con il "cosa" e il "dove".
- Doppia CTA (primaria "Scegli la tua cassetta", secondaria "La raccolta di questa settimana") ben gerarchizzata.
- Striscia prove + "Come funziona" in 4 step + sezione produttore + "dal campo a casa": ottimo storytelling di fiducia.

### Problemi e modifiche
| Modifica | Priorità | Sforzo | Motivazione CRO |
|----------|----------|--------|------------------|
| **Segnale di prezzo vicino alla CTA hero** ("da 9,99 € a settimana") | 🟠 Media | Basso | Il target vuole sapere subito "quanto costa"; l'assenza di prezzo above-the-fold può far rimbalzare. Non è "parlare di sconti": è dare un ordine di grandezza. |
| **Prova sociale above-the-fold** (una riga: "Già scelto da famiglie di Vasto e San Salvo" + mini-rating, quando reale) | 🔴 Alta | Medio* | Riduce il rischio percepito nei primi 5 secondi. |
| **Reframe della frase box-selector** "Prima consegna a prezzo pieno, poi risparmi il 10%." | 🟠 Media | Basso | Coerente con la tua preferenza (niente sconti/prezzi): spostare su valore/reason-why. Vedi §8 Copy. |
| **Recensioni popolate** (oggi il blocco sparisce se vuoto) | 🔴 Alta | Medio* | Senza, la home perde del tutto il momento di prova sociale. |
| **Ripetere la micro-garanzia** nella CTA finale "Porta il mercato a tavola" | 🟠 Media | Basso | Ultimo spintone prima di uscire dalla home. |
| Countdown cutoff nella CTA finale | 🟢 Bassa | Basso | Urgenza reale. |

La lunghezza della home va bene per SEO e per il "ancora in ricerca"; la CTA di conversione si ripete correttamente lungo la pagina. Non la accorcerei.

---

## 3. Listing cassette (`/cassette`)

### Cosa funziona
- Tre formati affiancati, badge **"La più scelta"** sulla Classica: ottimo *price anchoring* verso l'opzione centrale.
- Tabella di **confronto** + FAQ specifiche: gestisce bene l'obiezione "quale scelgo?".
- Box OMS (grammi al giorno per persona): aiuto alla scelta intelligente e originale.
- Data prossima consegna in chiaro.

### Problemi e modifiche
| Modifica | Priorità | Sforzo | Motivazione CRO |
|----------|----------|--------|------------------|
| **"Aggiungi rapido"** opzionale sulle card (default: settimanale), oltre al "Scegli la …" che porta al dettaglio | 🟠 Media | Medio | Oggi ogni card impone un passaggio in più (vai al dettaglio). Per chi ha già deciso, un add diretto accorcia il funnel. Da A/B testare (vedi §7). |
| **Prezzo ricorrente visibile anche nel confronto** ("da 8,99 € dalla 2ª") in modo coerente col resto | 🟢 Bassa | Basso | Chiarezza sul costo reale dell'abbonamento. |
| **Micro-aiuto alla scelta** ("In quanti siete? 1–2 → Piccola…") come scorciatoia interattiva | 🟢 Bassa | Medio | Riduce la paralisi da scelta per il target non esperto. |
| **Prova sociale sulla pagina di scelta** (1 recensione o "la più scelta da X famiglie") | 🟠 Media | Medio* | È il momento decisionale: la prova sociale pesa molto qui. |
| Prezzo in tabella in verde → riportarlo al colore "prezzo" (giallo/ink) | 🟢 Bassa | Basso | Coerenza del sistema colore (il verde è "ruolo/fiducia", non prezzo). |

---

## 4. Dettaglio cassetta (`/cassette/$slug`)

La pagina più ricca e, dal punto di vista CRO, la più solida: prezzo trasparente con `PrezzoRicorrente`, selettore frequenza con sconto, data prima consegna, esclusioni (max 2) con ripristino, blocco freschezza/logistica, provenienza prodotti, correlate, **CTA sticky mobile** con prezzo.

### Cosa funziona
- Selettore frequenza chiarissimo (settimanale/ogni 2 settimane/una volta) con lo sconto spiegato "dalla seconda".
- CTA che cambia testo in base alla scelta ("Attiva consegna settimanale" vs "Aggiungi al carrello").
- Esclusioni = personalizzazione percepita senza complessità.
- Sticky CTA mobile con prezzo "oggi / poi a consegna": eccellente.

### Problemi e modifiche
| Modifica | Priorità | Sforzo | Motivazione CRO |
|----------|----------|--------|------------------|
| **Toast "aggiunto" con azione "Vai al carrello"** | 🟠 Media | Basso | Oggi dopo l'add compare solo una conferma: manca il ponte verso il passo successivo. Un'azione nel toast guida al carrello. |
| **Riattivare gli extra** (`EXTRA_DISPONIBILI`) come upsell contestuale | 🟠 Media | Medio | Olio, miele, uova, pane: alzano lo scontrino medio e aiutano a **superare la soglia di 30 €** per la spedizione gratis. Leva AOV importante. |
| **Micro-garanzia qualità** sotto la CTA (accanto a "salti quando vuoi") | 🔴 Alta | Basso | Abbatte l'obiezione sul fresco proprio nel punto di decisione. |
| **Foto reali del contenuto** della settimana (non solo la "targhetta") | 🟠 Media | Medio | La desiderabilità del fresco passa dall'immagine; oggi il contenuto è testuale. |
| **Riepilogo soglia spedizione** già sul dettaglio ("ti bastano 2 cassette / aggiungi X per la consegna gratis") | 🟠 Media | Basso | Anticipa la logica del carrello e incentiva l'upsell. |
| Prova sociale breve (1 recensione) vicino alla CTA | 🟠 Media | Medio* | Conferma al momento giusto. |

### Nota economica importante (🔴 Alta)
La **soglia di spedizione gratuita è 30 €**, ma una singola cassetta costa 9,99–18,99 € e gli **extra sono disattivati**. Risultato: con un solo ordine è quasi impossibile raggiungere i 30 €, quindi quasi tutti pagano 1,99 € e la soglia non funziona come incentivo.
→ **Scegliere una direzione:** (a) abbassare la soglia a un valore raggiungibile con 1 cassetta grande + 1 extra; **oppure** (b) riattivare gli extra e comunicare chiaramente "aggiungi X € per la consegna gratis"; **oppure** (c) spingere esplicitamente la seconda cassetta/regalo. Così com'è, la barra di avanzamento rischia di comunicare solo "ti manca tanto".

---

## 5. Carrello (`/carrello`)

### Cosa funziona
- **Barra di avanzamento** verso la spedizione gratuita.
- Esclusioni modificabili dal carrello + **undo** sulla rimozione (ottimo per fiducia).
- Frequenza modificabile per riga; riepilogo con "paghi oggi" in giallo e "dalla seconda consegna …".
- Nota "il carrello resta salvato sul tuo dispositivo": rassicura sul ritorno.

### Problemi e modifiche
| Modifica | Priorità | Sforzo | Motivazione CRO |
|----------|----------|--------|------------------|
| **Collassare il campo promo** dietro un link "Hai un codice?" | 🟠 Media | Basso | Il campo aperto invita a cercare un codice su Google → abbandono. Mostrarlo solo su richiesta. |
| **Cross-sell/extra** nel carrello ("Completa la cassetta": 2–3 extra consigliati) | 🟠 Media | Medio | Alza lo scontrino e aiuta la soglia (quando gli extra sono attivi). |
| **Rassicurazione/trust** nel riepilogo (pagamento sicuro, garanzia, assistenza WhatsApp) | 🔴 Alta | Basso | Il carrello è dove nasce il dubbio finale: 2–3 micro-segnali di fiducia aiutano a procedere. |
| **Foto prodotto reale** al posto dell'icona generica della miniatura | 🟠 Media | Medio | L'icona marrone generica abbassa la desiderabilità; una foto vera dà concretezza. |
| **Stato vuoto robusto** (evitare il flash "0,00 €" con pulsante attivo durante l'idratazione) | 🟠 Media | Basso | Per un attimo il carrello vuoto mostra "Paghi oggi 0,00 €" e il pulsante checkout attivo: dà un'impressione di bug. Gestire meglio lo stato `ready`. |

---

## 6. Checkout (`/checkout`)

Molto buono e già allineato alle best practice: **layout senza distrazioni** (niente nav/footer), 4 step con indicatore, **checkout come ospite** (nessun account obbligatorio), validazione **inline + riepilogo errori** con focus, helper sotto email/telefono, riepilogo persistente a destra, totale giallo, stato di caricamento sul "Conferma".

### Cosa funziona (da non toccare)
- Guest checkout: giusto, niente registrazione forzata.
- Validazione che si azzera mentre correggi + riepilogo errori cliccabili.
- `autoComplete` corretto sui campi (autofill del browser).
- Telefono obbligatorio **ma** con motivazione ("solo per avvisarti sulla consegna"): giustificato.
- Riepilogo con contenuto della settimana e "dalla seconda consegna".

### Problemi e modifiche
| Modifica | Priorità | Sforzo | Motivazione CRO |
|----------|----------|--------|------------------|
| **Rassicurazione vicino al pulsante** ("Nessun addebito ora · pagamento sicuro · dati mai condivisi") + link WhatsApp | 🔴 Alta | Basso | È il punto di massima ansia: micro-trust proprio accanto all'azione. |
| **Comprimere l'intestazione** ("Completa il tuo ordine" + sottotitolo) per portare il form più in alto | 🟠 Media | Basso | Su laptop il primo campo parte molto in basso; meno spazio speso in testata = form prima. |
| **Riepilogo/totale visibile su mobile durante gli step** (sticky "Paghi oggi") | 🟠 Media | Medio | Su mobile il riepilogo è in fondo: ricordare il totale mentre si compila rassicura. |
| **Typo-detection email** ("intendevi @gmail.com?") | 🟢 Bassa | Basso | Riduce errori di consegna e conferme non ricevute. |
| **Testo del pulsante finale** più orientato all'esito ("Conferma e attiva la consegna") invece di "Conferma ordine" | 🟢 Bassa | Basso | La CTA comunica cosa ottieni. |
| **Test 3 step vs 4** (unire Pagamento nel Riepilogo) | 🟢 Bassa | Medio | Meno step percepiti = meno abbandono; da validare con A/B. |
| Step "Consegna": il giorno è **fisso (lunedì)**. Oggi è comunicato bene come certezza, ma lo step si chiama "Consegna" pur non offrendo scelte di giorno | 🟢 Bassa | Basso | Chiarire che è informativo ("La tua consegna"): evita l'attesa di una scelta che non c'è. |

---

## 7. Header, menu e footer

- **Header:** "Ordina ora" sempre visibile (desktop) e conteggio carrello: bene. Su mobile ora ci sono CTA sticky e "Area personale" nel menu (già implementati).
- **Aggiunta utile:** contatto WhatsApp/telefono nell'header (fiducia per il target).
- **Footer:** completo e ordinato. La riga "Il mercato digitale dei produttori locali…" è ok; valutare un wording più caldo/meno "tech" per il target (vedi §8).

---

## 8. Alternative di copy (da approvare, non ancora scritte)

> Nota: so che preferisci **non parlare di sconti/prezzi** nei messaggi "alti". Per questo propongo versioni orientate al valore. Dove invece la chiarezza di prezzo aiuta la conversione (es. segnale "da 9,99 €" in home), lo segnalo come **tua decisione**, non come obbligo.

**Frase box-selector in home** (oggi: *"Prima consegna a prezzo pieno, poi risparmi il 10%."*)
1. *"Il giusto nutrimento secondo la stagione, ogni settimana."* — coerente con il tono già scelto.
2. *"Una cassetta che cambia con il raccolto, non con un catalogo."* — differenziante.
3. *"Scegli la misura giusta per la tua tavola. Al resto pensiamo noi."* — orientata all'azione.

**Pulsante finale checkout** (oggi: *"Conferma ordine"*)
1. *"Conferma e attiva la consegna"*
2. *"Conferma il mio ordine"*

**Riga trust vicino alle CTA** (nuova)
1. *"Se qualcosa non ti convince, lo sostituiamo o lo rimborsiamo."*
2. *"Niente vincoli: salti o disdici quando vuoi."* (già usata — tenerla vicino alla garanzia qualità)

**Footer, riga identità** (oggi: *"Il mercato digitale dei produttori locali di Vasto e San Salvo."*)
1. *"Il mercato dei produttori di Vasto e San Salvo, a casa tua."*
2. *"La spesa di stagione dai campi di qui, consegnata a casa."*

---

## 9. Idee di A/B test (quando ci sarà traffico)

1. **Segnale di prezzo in home** (con "da 9,99 €/sett." vicino alla CTA vs senza) → impatto sul click sulla CTA hero.
2. **Add rapido sulle card listing** vs flusso attuale (card → dettaglio) → impatto su add-to-cart.
3. **Promo collassata** vs campo aperto nel carrello → impatto su completamento checkout.
4. **3 step vs 4 step** nel checkout → impatto su completamento.
5. **Prova sociale nel checkout** (riepilogo con 1 recensione vs senza) → impatto su conferma.
6. **Soglia spedizione** (valore attuale vs soglia più bassa) → impatto su AOV e conversione.

Per il disegno e la misurazione dei test, vedi la skill **ab-testing**.

---

## 10. Cosa misurare (prima di ottimizzare alla cieca)

- **Tasso per step del funnel:** home→listing, listing→dettaglio, dettaglio→add, add→carrello, carrello→checkout, checkout→conferma.
- **Drop-off per campo** nel checkout (quale campo perde più persone) e **tasso errore** per campo (email, CAP, città fuori zona).
- **Mobile vs desktop** su ogni step (il target è phone-first).
- **% di ordini ricorrenti vs singoli** (è l'obiettivo di business).
- **AOV** e **% ordini sopra soglia** di spedizione gratuita.
- **% di carrelli con città fuori Vasto/San Salvo** (domanda non servita = opportunità di espansione).

---

## 11. Bug di coerenza visti durante l'analisi (non CRO puro, ma intaccano la fiducia)

- **Area personale** → tab Abbonamento: *"Prossima consegna: mercoledì, 9:00 – 13:00"*, in contrasto con il resto del sito (consegna il **lunedì dalle 17:00**). Da allineare.
- Flash **"0,00 €"** nel carrello vuoto durante l'idratazione (vedi §5).
- Prezzi in **verde** in alcuni punti (tabella listing) vs sistema colore "prezzo" altrove.

---

### Riepilogo operativo
Il funnel è **ben costruito, trasparente e tecnicamente curato**: il grosso del potenziale di conversione non è in correzioni di UX (poche e minori), ma nel **costruire fiducia** (prova sociale reale, garanzia, contatto umano) e nel **far funzionare le leve economiche** (soglia spedizione + extra per lo scontrino). Sono queste, per un servizio nuovo rivolto a un pubblico 30–65, le modifiche che sposteranno davvero gli abbonamenti.
