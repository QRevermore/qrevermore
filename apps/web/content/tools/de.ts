import type { ToolPagesContent } from './types.ts';

export const de: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'QR-Code-Generator mit Logo, kostenlos',
    description:
      'Setzen Sie Ihr Logo in die Mitte eines QR-Codes und sehen Sie sofort, ob er scannbar bleibt. Kostenlos, ohne Anmeldung; das Bild bleibt auf Ihrem Gerät.',
    h1: 'QR-Code-Generator mit Logo',
    name: 'QR-Code mit Logo',
    card: 'Ihr Logo in der Mitte, sofort geprüft.',
    intro:
      'Ziehen Sie Ihr Logo in das Feld unten, und es erscheint in der Mitte des Codes. Der Generator verstärkt den Code, um Platz dafür zu schaffen, liest das Ergebnis zurück und sagt Ihnen, ob Handys ihn scannen können.',
    how: {
      title: 'Wie setze ich mein Logo in einen QR-Code?',
      steps: [
        'Fügen Sie Ihren Link ein oder wählen Sie eine andere Inhaltsart.',
        'Fügen Sie im Tab „Logo“ Ihr Bild hinzu oder wählen Sie ein Symbol, und passen Sie die Größe an.',
        'Warten Sie auf „Geprüft: Der Code ist scannbar“ und laden Sie ihn als PNG, SVG oder PDF herunter.',
      ],
    },
    tips: {
      title: 'Datei, Größe und Hilfe bei fehlgeschlagener Prüfung',
      items: [
        'Datei: PNG, JPEG, WebP, GIF oder SVG. Schneiden Sie leere Ränder vorher ab: Das Logo wirkt größer, ohne mehr vom Code zu verdecken.',
        'Größe: Beginnen Sie mit 22 % der Breite, der Voreinstellung. Der Regler endet bei 30 %, weil ein größeres Logo zu viele Punkte verdeckt.',
        'Prüfung fehlgeschlagen? Klicken Sie auf die vorgeschlagene Korrektur. Gibt es keine, kürzen Sie den Link: Ein Code mit weniger Punkten verträgt ein Logo besser.',
      ],
    },
    faq: [
      {
        q: 'Wird mein Logo irgendwo hochgeladen?',
        a: 'Nein. Ihr Browser öffnet das Bild und zeichnet es in den Code. Weder Logo noch Link werden an einen Server gesendet.',
      },
      {
        q: 'Muss ich die Fehlerkorrektur selbst einstellen?',
        a: 'Nein. Mit einem Logo wechselt sie auf H, die stärkste Stufe, und ohne Logo zurück auf normal. Im Tab „Erweitert“ können Sie die Stufe trotzdem selbst wählen.',
      },
      {
        q: 'Kann ich ein breites Logo oder den vollen Firmennamen verwenden?',
        a: 'Ja, aber es wird auf ein Quadrat verkleinert, und die Buchstaben werden klein. Symbol oder Initialen sind besser erkennbar; der volle Name passt in den Rahmen.',
      },
    ],
  },
  'restaurant-menu-qr-code': {
    title: 'QR-Code für die Speisekarte, kostenlos',
    description:
      'Machen Sie aus dem Link Ihrer Speisekarte einen druckfertigen Tischaufsteller. Kostenlos, ohne Konto und Abo; der Code gilt auch bei neuen Gerichten.',
    h1: 'QR-Code für die Speisekarte',
    name: 'Speisekarten-QR-Code',
    card: 'Vom Link der Karte zum Tischaufsteller.',
    intro:
      'Fügen Sie den Link Ihrer Speisekarte ein und drucken Sie den Tischaufsteller. Farben, Rahmen und der Text „Scannen für die Speisekarte“ sind schon eingestellt, und der Code enthält Ihren eigenen Link, ganz ohne Abo.',
    how: {
      title: 'Wie kommt meine Speisekarte auf den Tisch?',
      steps: [
        'Stellen Sie die Karte online und kopieren Sie den Link. Keine Website? Eine PDF in einem freigegebenen Online-Ordner reicht auch.',
        'Fügen Sie den Link unten ein. Ändern Sie bei Bedarf die Farben oder fügen Sie Ihr Logo hinzu.',
        'Öffnen Sie den Tischaufsteller, laden Sie die PDF herunter, drucken Sie sie mit 100 % und falten Sie sie in der Mitte.',
      ],
    },
    tips: {
      title: 'Link, Änderungen und Druckgröße',
      items: [
        'Wo die Karte liegen kann: auf Ihrer Website, Ihrer Reservierungs- oder Bestellseite oder als freigegebene PDF. Öffnen Sie den Link zuerst in einem privaten Fenster, damit Gäste sich nicht anmelden müssen.',
        'Neue Gerichte oder Preise: Behalten Sie dieselbe Adresse und ersetzen Sie den Inhalt dahinter. Der gedruckte Code bleibt gleich.',
        'Auf dem Tisch: mindestens 3 cm, bequem sind 5 cm. Der Tischaufsteller druckt den Code größer, sodass Gäste ihn scannen können, ohne ihn in die Hand zu nehmen.',
      ],
    },
    faq: [
      {
        q: 'Muss ich monatlich zahlen, damit der Code funktioniert?',
        a: 'Nein. Der Code enthält nur Ihren Link: Es gibt kein Abo, und er hängt nicht davon ab, dass QRevermore online bleibt.',
      },
      {
        q: 'Kann ein Code die Karte in mehreren Sprachen öffnen?',
        a: 'Ja, wenn Ihre Seite eine Sprachauswahl bietet. Oder Sie erstellen je Sprache einen Code und schreiben die Sprache in den Rahmen.',
      },
      {
        q: 'Kann ich für jeden Tisch einen eigenen Code drucken?',
        a: 'Ja, wenn Ihr Bestellsystem einen Link pro Tisch liefert. Fügen Sie die Liste in die Massenerstellung ein, und Sie erhalten alle auf einmal.',
      },
    ],
  },
};
