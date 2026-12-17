/**
 * DATI DIMOSTRATIVI — KM Zero
 * -----------------------------------------------------------------------------
 * Tutti i contenuti di questo file sono facilmente modificabili.
 * I nomi delle aziende, i produttori, i prezzi e le distanze sono ESEMPI e
 * devono essere sostituiti con informazioni reali e verificate prima del lancio.
 * Non sono indicate certificazioni: vanno aggiunte solo se effettivamente
 * verificate presso il produttore.
 */

import cassettaPiccola from "@/assets/cassetta-piccola.png";
import cassettaClassica from "@/assets/cassetta-classica.png";
import cassettaFamiglia from "@/assets/cassetta-famiglia.webp";
import heroCassetta from "@/assets/hero-cassetta.jpg";
import heroRaccolta from "@/assets/hero-raccolta.jpg";
import raccoltaSettimanaAsset from "@/assets/raccolta-settimana.png.asset.json";
import tavolaTerritorio from "@/assets/tavola-territorio.jpg";

const raccoltaSettimana = raccoltaSettimanaAsset.url;
import ortoDelTrigno from "@/assets/orto-del-trigno.png";
import fruttetoMarina from "@/assets/frutteto-marina.png";
import cynara from "@/assets/cynara.png";
import produttore3 from "@/assets/produttore-3.jpg";
import campiAsset from "@/assets/consegna-km-zero.png.asset.json";

export const images = {
  heroCassetta,
  heroRaccolta,
  raccoltaSettimana,
  tavolaTerritorio,
  campi: campiAsset.url,
  cassettaPiccola,
  cassettaClassica,
  cassettaFamiglia,
  produttore1: ortoDelTrigno,
  produttore2: fruttetoMarina,
  produttore3,
};

/* ---------------------------------------------------------------- consegna */

/** Soglia per la consegna gratuita. */
export const FREE_SHIPPING_THRESHOLD = 30;
/** Costo di consegna standard. */
export const DELIVERY_FEE = 1.99;

/** Comuni attualmente serviti. Il CAP non basta: 66050 è condiviso da più comuni dell'alto vastese. */
export const COMUNI_SERVITI: string[] = ["Vasto", "San Salvo"];

/** Verifica se un comune è servito (confronto case-insensitive). */
export const comuneServito = (comune: string) =>
  COMUNI_SERVITI.some((c) => c.toLowerCase() === comune.trim().toLowerCase());

/** @deprecated Usare COMUNI_SERVITI/comuneServito: il CAP 66050 è condiviso. */
export const CAP_SERVITI: { cap: string; comune: string }[] = [
  { cap: "66054", comune: "Vasto" },
  { cap: "66050", comune: "San Salvo" },
];

export const GIORNI_CONSEGNA = [{ id: "lun", label: "Lunedì" }];

export const FASCE_ORARIE = [{ id: "sera", label: "dalle 17:00" }];

/** Codici promozionali. */
export const PROMO_CODES: Record<string, { sconto: number; label: string }> = {
  BENVENUTO10: { sconto: 0.1, label: "10% di sconto" },
  VASTO5: { sconto: 0.05, label: "5% di sconto" },
};

/* ------------------------------------------------- consegna ricorrente */

export type FrequenzaId = "settimanale" | "quindicinale" | "singolo";

/** Sconti applicati dalla seconda consegna ricorrente. */
export const SCONTO_SETTIMANALE = 0.1;
export const SCONTO_QUINDICINALE = 0.05;
/** Sconto massimo (consegna settimanale), usato nei messaggi promozionali. */
export const SCONTO_ABBONAMENTO = SCONTO_SETTIMANALE;

