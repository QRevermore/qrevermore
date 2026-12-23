import type { ToolPagesContent } from './types.ts';

export const nl: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Gratis QR-code-generator met logo',
    description:
      'Zet je logo midden in een QR-code en zie meteen of hij nog scant. Gratis, zonder account of watermerk, en je afbeelding blijft op je apparaat.',
    h1: 'QR-code-generator met logo',
    name: 'QR-code met logo',
    card: 'Je logo in het midden, meteen gecontroleerd.',
    intro:
      'Sleep je logo hieronder en het komt midden in de code te staan. De generator versterkt de code om er plaats voor te maken, leest het resultaat terug en vertelt je of telefoons hem kunnen scannen.',
    how: {
      title: 'Hoe zet ik mijn logo in een QR-code?',
      steps: [
        'Plak je link of kies een ander soort inhoud.',
        'Voeg op het tabblad Logo je afbeelding toe of kies een pictogram, en pas de grootte aan.',
        'Wacht op “Gecontroleerd: de code scant” en download de code als PNG, SVG of PDF.',
      ],
    },
    tips: {
      title: 'Bestand, grootte en wat te doen als de controle mislukt',
      items: [
        'Bestand: PNG, JPEG, WebP, GIF of SVG. Snijd eerst de lege ruimte rond het logo weg: het lijkt groter zonder meer van de code te bedekken.',
        'Grootte: begin met 22 % van de breedte, de beginwaarde. De schuif stopt bij 30 %, omdat een groter logo te veel stippen bedekt.',
        'Mislukt de controle? Klik op de voorgestelde oplossing. Is die er niet, maak de link dan korter: een code met minder stippen kan een logo beter hebben.',
      ],
    },
    faq: [
      {
        q: 'Wordt mijn logo ergens geüpload?',
        a: 'Nee. Je browser opent de afbeelding en tekent die in de code. Het logo en de link gaan niet naar een server.',
      },
      {
        q: 'Moet ik de foutcorrectie zelf instellen?',
        a: 'Nee. Met een logo gaat die naar H, het sterkste niveau, en zonder logo weer terug naar normaal. In de geavanceerde opties kun je nog steeds zelf een niveau kiezen.',
      },
      {
        q: 'Kan ik een breed logo of de volledige bedrijfsnaam gebruiken?',
        a: 'Ja, maar het wordt verkleind tot het in een vierkant past, dus de letters worden klein. Het symbool of de initialen herken je beter; de volledige naam kan in het kader.',
      },
    ],
  },
  'restaurant-menu-qr-code': {
    title: 'Gratis QR-code voor je restaurantmenu',
    description:
      'Maak van de link naar je menukaart een tafelkaart die klaar is om te printen. Gratis, zonder account of abonnement, ook als je gerechten veranderen.',
    h1: 'QR-code voor een restaurantmenu',
    name: 'Menu-QR-code',
    card: 'Van de link naar je menu tot tafelkaart.',
    intro:
      'Plak de link naar je menu en print de tafelkaart. De kleuren, het kader en de tekst “Scan voor het menu” staan al klaar, en de code bevat je eigen link, zonder abonnement erachter.',
    how: {
      title: 'Hoe krijg ik mijn menu op tafel?',
      steps: [
        'Zet het menu online en kopieer de link. Geen website? Een pdf in een gedeelde onlinemap werkt ook.',
        'Plak de link hieronder. Pas de kleuren aan of voeg je logo toe als je wilt.',
        'Open de tafelkaart, download de pdf, print die op 100 % en vouw hem in het midden.',
      ],
    },
    tips: {
      title: 'Link, wijzigingen en printformaat',
      items: [
        'Waar zet je het menu: op je website, je reserverings- of bestelpagina, of in een gedeelde pdf. Open de link eerst in een privévenster, zodat je zeker weet dat gasten niet hoeven in te loggen.',
        'Andere gerechten of prijzen: houd hetzelfde adres en vervang wat erachter staat. De geprinte code blijft gelijk.',
        'Op tafel: 3 cm is het minimum, 5 cm is prettig. De tafelkaart print de code groter, zodat gasten hem kunnen scannen zonder hem op te pakken.',
      ],
    },
    faq: [
      {
        q: 'Moet ik elke maand betalen om de code te laten werken?',
        a: 'Nee. De code bevat je link en verder niets: er is geen abonnement en hij hangt niet af van QRevermore.',
      },
      {
        q: 'Kan één code het menu in meerdere talen openen?',
        a: 'Ja, als je pagina een taalkeuze biedt. Je kunt ook per taal een code maken en de taal in het kader zetten.',
      },
      {
        q: 'Kan ik voor elke tafel een andere code printen?',
        a: 'Ja, als je bestelsysteem per tafel een link geeft. Plak de lijst in de bulkgenerator en je krijgt alle codes in één keer.',
      },
    ],
  },
  'colored-qr-code': {
    title: 'Gekleurde QR-code maken, gratis',
    description:
      'Maak een QR-code in je eigen kleuren: kant-en-klare paletten, verlopen en een directe contrastcontrole, zodat hij blijft scannen. Gratis, zonder account.',
    h1: 'Gekleurde QR-code maken',
    name: 'Gekleurde QR-code',
    card: 'Jouw kleuren, met contrastcontrole.',
    intro:
      'Kies een palet of vul je merkkleuren in en houd het contrast in de gaten. Is een kleur te licht voor telefoons, dan maakt één klik hem donker genoeg.',
    how: {
      title: 'Hoe maak ik een QR-code in kleur?',
      steps: [
        'Kies een van de kant-en-klare paletten: ze hebben allemaal genoeg contrast om te scannen.',
        'Pas het aan met je eigen hexcodes: stippen, achtergrond, hoeken of een verloop.',
        'Plak je link, controleer of de code scant en download hem.',
      ],
    },
    tips: {
      title: 'Kleuren op het scherm en op papier',
      items: [
        'Donker op licht wint altijd. Een lichte kleur als geel of hemelsblauw gebruik je beter als achtergrond, met donkere stippen.',
        'Witte stippen op een donkere achtergrond zijn mooi, maar niet elke lezer accepteert ze. Wil je die stijl, zet dan een gewone code op een licht vlak in je donkere ontwerp.',
        'Geprinte kleuren zijn donkerder of doffer dan op het scherm. Stuur een drukker het pdf- of EPS-bestand en vraag een proefdruk voor de hele oplage.',
      ],
    },
    faq: [
      {
        q: 'Kan een QR-code groen, blauw of rood zijn?',
        a: 'Ja. Donkergroen, marineblauw, dieprood, paars en bruin scannen allemaal. Het gaat om het verschil in helderheid, niet om de kleur zelf.',
      },
      {
        q: 'Kan ik twee kleuren in één code gebruiken?',
        a: 'Ja. De stippen kunnen van de ene kleur in de andere overlopen en de hoeken kunnen een eigen kleur hebben. Elke kleur moet duidelijk donkerder blijven dan de achtergrond.',
      },
      {
        q: 'Werkt een transparante achtergrond?',
        a: 'Ja, als je de code op een licht, effen vlak zet. De generator controleert hem alsof hij op wit staat: op een foto of donkere kleur moet je hem zelf testen.',
      },
    ],
  },
};
