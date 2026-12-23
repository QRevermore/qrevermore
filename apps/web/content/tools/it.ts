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
};
