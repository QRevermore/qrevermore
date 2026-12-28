import type { StudyContent } from './types.ts';

export const it: StudyContent = {
  title: 'QR code dopo la prova gratuita: il test',
  description:
    'Sette strumenti, un QR code creato in ogni prova gratuita e scansionato di nuovo alla fine: il metodo, le date, una tabella e i dati grezzi.',
  h1: 'Che cosa succede a un QR code dopo la prova gratuita?',
  intro:
    'Alcuni strumenti offrono una prova gratuita, e i codici creati in quel periodo possono cambiare quando finisce. Per sapere che cosa vede una persona, creiamo un codice con ogni strumento e lo scansioniamo di nuovo dopo la prova.',
  disclosure:
    'Siamo noi a fare QRevermore, un generatore gratuito che crea solo codici statici: tienilo presente leggendo questa pagina. Riporta fatti e date, senza voti. Gli strumenti i cui codici continuano a funzionare sono mostrati esattamente come gli altri.',
  pending:
    'In preparazione: nessun codice è stato ancora scansionato di nuovo, quindi questa pagina non ha risultati.',
  chosen: {
    title: 'Quali strumenti, e come sono stati scelti?',
    paragraphs: [
      'L’elenco è stato chiuso il 28 dicembre 2026, prima di creare qualsiasi codice. Uno strumento ne fa parte se il suo sito, letto quel giorno, offre una prova gratuita con codici dinamici e dice che non serve una carta o che senza abbonamento non viene addebitato nulla.',
      'QR.io è rimasto fuori: le pagine che abbiamo letto non dicono né l’una né l’altra cosa. Se uno strumento chiede una carta alla registrazione, viene tolto dall’elenco, e questa pagina lo dice.',
    ],
  },
  method: {
    title: 'Come si svolge il test?',
    items: [
      'Un nuovo account per strumento, in prova gratuita, senza pagamenti. Un codice dinamico per strumento, con le impostazioni predefinite.',
      'Ogni codice porta alla nostra pagina iniziale, con il nome dello strumento nell’indirizzo: https://qrevermore.com/?trial=…',
      'Il primo giorno leggiamo che cosa contiene il codice, il nostro indirizzo o uno dello strumento che vi reindirizza, e verifichiamo che apra la nostra pagina. Annotiamo la fine della prova indicata nell’account.',
      'I codici vengono creati entro il 5 gennaio 2027 e scansionati di nuovo il 20 gennaio 2027, dopo la fine di tutte le prove, con lo stesso telefono. Se una prova finisce più tardi, il suo codice viene scansionato il giorno dopo.',
      'Annotiamo che cosa mostra il telefono, con la data, e conserviamo schermate datate dell’account e di ogni scansione. Sono disponibili su richiesta.',
    ],
  },
  results: {
    title: 'Risultati',
    tool: 'Strumento',
    trial: 'Prova dichiarata',
    says: 'Che cosa succede dopo, secondo lo strumento',
    kind: 'Che cosa contiene il codice',
    created: 'Creato il',
    scanned: 'Scansionato di nuovo il',
    outcome: 'Che cosa ha mostrato il telefono',
    unknown: 'Non ancora noto',
    source: 'Fonte',
    checked: 'letta il {date}',
    csv: 'Scarica i risultati grezzi (CSV)',
  },
  limits: {
    title: 'Che cosa non mostra questo test',
    items: [
      'Un codice per strumento, un telefono, un Paese: un altro account o un altro giorno possono dare un altro risultato.',
      'Solo la situazione del giorno della scansione. Un codice che funziona quel giorno può smettere più tardi, e uno strumento può cambiare le sue regole.',
      'Solo le prove gratuite: i piani a pagamento e quelli gratuiti senza prova non sono esaminati.',
      'Un codice statico contiene l’indirizzo stesso e non ha bisogno di alcun servizio: non è interessato.',
    ],
  },
  corrections: {
    title: 'Un errore?',
    text: 'Scrivi a {email} con la pagina o la schermata che lo mostra. Ogni correzione è riportata qui con la data.',
    none: 'Nessuna correzione finora.',
  },
  says: {
    stops: 'I codici dinamici smettono di funzionare senza abbonamento.',
    screen:
      'I codici continuano a funzionare, dopo una schermata dello strumento di circa 3 secondi.',
    limited:
      'L’account passa al piano gratuito. I codici più recenti vengono sospesi se sono più di quanti ne permette.',
    twoWithAds: 'Fino a due codici dinamici restano attivi, con pubblicità.',
  },
  kind: {
    static: 'Il nostro indirizzo',
    redirect: 'Un indirizzo dello strumento, che reindirizza',
  },
  outcome: {
    opens: 'La nostra pagina',
    screenFirst: 'Una pagina dello strumento, poi la nostra',
    toolPage: 'Una pagina dello strumento al posto della nostra',
    nothing: 'Un errore, o nulla',
  },
};
