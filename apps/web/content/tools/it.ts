import type { ToolPagesContent } from './types.ts';

export const it: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Generatore di codici QR con logo gratis',
    description:
      'Metti il tuo logo al centro di un codice QR e scopri subito se si scansiona. Gratis, senza registrazione né filigrana: l’immagine resta sul dispositivo.',
    h1: 'Generatore di codici QR con logo',
    name: 'Codice QR con logo',
    card: 'Il tuo logo al centro, verificato subito.',
    intro:
      'Trascina il tuo logo qui sotto e finirà al centro del codice. Il generatore rinforza il codice per fargli posto, poi rilegge il risultato e ti dice se i telefoni riusciranno a scansionarlo.',
    how: {
      title: 'Come metto il mio logo in un codice QR?',
      steps: [
        'Incolla il link o scegli un altro tipo di contenuto.',
        'Nella scheda Logo aggiungi la tua immagine o scegli un’icona, poi regola la dimensione.',
        'Aspetta «Verificato: si scansiona», poi scarica il codice in PNG, SVG o PDF.',
      ],
    },
    tips: {
      title: 'File, dimensione e cosa fare se la verifica fallisce',
      items: [
        'File: PNG, JPEG, WebP, GIF o SVG. Prima ritaglia lo spazio vuoto intorno al logo: sembrerà più grande senza coprire altro codice.',
        'Dimensione: parti dal 22 % della larghezza, il valore iniziale. Il cursore si ferma al 30 %, perché un logo più grande copre troppi punti.',
        'La verifica fallisce? Fai clic sulla correzione proposta. Se non c’è, accorcia il link: un codice con meno punti sopporta meglio un logo.',
      ],
    },
    faq: [
      {
        q: 'Il mio logo viene caricato da qualche parte?',
        a: 'No. Il browser apre l’immagine e la disegna nel codice. Né il logo né il link vengono inviati a un server.',
      },
      {
        q: 'Devo impostare io la correzione degli errori?',
        a: 'No. Con un logo passa ad H, il livello più forte, e senza logo torna normale. Puoi comunque scegliere un livello nella scheda delle opzioni avanzate.',
      },
      {
        q: 'Posso usare un logo largo o il nome completo?',
        a: 'Sì, ma viene ridotto per stare in un quadrato e le lettere diventano piccole. Il simbolo o le iniziali si riconoscono meglio; il nome completo può andare nella cornice.',
      },
    ],
  },
  'restaurant-menu-qr-code': {
    title: 'Codice QR per il menu del ristorante, gratis',
    description:
      'Trasforma il link del tuo menu in un segnatavolo pronto da stampare. Gratis, senza account né canone, e il codice resta valido se i piatti cambiano.',
    h1: 'Codice QR per il menu del ristorante',
    name: 'Codice QR per menu',
    card: 'Dal link del menu al segnatavolo.',
    intro:
      'Incolla il link del tuo menu e stampa il segnatavolo. I colori, la cornice e la scritta «Scansiona per il menu» sono già pronti, e il codice contiene il tuo link, senza alcun abbonamento.',
    how: {
      title: 'Come porto il mio menu sul tavolo?',
      steps: [
        'Metti il menu online e copia il link. Non hai un sito? Va bene anche un PDF in una cartella condivisa online.',
        'Incolla il link qui sotto. Se vuoi, cambia i colori o aggiungi il tuo logo.',
        'Apri il segnatavolo, scarica il PDF, stampalo al 100 % e piegalo a metà.',
      ],
    },
    tips: {
      title: 'Link, aggiornamenti e dimensioni di stampa',
      items: [
        'Dove metterlo: sul tuo sito, sulla pagina delle prenotazioni o degli ordini, o in un PDF condiviso. Prima apri il link in una finestra anonima, per essere sicuro che ai clienti non venga chiesto di accedere.',
        'Se cambiano piatti o prezzi: tieni lo stesso indirizzo e sostituisci ciò che mostra. Il codice stampato non cambia.',
        'Sul tavolo: 3 cm è il minimo, 5 cm è comodo. Il segnatavolo stampa il codice più grande, così si scansiona senza prenderlo in mano.',
      ],
    },
    faq: [
      {
        q: 'Devo pagare ogni mese perché il codice funzioni?',
        a: 'No. Il codice contiene il tuo link e nient’altro: non c’è abbonamento e non dipende dal fatto che QRevermore resti online.',
      },
      {
        q: 'Un solo codice può aprire il menu in più lingue?',
        a: 'Sì, se la tua pagina permette di scegliere la lingua. Altrimenti crea un codice per lingua e scrivi la lingua nella cornice.',
      },
      {
        q: 'Posso stampare un codice diverso per ogni tavolo?',
        a: 'Sì, se il tuo sistema di ordinazione dà un link per tavolo. Incolla l’elenco nel generatore in serie per avere tutti i codici in una volta.',
      },
    ],
  },
  'colored-qr-code': {
    title: 'Generatore di codici QR colorati, gratis',
    description:
      'Crea un codice QR con i tuoi colori: palette pronte, sfumature e contrasto controllato in diretta, così si scansiona sempre. Gratis, senza registrazione.',
    h1: 'Generatore di codici QR colorati',
    name: 'Codice QR colorato',
    card: 'I tuoi colori, con controllo del contrasto.',
    intro:
      'Scegli una palette o inserisci i colori del tuo marchio e tieni d’occhio il contrasto. Se un colore è troppo chiaro per i telefoni, un clic lo scurisce quanto basta.',
    how: {
      title: 'Come si crea un codice QR a colori?',
      steps: [
        'Scegli una delle palette pronte: hanno tutte abbastanza contrasto per la scansione.',
        'Regolala con i tuoi codici esadecimali: punti, sfondo, angoli o una sfumatura.',
        'Incolla il link, controlla che il codice si scansioni e scaricalo.',
      ],
    },
    tips: {
      title: 'I colori sullo schermo e sulla carta',
      items: [
        'Scuro su chiaro vince sempre. Un colore chiaro come il giallo o il celeste sta meglio sullo sfondo, con i punti scuri.',
        'I punti bianchi su fondo scuro sono eleganti, ma non tutti i lettori li accettano. Per quello stile, metti un codice normale su un riquadro chiaro nella tua grafica scura.',
        'In stampa i colori risultano più scuri o spenti che sullo schermo. Per una tipografia, invia il file PDF o EPS e chiedi una prova prima della tiratura.',
      ],
    },
    faq: [
      {
        q: 'Un codice QR può essere verde, blu o rosso?',
        a: 'Sì. Verde scuro, blu navy, rosso intenso, viola e marrone si scansionano. Conta la differenza di luminosità, non il colore in sé.',
      },
      {
        q: 'Posso usare due colori nello stesso codice?',
        a: 'Sì. I punti possono sfumare da un colore all’altro e gli angoli avere il loro. Ogni colore deve restare nettamente più scuro dello sfondo.',
      },
      {
        q: 'Uno sfondo trasparente funziona?',
        a: 'Sì, se metti il codice su una superficie chiara e uniforme. Il generatore lo verifica come se fosse sul bianco: su una foto o un colore scuro, provalo tu.',
      },
    ],
  },
};