export const FREQUENZE: {
  id: FrequenzaId;
  label: string;
  breve: string;
  descrizione: string;
  sconto: number;
}[] = [
  {
    id: "settimanale",
    label: "Ogni settimana",
    breve: "settimanale",
    descrizione: "Verdura appena raccolta a casa tua ogni settimana, sempre nello stesso giorno.",
    sconto: SCONTO_SETTIMANALE,
  },
  {
    id: "quindicinale",
    label: "Ogni 2 settimane",
    breve: "ogni 2 settimane",
    descrizione: "La stessa comodità con una cadenza più leggera.",
    sconto: SCONTO_QUINDICINALE,
  },
  {
    id: "singolo",
    label: "Solo una volta",
    breve: "ordine singolo",
    descrizione: "Provi la cassetta senza rinnovo automatico.",
    sconto: 0,
  },
];

export const getFrequenza = (id: FrequenzaId) => FREQUENZE.find((f) => f.id === id) ?? FREQUENZE[0]!;

/** Promesse chiave della consegna ricorrente. */
export const PROMESSE_ABBONAMENTO = [
  "Ricevi la cassetta nel giorno che scegli",
  "Salti una consegna in un tocco",
  "Cambi giorno, formato o frequenza",
];


/* --------------------------------------------------------------- prodotti */

export type Prodotto = {
  id: string;
  nome: string;
  emoji: string;
  produttoreId: string;
  comune: string;
  distanzaKm: number;
};

export const prodottiSettimana: Prodotto[] = [
  { id: "pomodori", nome: "Pomodori da insalata", emoji: "🍅", produttoreId: "orto-del-trigno", comune: "San Salvo", distanzaKm: 6 },
  { id: "zucchine", nome: "Zucchine", emoji: "🥒", produttoreId: "orto-del-trigno", comune: "San Salvo", distanzaKm: 6 },
  { id: "pesche", nome: "Pesche gialle", emoji: "🍑", produttoreId: "frutteto-marina", comune: "Monteodorisio", distanzaKm: 11 },
  { id: "insalata", nome: "Insalata mista", emoji: "🥬", produttoreId: "campo-alto", comune: "Monteodorisio", distanzaKm: 9 },
  { id: "melanzane", nome: "Melanzane", emoji: "🍆", produttoreId: "orto-del-trigno", comune: "San Salvo", distanzaKm: 6 },
  { id: "peperoni", nome: "Peperoni", emoji: "🫑", produttoreId: "campo-alto", comune: "Monteodorisio", distanzaKm: 9 },
  { id: "cipolle", nome: "Cipolle", emoji: "🧅", produttoreId: "campo-alto", comune: "Monteodorisio", distanzaKm: 9 },
  { id: "albicocche", nome: "Albicocche", emoji: "🍊", produttoreId: "frutteto-marina", comune: "Monteodorisio", distanzaKm: 11 },
  { id: "carciofi", nome: "Carciofi", emoji: "🌿", produttoreId: "cynara", comune: "Cupello", distanzaKm: 10 },
  { id: "meloni-gialli", nome: "Meloni gialli", emoji: "🍈", produttoreId: "cynara", comune: "Cupello", distanzaKm: 10 },
  { id: "cocomeri", nome: "Cocomeri", emoji: "🍉", produttoreId: "cynara", comune: "Cupello", distanzaKm: 10 },
];

/* ------------------------------------------------------------- produttori */

export type Produttore = {
  slug: string;
  azienda: string;
  produttore: string;
  comune: string;
  distanzaKm: number;
  distanzaDa: string;
  tipologie: string[];
  prodotti: string[];
  metodo?: string;
  storiaBreve: string;
  storia: string[];
  immagine: string;
};

