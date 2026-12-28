import type { MorePagesContent } from './types.ts';

export const nl: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'Groene QR-code in een kader in de vorm van een tekstballon met de tekst ‘Schrijf ons’.',
      caption: 'Een WhatsApp-code in het kader Tekstballon, gemaakt met deze generator.',
    },
    start: 'Begin met dit ontwerp en een stickervel',
    uses: {
      title: 'Waar is een WhatsApp-code handig?',
      items: [
        {
          name: 'Afhaalmaaltijden',
          text: 'Op de tas of de doos: ‘Hoi, ik wil graag weer bestellen’. Vaste klanten hangen niet meer in de wacht.',
        },
        {
          name: 'Etalage',
          text: 'Na sluitingstijd vraagt iemand naar een prijs of een maat, en jij antwoordt de volgende ochtend.',
        },
        {
          name: 'Klusbedrijf',
          text: 'Op de bus of de factuur: klanten sturen een foto van de lekkage voordat je op pad gaat.',
        },
        {
          name: 'Vakantiehuis',
          text: 'Op de koelkast: gasten bereiken je met één scan, met de naam van het huis al in het bericht.',
        },
      ],
    },
    detail: {
      title: 'Welk eerste bericht zet ik erin?',
      items: [
        { name: 'Voor bestellingen', text: '‘Hoi, ik wil iets bestellen en het ophalen om…’' },
        {
          name: 'Voor een offerte',
          text: '‘Hallo, ik wil graag een offerte voor… Hier is een foto.’',
        },
        {
          name: 'Om te weten waar iemand scande',
          text: '‘Hoi, ik zag je poster op het station.’ Maak per plek een code, elk met een eigen bericht.',
        },
      ],
    },
    faq: [
      {
        q: 'Wordt het bericht meteen verstuurd bij het scannen?',
        a: 'Nee. WhatsApp opent met de tekst klaar, en die kun je nog aanpassen. Er gaat niets weg tot iemand op Verzenden tikt.',
      },
      {
        q: 'Kan een QR-code een WhatsApp-groep openen?',
        a: 'Ja, maar met het type Link: kopieer in de groepsinstellingen de uitnodigingslink en plak die. Iedereen die scant kan vragen om erbij te komen, dus hang deze code alleen op plekken die je vertrouwt.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'Donkere QR-code in een kader met de tekst ‘Scan en bewaar mijn contact’.',
      caption: 'Een contactcode voor op een visitekaartje, gemaakt met deze generator.',
    },
    start: 'Begin met dit ontwerp en het visitekaartje om te printen',
    uses: {
      title: 'Waar zet je een QR-code met je contactgegevens?',
      items: [
        {
          name: 'Visitekaartje',
          text: 'Op de achterkant, zodat de voorkant rustig blijft. Je nummer staat in de telefoon, ook als het kaartje zoekraakt.',
        },
        {
          name: 'Badge op een beurs',
          text: 'Bezoekers scannen je badge of de stand, en niemand hoeft in het lawaai een e-mailadres te spellen.',
        },
        {
          name: 'E-mailhandtekening',
          text: 'Wie op de computer leest, scant het scherm en heeft je in de telefoon.',
        },
        {
          name: 'Receptie',
          text: 'Eén code met het algemene nummer, het adres en de website van het bedrijf.',
        },
      ],
    },
    detail: {
      title: 'Welke gegevens neem ik op?',
      items: [
        { name: 'Altijd', text: 'Voornaam, achternaam, mobiel nummer en e-mailadres.' },
        {
          name: 'Voor je werk',
          text: 'Bedrijf, functie en website: zo weet men later nog waar ze je van kennen.',
        },
        {
          name: 'Alleen als het nut heeft',
          text: 'Postadres en notitie. Elk veld geeft meer puntjes, en een dichte code vraagt meer ruimte op het kaartje.',
        },
      ],
    },
    faq: [
      {
        q: 'Kan ik mijn foto aan het contact toevoegen?',
        a: 'Niet in de code: een foto is daarvoor veel te groot. Zet liever de link naar je profielpagina in het veld voor de website.',
      },
      {
        q: 'Werkt het op iPhone en Android?',
        a: 'Ja. De camera herkent het contact en biedt aan het op te slaan, zonder dat je een app installeert.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'QR-code in een kader met vijf sterren en de tekst ‘Scan en schrijf een review’.',
      caption: 'Een reviewcode in het kader Sterren, gemaakt met deze generator.',
    },
    start: 'Begin met dit ontwerp en een stickervel',
    uses: {
      title: 'Waar zet ik een QR-code voor reviews neer?',
      items: [
        {
          name: 'Restaurant',
          text: 'Bij de rekening, als het eten nog vers in het geheugen ligt.',
        },
        { name: 'Kapper', text: 'Naast de spiegel of de kassa, meteen na ‘Ben je er blij mee?’.' },
        {
          name: 'Garage of reparatie',
          text: 'Op de factuur, met een korte zin als ‘Doet alles het weer?’.',
        },
        {
          name: 'Webshop',
          text: 'Op een kaartje in het pakket, voor klanten die je nooit ontmoet.',
        },
      ],
    },
    detail: {
      title: 'Hoe vind ik mijn Google-reviewlink?',
      ordered: true,
      items: [
        {
          name: 'Open je profiel',
          text: 'Log op een computer in met het Google-account dat je bedrijf beheert en ga naar je bedrijfsprofiel.',
        },
        {
          name: 'Open de reviews',
          text: 'Selecteer ‘Reviews lezen’ en daarna ‘Meer reviews krijgen’.',
        },
        {
          name: 'Kopieer de link',
          text: 'Selecteer ‘Kopiëren’ naast de link en plak die in het formulier hierboven.',
        },
      ],
    },
    faq: [
      {
        q: 'Google geeft me al een QR-code. Waarom nog een maken?',
        a: 'Die van Google opent dezelfde pagina en werkt goed. Hier voeg je je eigen kleuren toe, een kader dat zegt wat je moet doen en een vel dat klaar is om te printen.',
      },
      {
        q: 'Mag ik korting geven voor een review?',
        a: 'Nee. Een beloning voor een review, voor een wijziging of voor het weghalen ervan is volgens Google nepbetrokkenheid, en je profiel kan worden beperkt.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'QR-code in een kader in de vorm van een ticket met de tekst ‘Scan voor het evenement’.',
      caption: 'Een evenementcode in het kader Ticket, gemaakt met deze generator.',
    },
    start: 'Begin met dit ontwerp en een tafelkaart',
    uses: {
      title: 'Wat kan een QR-code doen voor een evenement?',
      items: [
        {
          name: 'Vooraf',
          text: 'Op de poster: mensen bewaren de datum of openen meteen de ticketverkoop.',
        },
        {
          name: 'Bij de ingang',
          text: 'Op een bord: het programma, de plattegrond of de wifi, zonder papier uit te delen.',
        },
        { name: 'Tijdens', text: 'Op de tafels: gasten zetten hun foto’s in een gedeeld album.' },
        {
          name: 'Na afloop',
          text: 'Op de laatste dia: de presentatie of een formulier om meningen te verzamelen.',
        },
      ],
    },
    detail: {
      title: 'Welk type kies ik?',
      items: [
        {
          name: 'De datum bewaren: Evenement',
          text: 'Dag, tijd en plaats staan in de code en komen in de agenda van de telefoon, ook zonder internet.',
        },
        {
          name: 'Tickets: Link',
          text: 'Plak het adres van de pagina waar men koopt of reserveert.',
        },
        {
          name: 'Het programma: Link',
          text: 'Plak het adres van een pagina of een online pdf. Je kunt die na het printen nog verbeteren, zolang het adres gelijk blijft.',
        },
        {
          name: 'Foto’s verzamelen: Link',
          text: 'Maak een gedeeld album waaraan gasten foto’s mogen toevoegen en plak de uitnodigingslink.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Kan één code de datum bewaren én tickets verkopen?',
        a: 'Niet rechtstreeks: een code doet één ding. Zet beide knoppen op de pagina van je evenement, of print twee codes met een duidelijke tekst eronder.',
      },
      {
        q: 'Kan ik voor elke gast een ander ticket maken?',
        a: 'De bulkgenerator maakt een lijst met unieke codes, maar QRevermore controleert ze niet aan de deur. Gebruik voor betaalde toegang een ticketdienst.',
      },
    ],
  },
};
