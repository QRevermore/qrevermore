import type { LegalContent } from './types.ts';

const de: LegalContent = {
  privacy: {
    title: 'Datenschutzerklärung',
    description:
      'Was {name} mit Ihren Daten macht: QR-Codes entstehen auf Ihrem Gerät, nichts wird an uns gesendet, Analyse-Cookies nur mit Ihrer Zustimmung.',
    intro:
      '{name} hat keine Konten, fragt nach keiner E-Mail-Adresse und verkauft nichts. Hier steht genau, was mit Ihren Eingaben geschieht und welche wenigen Daten der Dienst zum Betrieb braucht. {name} ist ein privates, nicht kommerzielles Open-Source-Projekt; der Code ist öffentlich unter {repo}.',
    sections: [
      {
        heading: 'Was Sie in das Tool eingeben',
        body: [
          'Das Tool läuft in Ihrem Browser: Was Sie eintippen oder öffnen, wird auf Ihrem Gerät verarbeitet und nie an uns gesendet – außer Sie wählen eine Funktion, die ausdrücklich unseren Server nutzt.',
          'Nutzen Sie eine Serverfunktion, wird Ihre Eingabe über eine verschlüsselte Verbindung an unseren Server übertragen, sofort verarbeitet, und:',
          {
            list: [
              'das Ergebnis wird spätestens nach {ttl} Minuten gelöscht, und das Tool löscht es, sobald es Ihnen angezeigt wurde;',
              'Aufträge werden unter zufälligen Kennungen gespeichert, nie mit Ihnen verknüpft, und niemand sieht sie sich an;',
              'Ihre Eingabe wird nur für das verwendet, worum Sie gebeten haben: keine Analyse, kein Training, keine Weitergabe.',
            ],
          },
          'Die Browser-Erweiterung von {name} funktioniert genauso. Wenn Sie auf ihre Schaltfläche oder ihren Eintrag im Rechtsklick-Menü klicken, liest sie die Adresse des offenen Tabs, den Link oder den markierten Text, um den Code auf Ihrem Gerät zu zeichnen. Wenn Sie sie bitten, die QR-Codes einer Seite zu lesen, nimmt sie ein Bild des sichtbaren Teils dieser Seite auf, liest es auf Ihrem Gerät und verwirft es sofort. Sie speichert, nur auf Ihrem Gerät, den zuletzt gewählten Stil oder Ihre Farben und die letzten 10 Codes, die Sie heruntergeladen oder kopiert haben: Sie können sie einzeln löschen, alle löschen oder diesen Verlauf ausschalten. Aus privaten Fenstern speichert sie nichts, ebenso wenig Codes, die sie nur gelesen hat. Sie misst nichts und sendet nichts. „In {name} öffnen“ schreibt den Inhalt hinter das # der Adresse, einen Teil, den Browser nie senden. Die Nutzung dieser Informationen durch die Erweiterung entspricht der Nutzerdatenrichtlinie des Chrome Web Store (User Data Policy), einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use).',
        ],
      },
      {
        heading: 'Daten für den Betrieb des Dienstes',
        body: [
          'Zum Schutz des Servers vor Missbrauch wird Ihre IP-Adresse eine Minute lang im Arbeitsspeicher genutzt, um die Zahl der Anfragen zu begrenzen. Das kostenlose Tageslimit von {quota} Serveraufträgen wird über einen Hash Ihrer IP-Adresse gezählt, gemischt mit einem täglich wechselnden Geheimnis: Er lässt sich weder Ihnen zuordnen noch von einem Tag zum nächsten verknüpfen.',
          'Unsere Serverprotokolle erfassen Fehler und technische Ereignisse. Sie enthalten nie Ihre Eingaben, Download-Links oder Ihre IP-Adresse.',
        ],
      },
      {
        heading: 'Cookies und Speicher in Ihrem Browser',
        body: [
          '{name} setzt ein Funktions-Cookie, NEXT_LOCALE, und nur, wenn Sie über die Sprachauswahl eine Sprache wählen; es merkt sich diese Wahl ein Jahr lang. Cookies von Google Analytics (_ga und _ga_…) werden nur gesetzt, wenn Sie sie im Banner bei Ihrem ersten Besuch akzeptieren, und gelten höchstens 13 Monate. Ablehnen ist so einfach wie Akzeptieren und ändert nichts am Tool. Ihre Antwort wird sechs Monate in Ihrem Browser gespeichert, und Sie können sie jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern. Es gibt keine Werbe-Cookies.',
          'Ihr Browser speichert außerdem Ihr helles oder dunkles Design, nur auf Ihrem Gerät. Sie können es jederzeit in den Browsereinstellungen löschen. Dort bleiben auch die 10 zuletzt heruntergeladenen Codes, damit Sie sie wieder öffnen können; sie verlassen nie Ihr Gerät, und die Schaltfläche „Verlauf löschen“ entfernt sie. Auch die Stile, die Sie unter „Meine Stile“ speichern, bleiben dort, und Sie können jeden einzeln entfernen.',
          'Wenn Sie einen Link zu einem Design kopieren, stehen Inhalt und Stil hinter dem # der Adresse. Browser senden diesen Teil nie an einen Server, und der Link lässt WLAN-Passwörter und Logos weg.',
        ],
      },
      {
        heading: 'Reichweitenmessung und Fehlerberichte',
        body: [
          'Wir zählen Besuche mit Cloudflare Web Analytics: ohne Cookies, ohne Speicherung von IP-Adressen und nur mit zusammengefassten Zahlen. Wenn Sie zustimmen, misst Google Analytics außerdem, wie die Website genutzt wird: aufgerufene Seiten, Herkunft der Besucher und einige Ereignisse: den gewählten Codetyp, einen Download (mit Format, ob ein Logo dabei ist und dem verwendeten Stil), das Kopieren, Teilen oder Schreiben auf ein NFC-Tag, einen Code, der eventuell nicht scannbar ist (mit Grund), die genutzten Werkzeuge (Vorlagen, Kunstmodus, Robustheitstest, Lesetool) mit ihrem Ergebnis, aber nie mit dem Inhalt, die Installation der App und einen Sprachwechsel. Google-Signale und personalisierte Werbung sind deaktiviert, die Daten werden 14 Monate aufbewahrt, und Google kann sie im Rahmen des EU-US Data Privacy Framework in den USA verarbeiten. Der Inhalt Ihrer Codes, Ihr Logo und der Teil der Adresse nach dem # werden nie gesendet.',
          'Tritt auf der Website oder dem Server ein Fehler auf, kann ein technischer Bericht (Fehler, Seite, Browserversion) an unseren Dienst zur Fehlerüberwachung gesendet werden, damit wir ihn beheben können. Diese Berichte enthalten nichts von Ihren Eingaben und keine IP-Adresse.',
        ],
      },
      {
        heading: 'Dienstleister',
        body: [
          'Diese Unternehmen verarbeiten Daten in unserem Auftrag, nur um den Dienst bereitzustellen. Die Tabelle nennt sie mit dem Land, in dem die Daten verarbeitet werden.',
        ],
        processors: true,
      },
      {
        heading: 'Rechtsgrundlage und Ihre Rechte',
        body: [
          'Nach der DSGVO beruhen Serveraufträge auf Ihrer Anfrage (Sie starten sie), Google Analytics auf Ihrer Einwilligung, die Sie jederzeit widerrufen können, und Missbrauchsschutz, Besuchszählung und Fehlerberichte auf unserem berechtigten Interesse an einem zuverlässigen Dienst.',
          'Da wir weder Konten noch Profile führen, haben wir in der Regel nichts, was Sie identifiziert. Sie haben dennoch das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch: Schreiben Sie an {email}. Sie können sich auch bei Ihrer Datenschutzbehörde beschweren (in Frankreich bei der CNIL).',
        ],
      },
      {
        heading: 'Änderungen',
        body: [
          'Ändert sich diese Erklärung, wird die neue Fassung hier mit Datum veröffentlicht. Letzte Aktualisierung: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Nutzungsbedingungen',
    description:
      'Die Regeln für {name}: ein kostenloser QR-Code-Generator ohne Konto, Ihre Rechte an Ihren Codes, faire Nutzung und unsere Grenzen.',
    intro:
      '{name} ist ein kostenloser Online-QR-Code-Generator ohne Konto und ohne Abo. Mit der Nutzung akzeptieren Sie diese einfachen Bedingungen.',
    sections: [
      {
        heading: 'Der Dienst',
        body: [
          '{name} läuft in Ihrem Browser, einige optionale Funktionen nutzen unseren Server. Der Dienst ist kostenlos, ohne Registrierung, ohne Werbung und ohne kostenpflichtige Optionen.',
          'Serverfunktionen sind auf {quota} Aufträge pro Tag und Verbindung begrenzt. Was in Ihrem Browser läuft, ist unbegrenzt.',
        ],
      },
      {
        heading: 'Ihre Inhalte',
        body: [
          'Alle Rechte an Ihren Eingaben bleiben bei Ihnen, wir beanspruchen keine. Sie sind dafür verantwortlich, sie verwenden zu dürfen. Ergebnisse von Serveraufträgen werden wie in der Datenschutzerklärung beschrieben spätestens nach {ttl} Minuten gelöscht: Behalten Sie eigene Kopien.',
        ],
      },
      {
        heading: 'Faire Nutzung',
        body: [
          'Bitte nicht:',
          {
            list: [
              'rechtswidrige oder fremde Rechte verletzende Inhalte verarbeiten;',
              'Codes erstellen, die zu Betrug, Schadsoftware, Phishing oder anderen schädlichen Inhalten führen;',
              'die Grenzen umgehen, den Server überlasten oder Anfragen massenhaft automatisieren;',
              'den Dienst, seine Sicherheit oder die Daten anderer angreifen.',
            ],
          },
          'Wir können den Zugang einer Verbindung, die gegen diese Regeln verstößt, ohne Vorwarnung sperren.',
        ],
      },
      {
        heading: 'Keine Gewährleistung',
        body: [
          'Wir geben unser Bestes für genaue und zuverlässige Ergebnisse, aber der Dienst wird so bereitgestellt, wie er ist, ohne Gewähr für Verfügbarkeit oder Ergebnisse.',
          'Jeder Code wird vor dem Download auf Ihrem Gerät nachgelesen, aber Handys und Scanner-Apps sind verschieden: Testen Sie Ihren Code auf einigen Handys, bevor Sie ihn in großer Zahl drucken.',
          'Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden, Datenverluste oder entgangenen Gewinn aus der Nutzung des Dienstes. Ihre Rechte als Verbraucher bleiben von diesen Bedingungen unberührt.',
        ],
      },
      {
        heading: 'Open Source',
        body: [
          '{name} ist ein privates, nicht kommerzielles Open-Source-Projekt einer Privatperson, keines Unternehmens. Der Quellcode ist unter der MIT-Lizenz unter {repo} veröffentlicht: Jeder kann nachlesen, wie er funktioniert. Name und Logo von {name} fallen nicht unter diese Lizenz.',
        ],
      },
      {
        heading: 'Änderungen und anwendbares Recht',
        body: [
          'Diese Bedingungen können sich ändern; es gilt die hier veröffentlichte Fassung ab ihrem Datum. Letzte Aktualisierung: {updated}. Es gilt französisches Recht. Bei Fragen schreib an {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'QR-Codes entstehen vollständig in Ihrem Browser. Links, Texte, WLAN-Passwörter, Kontaktdaten und Logos, die Sie eingeben, werden auf Ihrem Gerät verarbeitet und nie an uns gesendet. Auch Logos werden auf Ihrem Gerät in ein Bild umgewandelt. Nichts wird hochgeladen, also gibt es für uns nichts zu speichern, anzusehen oder zu löschen.',
        'Die Codes sind statisch: Was Sie eingeben, steckt im Code selbst, ohne Weiterleitung. Das Scannen Ihrer Codes läuft nie über uns, und wir sehen nicht, wer sie scannt.',
        'Funktionen, die einen Server bräuchten (nach dem Druck änderbare Codes, Scan-Statistiken), sind als „bald verfügbar“ angekündigt, und bis dahin wird nichts irgendwohin gesendet.',
        'Die Browser-Erweiterung von {name} funktioniert genauso. Wenn Sie auf ihre Schaltfläche oder ihren Eintrag im Rechtsklick-Menü klicken, liest sie die Adresse des offenen Tabs, den Link oder den markierten Text, um den Code auf Ihrem Gerät zu zeichnen. Wenn Sie sie bitten, die QR-Codes einer Seite zu lesen, nimmt sie ein Bild des sichtbaren Teils dieser Seite auf, liest es auf Ihrem Gerät und verwirft es sofort. Sie speichert, nur auf Ihrem Gerät, den zuletzt gewählten Stil oder Ihre Farben und die letzten 10 Codes, die Sie heruntergeladen oder kopiert haben: Sie können sie einzeln löschen, alle löschen oder diesen Verlauf ausschalten. Aus privaten Fenstern speichert sie nichts, ebenso wenig Codes, die sie nur gelesen hat. Sie misst nichts und sendet nichts. „In {name} öffnen“ schreibt den Inhalt hinter das # der Adresse, einen Teil, den Browser nie senden. Die Nutzung dieser Informationen durch die Erweiterung entspricht der Nutzerdatenrichtlinie des Chrome Web Store (User Data Policy), einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use).',
      ],
      '1': [
        '{name} hat keinen Server, der Ihre Eingaben empfängt. Wie bei jeder Website werden die Seiten von unserem Hoster und seinem Netzwerk ausgeliefert, die technische Daten wie Ihre IP-Adresse nur verarbeiten, um die Seiten auszuliefern und vor Angriffen zu schützen.',
      ],
      '5': [
        'Nach der DSGVO beruht Google Analytics auf Ihrer Einwilligung, die Sie jederzeit über „Cookie-Einstellungen“ widerrufen können; Besuchszählung und Fehlerberichte beruhen auf unserem berechtigten Interesse an einem zuverlässigen Dienst. Ihre Eingaben im Tool verarbeiten wir nie.',
        'Da wir weder Konten noch Profile führen, haben wir nichts, was Sie identifiziert. Sie haben dennoch das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch: Schreiben Sie an {email}. Sie können sich auch bei Ihrer Datenschutzbehörde beschweren (in Frankreich bei der CNIL).',
      ],
    },
    terms: {
      '0': [
        '{name} erstellt QR-Codes in Ihrem Browser. Er ist kostenlos, ohne Anmeldung, Werbung, Wasserzeichen oder kostenpflichtige Optionen und ohne Limit.',
        'Nach dem Druck änderbare Codes und Scan-Statistiken kommen bald.',
      ],
      '1': [
        'Alle Rechte an Ihren Eingaben bleiben bei Ihnen, wir beanspruchen keine. Sie sind dafür verantwortlich, sie verwenden zu dürfen. Ihre Inhalte bleiben auf Ihrem Gerät: Wir erhalten sie nie.',
      ],
    },
  },
};

export default de;