export const produttori: Produttore[] = [
  {
    slug: "orto-del-trigno",
    azienda: "Orto del Trigno",
    produttore: "Marco D.",
    comune: "San Salvo",
    distanzaKm: 6,
    distanzaDa: "San Salvo",
    tipologie: ["Verdura"],
    prodotti: ["Pomodori", "Zucchine", "Melanzane", "Erbe aromatiche"],
    metodo: "Coltivazione in pieno campo, raccolta manuale",
    storiaBreve: "Orticoltura in pieno campo nella valle del Trigno, a due passi dal mare.",
    storia: [
      "L'azienda coltiva ortaggi in pieno campo nella valle del Trigno, con una rotazione stagionale che cambia il raccolto ogni poche settimane.",
      "La raccolta è manuale e viene fatta nei giorni che precedono la consegna, in base agli ordini della settimana.",
    ],
    immagine: ortoDelTrigno,
  },
  {
    slug: "frutteto-marina",
    azienda: "Frutteto Marina",
    produttore: "Elisa T.",
    comune: "Monteodorisio",
    distanzaKm: 11,
    distanzaDa: "Vasto",
    tipologie: ["Frutta"],
    prodotti: ["Pesche", "Albicocche", "Susine", "Mele"],
    storiaBreve: "Frutteto familiare sulle colline di Monteodorisio, a due passi dalla costa adriatica.",
    storia: [
      "Un frutteto familiare condotto su poco più di quattro ettari, con varietà scelte per la maturazione scalare durante l'estate.",
      "La frutta viene raccolta a maturazione e non conservata a lungo in cella: per questo la disponibilità cambia di settimana in settimana.",
    ],
    immagine: fruttetoMarina,
  },
  {
    slug: "campo-alto",
    azienda: "Campo Alto",
    produttore: "Famiglia R.",
    comune: "Monteodorisio",
    distanzaKm: 9,
    distanzaDa: "Vasto",
    tipologie: ["Verdura", "Legumi"],
    prodotti: ["Insalate", "Peperoni", "Cipolle", "Legumi secchi"],
    metodo: "Semina diretta e concimazione organica",
    storiaBreve: "Azienda familiare che coltiva insalate, ortaggi e legumi sulle colline di Monteodorisio.",
    storia: [
      "Tre generazioni della stessa famiglia lavorano gli stessi terreni, con una parte dedicata alle insalate e una ai legumi da essiccare.",
      "I legumi entreranno nel catalogo KM Zero con l'ampliamento previsto per le prossime stagioni.",
    ],
    immagine: produttore3,
  },
  {
    slug: "cynara",
    azienda: "Cynara",
    produttore: "Famiglia C.",
    comune: "Cupello",
    distanzaKm: 10,
    distanzaDa: "Vasto",
    tipologie: ["Verdura", "Frutta"],
    prodotti: ["Carciofi", "Meloni gialli", "Cocomeri"],
    metodo: "Rotazione tra carciofi primaverili e meloni estivi",
    storiaBreve: "Azienda di Cupello specializzata in carciofi, meloni gialli e cocomeri.",
    storia: [
      "A Cupello, tra le colline e il mare, l'azienda segue la rotazione naturale delle stagioni: carciofi in primavera e meloni estivi.",
      "La raccolta è manuale e avviene quando il frutto ha raggiunto la giusta maturazione, senza anticipare i tempi.",
    ],
    immagine: cynara,
  },
];

export const getProduttore = (slug: string) => produttori.find((p) => p.slug === slug);

/* --------------------------------------------------------------- cassette */

export type Cassetta = {
  slug: string;
  nome: string;
  prezzo: number;
  persone: string;
  personeMin: number;
  personeMax: number;
  peso: string;
  descrizione: string;
  contenuto: string[];
  produttori: string[];
  immagine: string;
  evidenza?: string;
};

