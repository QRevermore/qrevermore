import type { StudyContent } from './types.ts';

export const nl: StudyContent = {
  title: 'QR-codes na een gratis proefperiode: de test',
  description:
    'Zeven tools, één QR-code per gratis proefperiode, na afloop opnieuw gescand: de methode, de datums, een tabel met resultaten en de ruwe gegevens.',
  h1: 'Wat gebeurt er met een QR-code na de gratis proefperiode?',
  intro:
    'Sommige tools hebben een gratis proefperiode, en codes die je dan maakt kunnen daarna veranderen. Om te weten wat iemand dan ziet, maken we in elke tool één code en scannen we die na de proefperiode opnieuw.',
  disclosure:
    'Wij maken QRevermore, een gratis generator die alleen statische codes maakt: houd daar rekening mee bij het lezen. Deze pagina geeft feiten en datums, geen cijfers. Tools waarvan de codes blijven werken, staan er precies zo in als de andere.',
  pending:
    'In voorbereiding: er is nog geen code opnieuw gescand, dus deze pagina heeft geen resultaten.',
  chosen: {
    title: 'Welke tools, en hoe zijn ze gekozen?',
    paragraphs: [
      'De lijst stond vast op 28 december 2026, voordat er een code was gemaakt. Een tool staat erin als de eigen site, die dag gelezen, een gratis proefperiode met dynamische codes biedt en zegt dat er geen kaart nodig is of dat er zonder abonnement niets wordt afgeschreven.',
      'QR.io doet niet mee: de pagina’s die we lazen, zeggen geen van beide. Vraagt een tool bij het aanmelden om een kaart, dan gaat die van de lijst, en dat staat dan op deze pagina.',
    ],
  },
  method: {
    title: 'Hoe gaat de test?',
    items: [
      'Eén nieuw account per tool, in de gratis proefperiode, zonder betaling. Eén dynamische code per tool, met de standaardinstellingen.',
      'Elke code leidt naar onze homepage, met de naam van de tool in het adres: https://qrevermore.com/?trial=…',
      'Op de eerste dag lezen we wat de code bevat, ons adres of een adres van de tool dat doorstuurt, en controleren we of onze pagina opent. Het einde van de proefperiode dat in het account staat, wordt genoteerd.',
      'De codes worden uiterlijk 5 januari 2027 gemaakt en op 20 januari 2027, na afloop van alle proefperiodes, met dezelfde telefoon opnieuw gescand. Eindigt een proefperiode later, dan wordt die code de dag erna gescand.',
      'We noteren wat de telefoon laat zien, met de datum, en bewaren gedateerde schermafbeeldingen van het account en van elke scan. Die zijn op verzoek beschikbaar.',
    ],
  },
  results: {
    title: 'Resultaten',
    tool: 'Tool',
    trial: 'Vermelde proefperiode',
    says: 'Wat er volgens de tool daarna gebeurt',
    kind: 'Wat de code bevat',
    created: 'Gemaakt op',
    scanned: 'Opnieuw gescand op',
    outcome: 'Wat de telefoon liet zien',
    unknown: 'Nog niet bekend',
    source: 'Bron',
    checked: 'gelezen op {date}',
    csv: 'Ruwe resultaten downloaden (CSV)',
  },
  limits: {
    title: 'Wat deze test niet laat zien',
    items: [
      'Eén code per tool, één telefoon, één land: een ander account of een andere dag kan iets anders opleveren.',
      'Alleen de stand op de dag van de scan. Een code die dan werkt, kan later stoppen, en een tool kan de regels wijzigen.',
      'Alleen proefperiodes: betaalde abonnementen en gratis abonnementen zonder proefperiode zijn niet getest.',
      'Een statische code bevat het adres zelf en heeft geen dienst nodig: daarvoor geldt dit niet.',
    ],
  },
  corrections: {
    title: 'Een fout?',
    text: 'Schrijf naar {email} met de pagina of de schermafbeelding die het laat zien. Elke correctie staat hier met de datum.',
    none: 'Tot nu toe geen correcties.',
  },
  says: {
    stops: 'Dynamische codes stoppen zonder abonnement.',
    screen: 'Codes blijven werken, na een scherm van de tool van ongeveer 3 seconden.',
    limited:
      'Het account gaat over op het gratis abonnement. De nieuwste codes worden gepauzeerd als het er meer zijn dan is toegestaan.',
    twoWithAds: 'Maximaal twee dynamische codes blijven actief, met advertenties.',
  },
  kind: {
    static: 'Ons adres',
    redirect: 'Een adres van de tool, dat doorstuurt',
  },
  outcome: {
    opens: 'Onze pagina',
    screenFirst: 'Een pagina van de tool, daarna de onze',
    toolPage: 'Een pagina van de tool in plaats van de onze',
    nothing: 'Een fout, of niets',
  },
};
