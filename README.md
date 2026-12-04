# iKIDO KI-Workbench (Bilderkennung)

Eine Web-App, mit der Jugendliche und Lehrende im Browser ein eigenes Bilderkennungsmodell trainieren. So wird erfahrbar, wie maschinelles Lernen funktioniert: Beispiele sammeln, trainieren, testen und das Ergebnis als kleinen Prototyp freigeben.

*English: A browser-based image classification workbench for AI literacy. Learners collect example images via webcam or upload, train a small model on top of MobileNet, test it live and "release" it as a prototype. Built in the iKIDO project. Code: MIT licence; texts and documentation: CC BY-SA 4.0.*

## Ablauf in der App

Die Oberfläche ist auf Deutsch und führt in fünf Schritten durch den Prozess:

1. **Klassen anlegen:** Beispielbilder pro Kategorie über die Webcam aufnehmen oder als Dateien hochladen.
2. **Trainieren:** Ein kleines neuronales Netz lernt auf Basis von MobileNet, die Kategorien zu unterscheiden.
3. **Ausgabe festlegen:** Für jede Kategorie einen Text oder ein Bild bestimmen, das bei einer Erkennung erscheint.
4. **Testen:** Das Modell live mit der Webcam oder mit neuen Bildern ausprobieren.
5. **Freigeben:** Dem Prototyp einen Namen, die Ersteller:innen und eine Beschreibung geben.

Mit den Pfeiltasten links und rechts wechselt man zwischen den Schritten.

## Datenschutz

Training und Erkennung laufen vollständig im Browser (TensorFlow.js). Bilder und trainierte Modelle verlassen das Gerät nicht, und es gibt keine Konten oder Server-Speicherung.

Beim Start lädt die App einmalig das vortrainierte Basismodell (MobileNet v3 small) von TensorFlow Hub. Dafür braucht sie eine Internetverbindung, und der Browser ruft dabei einen Google-Server auf. Es werden dabei keine Bilder übertragen.

## Lokal starten

Voraussetzung: Node.js 20.19 oder neuer (Vite 7).

```bash
npm install
npm run dev      # Entwicklungsserver, Adresse steht im Terminal
npm run build    # statische Dateien im Ordner dist/
npm run preview  # gebaute Version lokal ansehen
```

Der Ordner `dist/` enthält nach dem Build nur statische Dateien (HTML, JavaScript, CSS). Sie lassen sich auf jedem Webserver bereitstellen, ein Backend ist nicht nötig. Die Webcam funktioniert nur über `https://` oder `localhost`.

## Technik

- [Preact](https://preactjs.com/) mit Signals, gebaut mit [Vite](https://vite.dev/)
- [TensorFlow.js](https://www.tensorflow.org/js) 4.x
- MobileNet v3 small (Feature-Vektor) als Basismodell, darauf ein kleines eigenes Klassifikationsnetz

Die Idee folgt dem Prinzip von Googles „Teachable Machine“, die App ist aber eine eigene Umsetzung für die didaktischen Formate von iKIDO.

## Projekt

Entwickelt im Verbundprojekt **iKIDO** (2023–2025) von der Hochschule Stralsund, dem European Institute for Participatory Media (EIPCM) und meredo e.V., gefördert vom Bundesministerium für Familie, Senioren, Frauen und Jugend (BMFSFJ). Unterrichtsmaterialien, Ablaufpläne und Präsentationen zu den KI-Erfahrungsräumen gibt es auf [ikido.info](https://ikido.info).

## Lizenz

Der Quellcode steht unter der [MIT-Lizenz](LICENSE).

Texte und Dokumentation in diesem Repository, etwa diese README, stehen wie die iKIDO-Materialien auf [ikido.info](https://ikido.info) unter der Lizenz [Creative Commons Namensnennung - Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.de). Namensnennung: iKIDO-Projekt (Hochschule Stralsund, EIPCM, meredo e.V.).

Ausgenommen sind Dateien Dritter, etwa die Icons in `public/` von [Lucide](https://lucide.dev) (ISC-Lizenz) und das Vite-Logo. Verwendete Bibliotheken haben eigene Lizenzen, darunter TensorFlow.js und das MobileNet-Modell (Apache 2.0) sowie Preact und Vite (MIT).
