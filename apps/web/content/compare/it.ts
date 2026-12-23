import type { CompareContent } from './types.ts';

export const it: CompareContent = {
  title: 'Generatori di codici QR gratis a confronto',
  description:
    'Account, scadenza, formati, link modificabile: cosa offrono QRevermore e altri sei generatori gratuiti, con ogni dato collegato alla pagina ufficiale.',
  h1: 'Generatori di codici QR gratis a confronto',
  intro:
    'Per un codice senza account e che non scade basta un codice statico, e diversi strumenti lo creano gratis. Cambiano i file che ottieni, dove finisce il tuo contenuto e cosa è riservato a chi paga.',
  disclosure:
    'Noi realizziamo QRevermore: tienine conto mentre leggi. Citiamo solo ciò che ogni prodotto dichiara sul proprio sito, con il link e la data della verifica. Ciò che non abbiamo potuto verificare non c’è.',
  source: 'Fonte',
  checked: 'verificato il {date}',
  ours: {
    title: 'Cosa fa QRevermore e cosa no',
    items: [
      'Gratis, senza account, senza filigrana e senza limiti di numero.',
      'Solo codici statici: il link è nel codice, senza reindirizzamenti, quindi non c’è nulla che possa scadere.',
      'PNG, JPEG, WebP, SVG, PDF ed EPS, tutti con i tuoi colori, il logo e la cornice.',
      'Il codice nasce nel tuo browser: ciò che scrivi non viene inviato a un server. Il codice sorgente è pubblico.',
      'Cosa non può fare: cambiare la destinazione di un codice stampato o mostrare quante volte è stato scansionato.',
    ],
  },
  choose: {
    title: 'Quando conviene un altro strumento?',
    items: [
      'Devi cambiare il link dopo la stampa: scegli uno strumento con codici dinamici, come Canva o un piano a pagamento di Bitly, e controlla cosa succede se smetti di pagare.',
      'Vuoi statistiche di scansione: le hanno i piani a pagamento di Bitly e Canva Business o Enterprise.',
      'Stai creando l’intero manifesto o volantino: Adobe Express e Canva mettono il codice direttamente nella grafica.',
      'Il contenuto non cambia, o porta a una pagina che controlli: basta un codice statico gratuito, di QRevermore o di un altro strumento.',
    ],
  },
  others: 'Cosa offrono gli altri generatori',
  cta: 'Crea un codice QR gratis',
  facts: {
    'adobe-free':
      'Gratis, e i suoi codici non scadono. Sono statici: un nuovo indirizzo richiede un nuovo codice.',
    'adobe-files': 'Si scarica in PNG, JPEG o PDF, con i tuoi colori e il logo.',
    'bitly-free': 'Il piano gratuito offre 2 codici QR al mese, con scansioni illimitate.',
    'bitly-paid':
      'I codici gratuiti si scaricano in PNG, JPEG o SVG. Aggiungere un logo, cambiare la destinazione e vedere le statistiche richiede un piano a pagamento.',
    'canva-dynamic': 'Crea codici statici, e dinamici il cui link si può cambiare in seguito.',
    'canva-files': 'Salva il codice in PNG, JPG, SVG o PDF.',
    'canva-paid':
      'Sostituire il logo di Canva con la tua icona e vedere le statistiche richiede Canva Business o Enterprise.',
    'goqr-files': 'Si scarica in PNG, JPG, GIF, SVG, EPS o PDF.',
    'goqr-data':
      'Dichiara di non analizzare i codici creati sul sito e di conservare le immagini per circa 30 secondi.',
    'qrcg-static': 'I codici statici di base sono gratis, senza account, e non scadono.',
    'qrcg-files': 'Senza account si scarica un JPG. Per PNG, SVG ed EPS ne serve uno.',
    'qrcg-trial':
      'I codici dinamici fanno parte di una prova di 14 giorni. Alla fine vengono disattivati e non portano più alla tua pagina.',
    'monkey-free': 'I codici statici sono gratis, anche per le aziende, e non scadono.',
    'monkey-files':
      'Si scarica in PNG, SVG, PDF o EPS. I file PDF ed EPS sono senza logo e senza grafica.',
  },
};
