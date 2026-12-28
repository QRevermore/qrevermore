import type { StudyContent } from './types.ts';

export const de: StudyContent = {
  title: 'QR-Codes nach der Testphase: der Test',
  description:
    'Sieben Anbieter, je ein QR-Code aus der kostenlosen Testphase, nach deren Ende erneut gescannt: Methode, Daten, Ergebnistabelle und Rohdaten.',
  h1: 'Was passiert mit einem QR-Code nach der kostenlosen Testphase?',
  intro:
    'Manche Anbieter haben eine kostenlose Testphase, und die Codes daraus können sich nach deren Ende ändern. Um zu wissen, was jemand dann sieht, erstellen wir bei jedem Anbieter einen Code und scannen ihn nach der Testphase erneut.',
  disclosure:
    'Wir machen QRevermore, einen kostenlosen Generator nur für statische Codes: Bedenken Sie das beim Lesen. Diese Seite nennt Fakten und Daten, keine Noten. Anbieter, deren Codes weiter funktionieren, werden genauso gezeigt wie die anderen.',
  pending:
    'In Vorbereitung: Noch wurde kein Code erneut gescannt, diese Seite hat also keine Ergebnisse.',
  chosen: {
    title: 'Welche Anbieter, und wie wurden sie ausgewählt?',
    paragraphs: [
      'Die Liste stand am 28. Dezember 2026 fest, bevor der erste Code erstellt wurde. Ein Anbieter steht darauf, wenn seine eigene Website an diesem Tag eine kostenlose Testphase mit dynamischen Codes anbietet und sagt, dass keine Karte nötig ist oder ohne Abo nichts berechnet wird.',
      'QR.io ist nicht dabei: Die Seiten, die wir gelesen haben, sagen weder das eine noch das andere. Verlangt ein Anbieter bei der Anmeldung eine Karte, wird er gestrichen, und diese Seite sagt es.',
    ],
  },
  method: {
    title: 'Wie läuft der Test ab?',
    items: [
      'Ein neues Konto pro Anbieter, in der kostenlosen Testphase, ohne Zahlung. Ein dynamischer Code pro Anbieter, mit den Standardeinstellungen.',
      'Jeder Code führt zu unserer Startseite, mit dem Namen des Anbieters in der Adresse: https://qrevermore.com/?trial=…',
      'Am ersten Tag lesen wir, was der Code enthält, unsere Adresse oder eine des Anbieters, die dorthin weiterleitet, und prüfen, dass er unsere Seite öffnet. Das im Konto angezeigte Ende der Testphase wird notiert.',
      'Die Codes werden bis zum 5. Januar 2027 erstellt und am 20. Januar 2027, nach dem Ende aller Testphasen, mit demselben Handy erneut gescannt. Endet eine Testphase später, wird ihr Code am Tag danach gescannt.',
      'Wir notieren mit Datum, was das Handy zeigt, und bewahren datierte Bildschirmfotos des Kontos und jedes Scans auf. Sie sind auf Anfrage erhältlich.',
    ],
  },
  results: {
    title: 'Ergebnisse',
    tool: 'Anbieter',
    trial: 'Angegebene Testphase',
    says: 'Was laut Anbieter danach passiert',
    kind: 'Was der Code enthält',
    created: 'Erstellt am',
    scanned: 'Erneut gescannt am',
    outcome: 'Was das Handy zeigte',
    unknown: 'Noch nicht bekannt',
    source: 'Quelle',
    checked: 'gelesen am {date}',
    csv: 'Rohdaten herunterladen (CSV)',
  },
  limits: {
    title: 'Was dieser Test nicht zeigt',
    items: [
      'Ein Code pro Anbieter, ein Handy, ein Land: Ein anderes Konto oder ein anderer Tag kann ein anderes Ergebnis bringen.',
      'Nur den Stand am Tag des Scans. Ein Code, der dann funktioniert, kann später ausfallen, und ein Anbieter kann seine Regeln ändern.',
      'Nur Testphasen: Bezahlte Tarife und kostenlose Tarife ohne Testphase werden nicht geprüft.',
      'Ein statischer Code enthält die Adresse selbst und braucht keinen Dienst: Er ist nicht betroffen.',
    ],
  },
  corrections: {
    title: 'Ein Fehler?',
    text: 'Schreiben Sie an {email}, mit der Seite oder dem Bildschirmfoto, das ihn zeigt. Jede Korrektur steht hier mit Datum.',
    none: 'Bisher keine Korrektur.',
  },
  says: {
    stops: 'Dynamische Codes funktionieren ohne Abo nicht mehr.',
    screen:
      'Codes funktionieren weiter, nach einem etwa 3 Sekunden langen Bildschirm des Anbieters.',
    limited:
      'Das Konto wechselt in den kostenlosen Tarif. Die neuesten Codes werden pausiert, wenn es mehr sind, als er erlaubt.',
    twoWithAds: 'Bis zu zwei dynamische Codes bleiben aktiv, mit Werbung.',
  },
  kind: {
    static: 'Unsere Adresse',
    redirect: 'Eine Adresse des Anbieters, die weiterleitet',
  },
  outcome: {
    opens: 'Unsere Seite',
    screenFirst: 'Eine Seite des Anbieters, dann unsere',
    toolPage: 'Eine Seite des Anbieters statt unserer',
    nothing: 'Ein Fehler oder nichts',
  },
};
