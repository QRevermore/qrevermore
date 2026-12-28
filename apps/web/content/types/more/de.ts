import type { MorePagesContent } from './types.ts';

export const de: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'Grüner QR-Code in einem Rahmen in Form einer Sprechblase mit dem Text „Schreiben Sie uns“.',
      caption: 'Ein WhatsApp-Code im Rahmen „Blase“, mit diesem Generator erstellt.',
    },
    start: 'Mit dieser Vorlage und einem Stickerbogen beginnen',
    uses: {
      title: 'Wo hilft ein WhatsApp-QR-Code?',
      items: [
        {
          name: 'Essen zum Mitnehmen',
          text: 'Auf der Tüte oder dem Karton: „Hallo, ich möchte noch einmal bestellen“. Stammkunden hängen nicht mehr in der Warteschleife.',
        },
        {
          name: 'Schaufenster',
          text: 'Nach Ladenschluss fragt jemand nach Preis oder Größe, und Sie antworten am nächsten Morgen.',
        },
        {
          name: 'Handwerk',
          text: 'Auf dem Firmenwagen oder der Rechnung: Kunden schicken ein Foto vom Schaden, bevor Sie losfahren.',
        },
        {
          name: 'Ferienwohnung',
          text: 'Am Kühlschrank: Gäste erreichen Sie mit einem Scan, der Name der Wohnung steht schon in der Nachricht.',
        },
      ],
    },
    detail: {
      title: 'Welche erste Nachricht passt?',
      items: [
        {
          name: 'Für Bestellungen',
          text: '„Hallo, ich möchte etwas zum Abholen bestellen, und zwar um …“',
        },
        { name: 'Für Angebote', text: '„Hallo, ich brauche ein Angebot für … Hier ist ein Foto.“' },
        {
          name: 'Um zu wissen, wo gescannt wurde',
          text: '„Hallo, ich habe Ihr Plakat am Bahnhof gesehen.“ Erstellen Sie einen Code pro Ort, jeden mit eigener Nachricht.',
        },
      ],
    },
    faq: [
      {
        q: 'Wird die Nachricht beim Scannen sofort gesendet?',
        a: 'Nein. WhatsApp öffnet sich mit dem fertigen Text, den man noch ändern kann. Erst mit „Senden“ geht etwas raus.',
      },
      {
        q: 'Kann ein QR-Code eine WhatsApp-Gruppe öffnen?',
        a: 'Ja, aber mit dem Typ „Link“: Kopieren Sie in den Gruppeneinstellungen den Einladungslink und fügen Sie ihn ein. Wer scannt, kann um Beitritt bitten. Hängen Sie diesen Code also nur dort auf, wo Sie den Leuten vertrauen.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'Dunkler QR-Code in einem Rahmen mit dem Text „Scannen für meinen Kontakt“.',
      caption: 'Ein QR-Code mit Kontaktdaten für die Visitenkarte, mit diesem Generator erstellt.',
    },
    start: 'Mit dieser Vorlage und der Visitenkarte zum Drucken beginnen',
    uses: {
      title: 'Wohin mit dem QR-Code für die Kontaktdaten?',
      items: [
        {
          name: 'Visitenkarte',
          text: 'Auf die Rückseite, damit die Vorderseite ruhig bleibt. Ihre Nummer bleibt im Handy, auch wenn die Karte verloren geht.',
        },
        {
          name: 'Namensschild auf der Messe',
          text: 'Besucher scannen das Schild oder den Stand, und niemand buchstabiert im Lärm eine E-Mail-Adresse.',
        },
        {
          name: 'E-Mail-Signatur',
          text: 'Wer am Computer liest, scannt den Bildschirm und hat Sie im Handy.',
        },
        { name: 'Empfang', text: 'Ein Code mit Zentrale, Adresse und Website der Firma.' },
      ],
    },
    detail: {
      title: 'Welche Kontaktdaten gehören hinein?',
      items: [
        { name: 'Immer', text: 'Vorname, Nachname, Handynummer und E-Mail-Adresse.' },
        {
          name: 'Für den Beruf',
          text: 'Firma, Position und Website: So weiß man später noch, woher man Sie kennt.',
        },
        {
          name: 'Nur bei Bedarf',
          text: 'Postanschrift und Notiz. Jede Angabe bringt mehr Punkte, und ein dichter Code braucht mehr Platz auf der Karte.',
        },
      ],
    },
    faq: [
      {
        q: 'Kann ich mein Foto in die Kontaktdaten aufnehmen?',
        a: 'Nicht im Code, dafür ist ein Foto viel zu groß. Setzen Sie stattdessen den Link zu Ihrer Profilseite in das Feld für die Website.',
      },
      {
        q: 'Funktioniert das auf iPhone und Android?',
        a: 'Ja. Die Kamera erkennt den Kontakt und bietet an, ihn zu speichern, ganz ohne zusätzliche App.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'QR-Code in einem Rahmen mit fünf Sternen und dem Text „Scannen und bewerten“.',
      caption: 'Ein Bewertungscode im Rahmen „Sterne“, mit diesem Generator erstellt.',
    },
    start: 'Mit dieser Vorlage und einem Stickerbogen beginnen',
    uses: {
      title: 'Wo passt ein QR-Code für Bewertungen hin?',
      items: [
        {
          name: 'Restaurant',
          text: 'In die Rechnungsmappe, solange das Essen noch in guter Erinnerung ist.',
        },
        {
          name: 'Friseursalon',
          text: 'Neben den Spiegel oder die Kasse, direkt nach „Gefällt es Ihnen?“.',
        },
        {
          name: 'Werkstatt',
          text: 'Auf die Rechnung, mit einem kurzen Satz wie „Alles wieder in Ordnung?“.',
        },
        {
          name: 'Onlineshop',
          text: 'Auf eine Karte im Paket, für Kunden, die Sie nie persönlich treffen.',
        },
      ],
    },
    detail: {
      title: 'Wie finde ich meinen Google-Rezensionslink?',
      ordered: true,
      items: [
        {
          name: 'Profil öffnen',
          text: 'Melden Sie sich am Computer mit dem Google-Konto an, das Ihr Unternehmen verwaltet, und rufen Sie Ihr Unternehmensprofil auf.',
        },
        {
          name: 'Rezensionen öffnen',
          text: 'Wählen Sie „Rezensionen lesen“ und dann „Mehr Rezensionen erhalten“.',
        },
        {
          name: 'Link kopieren',
          text: 'Wählen Sie neben dem Link „Kopieren“ und fügen Sie ihn oben in das Formular ein.',
        },
      ],
    },
    faq: [
      {
        q: 'Google gibt mir schon einen QR-Code. Warum noch einen?',
        a: 'Der Code von Google öffnet dieselbe Seite und funktioniert gut. Hier kommen Ihre Farben, ein Rahmen mit klarer Aufforderung und ein druckfertiger Bogen dazu.',
      },
      {
        q: 'Darf ich für eine Bewertung einen Rabatt geben?',
        a: 'Nein. Belohnungen für eine Rezension, ihre Änderung oder ihre Löschung gelten bei Google als unechte Interaktion, und Ihr Profil kann eingeschränkt werden.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'QR-Code in einem Rahmen in Form eines Tickets mit dem Text „Scannen für den Termin“.',
      caption: 'Ein Veranstaltungscode im Rahmen „Ticket“, mit diesem Generator erstellt.',
    },
    start: 'Mit dieser Vorlage und einem Tischaufsteller beginnen',
    uses: {
      title: 'Was kann ein QR-Code bei einer Veranstaltung?',
      items: [
        {
          name: 'Vorher',
          text: 'Auf dem Plakat: Man speichert den Termin oder öffnet gleich den Ticketverkauf.',
        },
        {
          name: 'Am Eingang',
          text: 'Auf einem Schild: Programm, Lageplan oder WLAN, ohne Papier zu verteilen.',
        },
        {
          name: 'Währenddessen',
          text: 'Auf den Tischen: Gäste legen ihre Fotos in ein gemeinsames Album.',
        },
        {
          name: 'Danach',
          text: 'Auf der letzten Folie: die Präsentation oder ein Formular für Rückmeldungen.',
        },
      ],
    },
    detail: {
      title: 'Welchen Typ soll ich wählen?',
      items: [
        {
          name: 'Termin speichern: Typ „Termin“',
          text: 'Datum, Uhrzeit und Ort stehen im Code und kommen in den Kalender des Handys, auch ohne Internet.',
        },
        {
          name: 'Tickets: Typ „Link“',
          text: 'Fügen Sie die Adresse der Seite ein, auf der man bucht.',
        },
        {
          name: 'Programm: Typ „Link“',
          text: 'Fügen Sie die Adresse einer Seite oder eines PDFs im Netz ein. Solange die Adresse gleich bleibt, können Sie es nach dem Druck noch korrigieren.',
        },
        {
          name: 'Fotos sammeln: Typ „Link“',
          text: 'Legen Sie ein gemeinsames Album an, in das Gäste Fotos hochladen dürfen, und fügen Sie den Einladungslink ein.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Kann ein Code den Termin speichern und Tickets verkaufen?',
        a: 'Nicht direkt, denn ein Code macht genau eine Sache. Setzen Sie beide Schaltflächen auf die Seite der Veranstaltung oder drucken Sie zwei Codes mit klarer Beschriftung.',
      },
      {
        q: 'Kann ich für jeden Gast ein eigenes Ticket erstellen?',
        a: 'Die Serienerstellung liefert eine Liste einmaliger Codes, aber QRevermore prüft sie nicht am Eingang. Nutzen Sie für bezahlten Eintritt einen Ticketdienst.',
      },
    ],
  },
};