export const cassette: Cassetta[] = [
  {
    slug: "piccola",
    nome: "Cassetta Piccola",
    prezzo: 9.99,
    persone: "1-2 persone",
    personeMin: 1,
    personeMax: 2,
    peso: "3-4 kg",
    descrizione: "Una selezione essenziale di frutta e verdura di stagione, pensata per chi cucina per una o due persone.",
    contenuto: ["Pomodori da insalata", "Zucchine", "Insalata mista", "Pesche gialle", "Cipolle"],
    produttori: ["orto-del-trigno", "frutteto-marina"],
    immagine: cassettaPiccola,
  },
  {
    slug: "classica",
    nome: "Cassetta Classica",
    prezzo: 13.99,
    persone: "2-3 persone",
    personeMin: 2,
    personeMax: 3,
    peso: "5-6 kg",
    descrizione: "L'equilibrio tra frutta e verdura per la spesa settimanale di due o tre persone.",
    contenuto: ["Pomodori da insalata", "Zucchine", "Melanzane", "Peperoni", "Insalata mista", "Pesche gialle", "Albicocche"],
    produttori: ["orto-del-trigno", "frutteto-marina", "campo-alto"],
    immagine: cassettaClassica,
    evidenza: "La più scelta",
  },
  {
    slug: "famiglia",
    nome: "Cassetta Famiglia",
    prezzo: 18.99,
    persone: "3-5 persone",
    personeMin: 3,
    personeMax: 5,
    peso: "7-8 kg",
    descrizione: "La quantità giusta per una famiglia, con più varietà e formati più grandi.",
    contenuto: ["Pomodori da insalata", "Zucchine", "Melanzane", "Peperoni", "Cipolle", "Insalata mista", "Pesche gialle", "Albicocche", "Susine"],
    produttori: ["orto-del-trigno", "frutteto-marina", "campo-alto"],
    immagine: cassettaFamiglia,
  },
];

export const getCassetta = (slug: string) => cassette.find((c) => c.slug === slug);

export const NOTA_VARIAZIONI =
  "La composizione può variare leggermente in base alla disponibilità e alla qualità del raccolto. In caso di variazioni, riceverai sempre un prodotto di valore equivalente.";


/* ------------------------------------------------------------------ extra */

export type Extra = {
  id: string;
  nome: string;
  formato: string;
  prezzo: number;
  emoji: string;
  categoria: string;
  descrizione: string;
};

/**
 * Prodotti locali aggiuntivi. NON ancora disponibili al pubblico:
 * la struttura resta pronta, ma il percorso pubblico è disattivato
 * tramite EXTRA_DISPONIBILI.
 */
