import type { MorePagesContent } from './types.ts';

export const it: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'Codice QR verde in una cornice a forma di fumetto con il testo «Scrivici».',
      caption: 'Un codice WhatsApp nella cornice Fumetto, fatto con questo generatore.',
    },
    start: 'Parti da questo modello e da un foglio di adesivi',
    uses: {
      title: 'A cosa serve un codice QR per WhatsApp?',
      items: [
        {
          name: 'Cibo da asporto',
          text: 'Sul sacchetto o sulla scatola: «Ciao, vorrei ordinare di nuovo». I clienti abituali non aspettano più al telefono.',
        },
        {
          name: 'Vetrina',
          text: 'A negozio chiuso, chi passa chiede un prezzo o una taglia e tu rispondi la mattina dopo.',
        },
        {
          name: 'Idraulici ed elettricisti',
          text: 'Sul furgone o in fattura: il cliente manda la foto del guasto prima che tu parta.',
        },
        {
          name: 'Casa vacanze',
          text: 'Sul frigorifero: gli ospiti ti scrivono con una scansione e il nome dell’alloggio è già nel messaggio.',
        },
      ],
    },
    detail: {
      title: 'Quale primo messaggio scrivere?',
      items: [
        { name: 'Per ricevere ordini', text: '«Ciao, vorrei fare un ordine da ritirare alle…»' },
        {
          name: 'Per fare un preventivo',
          text: '«Buongiorno, mi serve un preventivo per… Ecco una foto.»',
        },
        {
          name: 'Per sapere dove ti hanno visto',
          text: '«Ciao, ho visto il tuo manifesto in stazione.» Fai un codice per ogni luogo, ciascuno con il suo messaggio.',
        },
      ],
    },
    faq: [
      {
        q: 'Il messaggio parte da solo con la scansione?',
        a: 'No. WhatsApp si apre con il testo pronto e la persona può cambiarlo. Non parte nulla finché non tocca Invia.',
      },
      {
        q: 'Un codice QR può aprire un gruppo WhatsApp?',
        a: 'Sì, ma con il tipo Link: nelle impostazioni del gruppo copia il link di invito e incollalo. Chiunque lo scansioni può chiedere di entrare, quindi mettilo solo in luoghi fidati.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'Codice QR scuro in una cornice con il testo «Scansiona e salva il contatto».',
      caption:
        'Un codice di contatto pronto per il biglietto da visita, fatto con questo generatore.',
    },
    start: 'Parti da questo modello e dal biglietto da visita da stampare',
    uses: {
      title: 'Dove mettere un codice QR con i propri contatti?',
      items: [
        {
          name: 'Biglietto da visita',
          text: 'Sul retro, così il fronte resta pulito. Il tuo numero rimane nel telefono anche se il biglietto si perde.',
        },
        {
          name: 'Badge in fiera',
          text: 'I visitatori scansionano il badge o lo stand e nessuno deve scandire un’e-mail nel rumore.',
        },
        {
          name: 'Firma e-mail',
          text: 'Chi ti legge al computer scansiona lo schermo e ti ha subito nel telefono.',
        },
        {
          name: 'Reception',
          text: 'Un solo codice con centralino, indirizzo e sito dell’azienda.',
        },
      ],
    },
    detail: {
      title: 'Quali dati inserire?',
      items: [
        { name: 'Sempre', text: 'Nome, cognome, cellulare ed e-mail.' },
        {
          name: 'Per il lavoro',
          text: 'Azienda, ruolo e sito: aiutano a ricordare dove vi siete conosciuti.',
        },
        {
          name: 'Solo se serve',
          text: 'Indirizzo postale e nota. Ogni dato aggiunge punti, e un codice fitto vuole più spazio sul biglietto.',
        },
      ],
    },
    faq: [
      {
        q: 'Posso aggiungere la mia foto al contatto?',
        a: 'Nel codice no: una foto è troppo pesante. Metti invece il link al tuo profilo nel campo del sito.',
      },
      {
        q: 'Funziona sia su iPhone sia su Android?',
        a: 'Sì. La fotocamera riconosce il contatto e propone di salvarlo, senza installare app.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'Codice QR in una cornice con cinque stelle e il testo «Scansiona e lascia una recensione».',
      caption: 'Un codice per le recensioni nella cornice Stelle, fatto con questo generatore.',
    },
    start: 'Parti da questo modello e da un foglio di adesivi',
    uses: {
      title: 'Dove mettere il codice per le recensioni?',
      items: [
        {
          name: 'Ristorante',
          text: 'Insieme al conto, quando il pasto è ancora fresco nella memoria.',
        },
        {
          name: 'Parrucchiere',
          text: 'Accanto allo specchio o alla cassa, subito dopo «Ti piace?».',
        },
        {
          name: 'Officina',
          text: 'In fattura, con una frase breve come «Tutto a posto? Raccontalo».',
        },
        {
          name: 'Negozio online',
          text: 'Su un cartoncino nel pacco, per i clienti che non incontri mai.',
        },
      ],
    },
    detail: {
      title: 'Come trovo il mio link per le recensioni Google?',
      ordered: true,
      items: [
        {
          name: 'Apri il profilo',
          text: 'Da un computer, accedi all’account Google che gestisce l’attività e vai al profilo della tua attività.',
        },
        {
          name: 'Apri le recensioni',
          text: 'Seleziona «Leggi recensioni», poi «Ottieni più recensioni».',
        },
        {
          name: 'Copia il link',
          text: 'Seleziona «Copia» accanto al link e incollalo nel modulo qui sopra.',
        },
      ],
    },
    faq: [
      {
        q: 'Google mi dà già un codice QR. Perché farne un altro?',
        a: 'Quello di Google apre la stessa pagina e funziona bene. Qui aggiungi i tuoi colori, una cornice che dice cosa fare e un foglio pronto da stampare.',
      },
      {
        q: 'Posso offrire uno sconto in cambio di una recensione?',
        a: 'No. Per Google premiare una recensione, la sua modifica o la sua rimozione è coinvolgimento falso, e il tuo profilo può essere limitato.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'Codice QR in una cornice a forma di biglietto con il testo «Scansiona per l’evento».',
      caption: 'Un codice per eventi nella cornice Biglietto, fatto con questo generatore.',
    },
    start: 'Parti da questo modello e da un segnatavolo',
    uses: {
      title: 'Che cosa può fare un codice QR per un evento?',
      items: [
        {
          name: 'Prima',
          text: 'Sul manifesto: si salva la data o si apre la biglietteria finché l’idea è fresca.',
        },
        {
          name: 'All’ingresso',
          text: 'Su un cartello: il programma, la mappa o il Wi-Fi, senza distribuire carta.',
        },
        {
          name: 'Durante',
          text: 'Sui tavoli: gli invitati aggiungono le loro foto a un album condiviso.',
        },
        {
          name: 'Dopo',
          text: 'Sull’ultima diapositiva: la presentazione o un modulo per raccogliere i pareri.',
        },
      ],
    },
    detail: {
      title: 'Quale tipo scegliere?',
      items: [
        {
          name: 'Per salvare la data: Evento',
          text: 'Giorno, ora e luogo sono nel codice e finiscono nel calendario del telefono, anche senza connessione.',
        },
        {
          name: 'Per i biglietti: Link',
          text: 'Incolla l’indirizzo della pagina dove si compra o si prenota.',
        },
        {
          name: 'Per il programma: Link',
          text: 'Incolla l’indirizzo di una pagina o di un PDF online. Puoi correggerlo anche dopo la stampa, se l’indirizzo resta lo stesso.',
        },
        {
          name: 'Per raccogliere le foto: Link',
          text: 'Crea un album condiviso in cui gli invitati possano aggiungere foto e incolla il link di invito.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Un solo codice può salvare la data e vendere i biglietti?',
        a: 'Direttamente no: un codice fa una cosa sola. Metti i due pulsanti nella pagina dell’evento o stampa due codici con una scritta chiara sotto ciascuno.',
      },
      {
        q: 'Posso fare un biglietto diverso per ogni invitato?',
        a: 'Il generatore in serie crea un elenco di codici unici, ma QRevermore non li controlla all’ingresso. Per un ingresso a pagamento usa un servizio di biglietteria.',
      },
    ],
  },
};
