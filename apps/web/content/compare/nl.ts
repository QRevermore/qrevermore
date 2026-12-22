import type { CompareContent } from './types.ts';

export const nl: CompareContent = {
  title: 'Gratis QR-code-generators vergeleken',
  description:
    'Account, geldigheid, bestanden, aanpasbare link: wat QRevermore en zes andere gratis generators bieden, elk feit met een link naar de officiële pagina.',
  h1: 'Gratis QR-code-generators vergeleken',
  intro:
    'Voor een code zonder account die nooit verloopt, is een statische code genoeg, en meerdere tools maken die gratis. Het verschil zit in de bestanden, waar je inhoud naartoe gaat en wat voor betalende klanten is.',
  disclosure:
    'Wij maken QRevermore: houd daar rekening mee bij het lezen. We noemen alleen wat elk product op zijn eigen site zegt, met de link en de datum waarop we het controleerden. Wat we niet konden controleren, staat er niet bij.',
  source: 'Bron',
  checked: 'gecontroleerd op {date}',
  ours: {
    title: 'Wat QRevermore doet, en niet doet',
    items: [
      'Gratis, zonder account, zonder watermerk en zonder limiet op het aantal codes.',
      'Alleen statische codes: je link zit in de code, zonder doorverwijzing, dus er is niets dat kan verlopen.',
      'PNG, JPEG, WebP, SVG, PDF en EPS, allemaal met je kleuren, logo en kader.',
      'De code wordt in je browser gemaakt: wat je typt gaat niet naar een server. De broncode is openbaar.',
      'Wat het niet kan: de bestemming van een geprinte code wijzigen, of tonen hoe vaak die is gescand.',
    ],
  },
  choose: {
    title: 'Wanneer is een andere tool beter?',
    items: [
      'Je moet de link na het printen wijzigen: neem een tool met dynamische codes, zoals Canva of een betaald Bitly-abonnement, en kijk wat ermee gebeurt als je stopt met betalen.',
      'Je wilt scanstatistieken: de betaalde abonnementen van Bitly en Canva Business of Enterprise hebben die.',
      'Je ontwerpt de hele poster of flyer: Adobe Express en Canva zetten de code direct in het ontwerp.',
      'Je inhoud verandert nooit, of leidt naar een eigen pagina: een gratis statische code volstaat, van QRevermore of een andere tool.',
    ],
  },
  others: 'Wat de andere generators bieden',
  cta: 'Maak een gratis QR-code',
  facts: {
    'adobe-free':
      'Gratis, en de codes verlopen nooit. Ze zijn statisch: een nieuw adres vraagt een nieuwe code.',
    'adobe-files': 'Download als PNG, JPEG of PDF, met je kleuren en logo.',
    'bitly-free': 'Het gratis abonnement geeft 2 QR-codes per maand, met onbeperkt scans.',
    'bitly-paid':
      'Gratis codes download je als PNG, JPEG of SVG. Een logo toevoegen, de bestemming wijzigen en scanstatistieken bekijken vragen een betaald abonnement.',
    'canva-dynamic':
      'Maakt statische codes, en dynamische codes waarvan je de link later kunt wijzigen.',
    'canva-files': 'Slaat de code op als PNG, JPG, SVG of PDF.',
    'canva-paid':
      'Het Canva-logo vervangen door je eigen pictogram en scanstatistieken bekijken vragen Canva Business of Enterprise.',
    'goqr-files': 'Download als PNG, JPG, GIF, SVG, EPS of PDF.',
    'goqr-data':
      'Zegt de codes die op de site worden gemaakt niet te analyseren en de afbeeldingen ongeveer 30 seconden te bewaren.',
    'qrcg-static': 'Eenvoudige statische codes zijn gratis, zonder account, en verlopen nooit.',
    'qrcg-files':
      'Zonder account is de download een JPG. Voor PNG, SVG en EPS heb je er een nodig.',
    'qrcg-trial':
      'Dynamische codes horen bij een proefperiode van 14 dagen. Daarna worden ze uitgeschakeld en leiden ze niet meer naar je pagina.',
    'monkey-free': 'Statische codes zijn gratis, ook voor bedrijven, en verlopen niet.',
    'monkey-files':
      'Download als PNG, SVG, PDF of EPS. In de PDF- en EPS-bestanden ontbreken het logo en het ontwerp.',
  },
};