export const extras: Extra[] = [
  { id: "olio-1l", nome: "Olio extravergine di oliva", formato: "bottiglia 1 L", prezzo: 12.5, emoji: "\u{1FAD2}", categoria: "Dispensa", descrizione: "Frantoio locale, raccolta dell'ultima campagna." },
  { id: "olio-500", nome: "Olio extravergine di oliva", formato: "bottiglia 500 ml", prezzo: 7.0, emoji: "\u{1FAD2}", categoria: "Dispensa", descrizione: "Formato piccolo, ideale per provare." },
  { id: "miele-300", nome: "Miele di millefiori", formato: "barattolo 300 g", prezzo: 6.5, emoji: "\u{1F36F}", categoria: "Dispensa", descrizione: "Apicoltura della zona, non pastorizzato." },
  { id: "miele-acacia", nome: "Miele di acacia", formato: "barattolo 300 g", prezzo: 7.5, emoji: "\u{1F36F}", categoria: "Dispensa", descrizione: "Delicato, perfetto a colazione." },
  { id: "salsa-500", nome: "Salsa di pomodoro", formato: "bottiglia 500 ml", prezzo: 3.8, emoji: "\u{1F345}", categoria: "Conserve", descrizione: "Solo pomodoro e basilico, senza conservanti." },
  { id: "pomodori-secchi", nome: "Pomodori secchi sott'olio", formato: "vasetto 280 g", prezzo: 5.9, emoji: "\u{1FAD9}", categoria: "Conserve", descrizione: "Essiccati al sole e conservati in olio." },
  { id: "confettura", nome: "Confettura di albicocche", formato: "vasetto 340 g", prezzo: 5.2, emoji: "\u{1F353}", categoria: "Conserve", descrizione: "Frutta di stagione, poco zucchero." },
  { id: "melanzane-olio", nome: "Melanzane sott'olio", formato: "vasetto 280 g", prezzo: 6.2, emoji: "\u{1F346}", categoria: "Conserve", descrizione: "Ricetta di casa, preparate a mano." },
  { id: "uova-6", nome: "Uova fresche", formato: "confezione da 6", prezzo: 3.5, emoji: "\u{1F95A}", categoria: "Fresco", descrizione: "Galline allevate a terra, raccolte in settimana." },
  { id: "caciotta", nome: "Caciotta fresca", formato: "circa 400 g", prezzo: 8.9, emoji: "\u{1F9C0}", categoria: "Fresco", descrizione: "Latte vaccino, stagionatura breve." },
  { id: "ricotta", nome: "Ricotta di giornata", formato: "vaschetta 400 g", prezzo: 4.5, emoji: "\u{1F95B}", categoria: "Fresco", descrizione: "Prodotta la mattina della consegna." },
  { id: "pecorino", nome: "Pecorino stagionato", formato: "circa 300 g", prezzo: 9.8, emoji: "\u{1F9C0}", categoria: "Fresco", descrizione: "Stagionatura 6 mesi." },
  { id: "pasta-500", nome: "Pasta di grano duro", formato: "pacco 500 g", prezzo: 3.2, emoji: "\u{1F35D}", categoria: "Dispensa", descrizione: "Trafilata al bronzo, grano del territorio." },
  { id: "farina-1kg", nome: "Farina macinata a pietra", formato: "sacchetto 1 kg", prezzo: 2.9, emoji: "\u{1F33E}", categoria: "Dispensa", descrizione: "Tipo 1, da mulino locale." },
  { id: "ceci-500", nome: "Ceci secchi", formato: "sacchetto 500 g", prezzo: 4.2, emoji: "\u{1FAD8}", categoria: "Dispensa", descrizione: "Legumi coltivati in collina." },
  { id: "lenticchie", nome: "Lenticchie", formato: "sacchetto 500 g", prezzo: 4.6, emoji: "\u{1FAD8}", categoria: "Dispensa", descrizione: "Piccole e saporite, cottura rapida." },
  { id: "vino-rosso", nome: "Vino rosso Montepulciano", formato: "bottiglia 750 ml", prezzo: 9.5, emoji: "\u{1F377}", categoria: "Cantina", descrizione: "Cantina della zona. Vendita solo a maggiorenni." },
  { id: "vino-bianco", nome: "Vino bianco Trebbiano", formato: "bottiglia 750 ml", prezzo: 8.5, emoji: "\u{1F942}", categoria: "Cantina", descrizione: "Fresco e leggero. Vendita solo a maggiorenni." },
  { id: "pane", nome: "Pane a lievitazione naturale", formato: "pagnotta 1 kg", prezzo: 4.5, emoji: "\u{1F35E}", categoria: "Forno", descrizione: "Sfornato la mattina della consegna." },
  { id: "taralli", nome: "Taralli all'olio", formato: "sacchetto 300 g", prezzo: 3.9, emoji: "\u{1F968}", categoria: "Forno", descrizione: "Impasto semplice, cotti in forno." },
];

/** Interruttore unico: quando sarà true gli extra torneranno visibili nel percorso pubblico. */
export const EXTRA_DISPONIBILI = true;

export const CATEGORIE_EXTRA = ["Dispensa", "Conserve", "Fresco", "Forno", "Cantina"] as const;

export const getExtra = (id: string) => extras.find((e) => e.id === id);

/* ----------------------------------------------------------- prossimamente */

export const categorieFuture = [
  { nome: "Miele", emoji: "🍯" },
  { nome: "Olio", emoji: "🫒" },
  { nome: "Formaggi", emoji: "🧀" },
  { nome: "Passate e conserve", emoji: "🥫" },
  { nome: "Farine e legumi", emoji: "🌾" },
  { nome: "Confetture", emoji: "🍓" },
];

/* ------------------------------------------------------------------- FAQ */

