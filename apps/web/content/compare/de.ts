import type { CompareContent } from './types.ts';

export const de: CompareContent = {
  title: 'Kostenlose QR-Code-Generatoren im Vergleich',
  description:
    'Konto, Ablauf, Dateiformate, änderbarer Link: was QRevermore und sechs andere kostenlose Generatoren bieten, jede Angabe mit offizieller Quelle.',
  h1: 'Kostenlose QR-Code-Generatoren im Vergleich',
  intro:
    'Für einen Code ohne Konto, der nie abläuft, genügt ein statischer Code, und mehrere Werkzeuge erstellen ihn kostenlos. Unterschiede gibt es bei den Dateien, beim Weg Ihrer Inhalte und bei dem, was zahlenden Kunden vorbehalten ist.',
  disclosure:
    'Wir machen QRevermore: Bedenken Sie das beim Lesen. Wir nennen nur, was jedes Produkt auf seiner eigenen Website angibt, mit Link und Prüfdatum. Was wir nicht prüfen konnten, fehlt hier.',
  source: 'Quelle',
  checked: 'geprüft am {date}',
  ours: {
    title: 'Was QRevermore kann und was nicht',
    items: [
      'Kostenlos, ohne Konto, ohne Wasserzeichen und ohne Begrenzung der Anzahl.',
      'Nur statische Codes: Ihr Link steckt im Code, ohne Weiterleitung, also kann nichts ablaufen.',
      'PNG, JPEG, WebP, SVG, PDF und EPS, alle mit Ihren Farben, Ihrem Logo und Ihrem Rahmen.',
      'Der Code entsteht in Ihrem Browser: Ihre Eingaben werden an keinen Server gesendet. Der Quellcode ist öffentlich.',
      'Was es nicht kann: das Ziel eines gedruckten Codes ändern oder zeigen, wie oft er gescannt wurde.',
    ],
  },
  choose: {
    title: 'Wann ist ein anderes Werkzeug besser?',
    items: [
      'Sie müssen den Link nach dem Druck ändern: Nehmen Sie ein Werkzeug mit dynamischen Codes, etwa Canva oder einen bezahlten Bitly-Tarif, und prüfen Sie, was ohne Zahlung mit ihnen geschieht.',
      'Sie möchten Scan-Statistiken: Die bezahlten Bitly-Tarife und Canva Business oder Enterprise haben sie.',
      'Sie gestalten das ganze Plakat oder den Flyer: Adobe Express und Canva setzen den Code direkt in den Entwurf.',
      'Ihr Inhalt ändert sich nie oder führt zu einer eigenen Seite: Ein kostenloser statischer Code genügt, von QRevermore oder einem anderen Werkzeug.',
    ],
  },
  others: 'Was die anderen Generatoren bieten',
  cta: 'Kostenlosen QR-Code erstellen',
  facts: {
    'adobe-free':
      'Kostenlos, und die Codes laufen nie ab. Sie sind statisch: Eine neue Adresse braucht einen neuen Code.',
    'adobe-files': 'Download als PNG, JPEG oder PDF, mit Ihren Farben und Ihrem Logo.',
    'bitly-free': 'Der kostenlose Tarif bietet 2 QR-Codes im Monat mit unbegrenzten Scans.',
    'bitly-paid':
      'Kostenlose Codes gibt es als PNG, JPEG oder SVG. Ein Logo, ein geändertes Ziel und Scan-Statistiken erfordern einen bezahlten Tarif.',
    'canva-dynamic':
      'Erstellt statische Codes und dynamische, deren Link sich später ändern lässt.',
    'canva-files': 'Speichert den Code als PNG, JPG, SVG oder PDF.',
    'canva-paid':
      'Ein eigenes Symbol statt des Canva-Logos und Scan-Statistiken erfordern Canva Business oder Enterprise.',
    'goqr-files': 'Download als PNG, JPG, GIF, SVG, EPS oder PDF.',
    'goqr-data':
      'Gibt an, die auf der Website erstellten Codes nicht auszuwerten und die Bilddateien etwa 30 Sekunden zu speichern.',
    'qrcg-static':
      'Einfache statische Codes sind kostenlos, brauchen kein Konto und laufen nie ab.',
    'qrcg-files': 'Ohne Konto ist der Download ein JPG. Für PNG, SVG und EPS braucht man eines.',
    'qrcg-trial':
      'Dynamische Codes gehören zu einer 14-tägigen Testphase. Danach werden sie deaktiviert und führen nicht mehr zu Ihrer Seite.',
    'monkey-free': 'Statische Codes sind kostenlos, auch für Unternehmen, und laufen nicht ab.',
    'monkey-files':
      'Download als PNG, SVG, PDF oder EPS. In den PDF- und EPS-Dateien fehlen Logo und Gestaltung.',
  },
};
