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
};