export const faq: { d: string; r: string }[] = [
  {
    d: "Dove consegnate?",
    r: "Il servizio è attualmente disponibile a Vasto e San Salvo. Puoi verificare la copertura inserendo il tuo CAP nella sezione dedicata. Stiamo valutando l'estensione ai comuni vicini.",
  },
  {
    d: "Quali sono i giorni di consegna?",
    r: "Al momento consegniamo una volta a settimana, il lunedì dalle 17:00 in poi. Gli ordini si chiudono la domenica alle 18:00.",
  },
  {
    d: "Posso scegliere tutti i prodotti della cassetta?",
    r: "No. La cassetta è composta ogni settimana in base al raccolto dei produttori. Puoi però indicare fino a due prodotti che preferisci non ricevere: li sostituiamo quando è disponibile un'alternativa.",
  },
  {
    d: "Perché il contenuto può cambiare?",
    r: "Perché lavoriamo con quello che i produttori raccolgono in quel momento. Maltempo, maturazione anticipata o una resa più bassa possono modificare la composizione della settimana.",
  },
  {
    d: "Posso indicare prodotti che non gradisco?",
    r: "Sì, fino a due prodotti per cassetta. La sostituzione avviene solo se è disponibile un prodotto equivalente; in caso contrario aumentiamo la quantità degli altri prodotti.",
  },
  {
    d: "Quanto è fresca la verdura?",
    r: "I produttori raccolgono in base agli ordini della settimana, nelle 24 ore precedenti alla consegna. Dal campo la cassetta arriva direttamente a casa tua, senza magazzini né passaggi intermedi.",
  },
  {
    d: "Da dove provengono i prodotti?",
    r: "Da aziende agricole della zona di Vasto e San Salvo. Per ogni prodotto indichiamo il produttore, il comune e la distanza reale percorsa.",
  },
  {
    d: "I prodotti sono biologici?",
    r: "Non tutti i prodotti sono biologici e non lo dichiariamo genericamente. KM Zero seleziona produttori locali e mostra per ciascuno solo le caratteristiche e i metodi di produzione verificati. Dove esiste una certificazione, la indichiamo in modo esplicito sulla scheda del produttore.",
  },
  {
    d: "Quanto costa la consegna?",
    r: `La consegna ha un costo di ${DELIVERY_FEE.toFixed(2).replace(".", ",")} € ed è gratuita sopra i ${FREE_SHIPPING_THRESHOLD} € di ordine.`,
  },
  {
    d: "Posso effettuare un ordine singolo?",
    r: "Sì. Ogni ordine è indipendente: non è previsto alcun rinnovo automatico.",
  },
  {
    d: "Come funziona la consegna ricorrente?",
    r: "Scegli la cassetta e la cadenza (ogni settimana oppure ogni 15 giorni): la ricevi sempre nello stesso giorno e nella stessa fascia oraria, senza dover riordinare. Puoi saltare una consegna, cambiare formato o annullare quando vuoi, senza vincoli né penali.",
  },
  {
    d: "Cosa succede se non sono a casa?",
    r: "Puoi indicare nelle note un luogo sicuro dove lasciare la cassetta o il nominativo di un vicino. Se non è possibile consegnare, ti contattiamo per concordare un nuovo passaggio.",
  },
  {
    d: "Come posso contattarvi?",
    r: "Dalla pagina Contatti, tramite il modulo oppure ai recapiti indicati. Rispondiamo di norma entro un giorno lavorativo.",
  },
];

export const formatEuro = (v: number) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(v);


/* ------------------------------------------------ assistenza e garanzia */

/**
 * Contatto WhatsApp mostrato nel percorso d'acquisto (header, dettaglio,
 * carrello, checkout). Inserire il numero REALE in formato internazionale,
 * solo cifre, senza "+" né spazi (es. "393331234567").
 * Finché WHATSAPP_NUMERO è vuoto i link WhatsApp non vengono mostrati:
 * nessun recapito inventato.
 */
export const WHATSAPP_NUMERO = "393466984132";
export const WHATSAPP_MESSAGGIO_DEFAULT = "Ciao! Ho una domanda sulle cassette KM Zero.";

/** Costruisce il link wa.me, oppure null se il numero non è configurato. */
export const whatsappLink = (testo: string = WHATSAPP_MESSAGGIO_DEFAULT): string | null =>
  WHATSAPP_NUMERO ? `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(testo)}` : null;

/**
 * Garanzia sulla qualità del fresco, mostrata vicino alle CTA.
 * Variante scelta: solo sostituzione (nessun rimborso promesso).
 */
export const GARANZIA_QUALITA =
  "Se qualcosa non ti convince, lo sostituiamo alla consegna successiva.";


/* ------------------------------------------------- scadenza e prossime date */

/**
 * Configurazione unica della scadenza ordine e delle consegne.
 * Modificando questi valori cambiano header, homepage, carrello e checkout.
 */
export const CONFIG_ORDINE = {
  /** 0 = domenica */
  giornoScadenza: 0,
  oraScadenza: 18,
  labelScadenza: "domenica alle 18:00",
} as const;

const GIORNI_SETTIMANA = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
/** Lunedì → indice JS. */
const GIORNO_CONSEGNA_INDEX = 1;

/**
 * Prossima consegna: il lunedì successivo, salvo che l'ordine arrivi dopo la
 * scadenza di domenica alle 18:00 (in quel caso si slitta al lunedì dopo).
 */
export function prossimaConsegna(da: Date = new Date()): Date {
  const oltreScadenza =
    da.getDay() === CONFIG_ORDINE.giornoScadenza && da.getHours() >= CONFIG_ORDINE.oraScadenza;
  const d = new Date(da);
  d.setHours(0, 0, 0, 0);
  for (let i = 1; i <= 14; i++) {
    const c = new Date(d);
    c.setDate(d.getDate() + i);
    if (c.getDay() === GIORNO_CONSEGNA_INDEX) {
      if (oltreScadenza) c.setDate(c.getDate() + 7);
      return c;
    }
  }
  return d;
}

export const formatData = (d: Date) =>
  `${GIORNI_SETTIMANA[d.getDay()]} ${d.getDate()} ${
    ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"][d.getMonth()]
  }`;

/** Data della consegna successiva, in base alla frequenza scelta. */
export function consegnaSuccessiva(prima: Date, frequenza: FrequenzaId): Date | null {
  if (frequenza === "singolo") return null;
  const d = new Date(prima);
  d.setDate(d.getDate() + (frequenza === "settimanale" ? 7 : 14));
  return d;
}

/* ------------------------------------------------------------------ prezzi */

export type Prezzi = {
  /** Prezzo della prima consegna: sempre pieno. */
  oggi: number;
  /** Prezzo dalla seconda consegna (uguale a oggi per l'ordine singolo). */
  successive: number;
  sconto: number;
  ricorrente: boolean;
};

/** Fonte unica dei prezzi: prima consegna a prezzo pieno, sconto dalla seconda. */
export function calcolaPrezzi(prezzo: number, frequenza: FrequenzaId): Prezzi {
  const sconto = getFrequenza(frequenza).sconto;
  return {
    oggi: prezzo,
    successive: Math.round(prezzo * (1 - sconto) * 100) / 100,
    sconto,
    ricorrente: frequenza !== "singolo",
  };
}

/* -------------------------------------------------------------- recensioni */

export type Recensione = {
  nome: string;
  comune: string;
  testo: string;
  valutazione: number;
  foto?: string;
};

/**
 * Recensioni reali dei clienti. Nessun contenuto inventato:
 * la sezione in homepage compare solo quando l'array non è vuoto.
 */
export const recensioni: Recensione[] = [];

/** Metriche reali del servizio: valorizzare solo con numeri verificati. */
export const metriche: { cassetteConsegnate?: number; produttoriCoinvolti?: number } = {
  produttoriCoinvolti: produttori.length,
};

/* -------------------------------------------------------- famiglie servite */

/**
 * Contatore "famiglie servite" (prova sociale).
 * FAMIGLIE_SERVITE_BASE va impostato con il numero REALE corrente di famiglie
 * abbonate: finché resta 0 il contatore NON viene mostrato (nessun dato
 * inventato).
 *
 * Ogni abbonamento confermato incrementa il contatore (vedi src/lib/famiglie.ts).
 * Attenzione: senza backend l'incremento è registrato solo sul dispositivo
 * (localStorage) e sommato alla base; per un conteggio globale reale e condiviso
 * tra tutti i visitatori serve un endpoint lato server.
 */
export const FAMIGLIE_SERVITE_BASE = 9;
