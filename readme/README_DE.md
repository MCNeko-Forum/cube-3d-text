# Cube 3D Text

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | **Deutsch**

[Wie kannst du Texturen beisteuern?](../CONTRIBUTING.md)

Dies ist ein Online-Tool zum Erstellen von 3D-Text im **Minecraft**-Stil, geschrieben mit **React** + **Three.js**.
Es bietet verschiedene Funktionen, mit denen du schnell vielfältige 3D-Texteffekte erzeugen kannst.

**Live-Demo: [Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## Funktionen

- **Verschiedene Schriftarten**: Inklusive chinesischer Schriftarten (und beliebiger anderer Sprachen), praktisch für lokalisierte Titel oder Logos (bitte auf Schriftlizenzen achten)
- **Flexible Textanpassung**: Vertikale Position, Größe, Abstände und Drehung in Echtzeit steuern
- **Kontureffekt auf Basis invertierter Normalen**: Durch Aufblähungs- und Modellierungsalgorithmen entsteht ein Kontureffekt, der auch in Minecraft realistisch dargestellt und verwendet werden kann
- **Echtzeitvorschau & Kamerasteuerung**: Die 3D-Szene mit der Maus ziehen und zoomen, um das Ergebnis sofort zu sehen
- **Screenshot mit einem Klick**: Erzeuge per Knopfdruck PNG-Bilder mit transparentem oder anderem Hintergrund
- **Mehrere Materialvorlagen**: Vielfältige Farb-, Verlaufs- und Texturvorlagen, die mit einem Klick gewechselt werden können
- **Texturzuordnung**: Benutzerdefinierte Texturen können auf die Textflächen aufgebracht werden
- **Anpassung pro Fläche**: Für jede Seite des Textes lassen sich Volltonfarbe, Verlauf oder Textur getrennt festlegen

## Entwicklungsplan

- [x] Flexibles Hinzufügen und Entfernen von Textzeilen
- [x] Lokales Erstellen und Speichern von Materialvorlagen
- [x] Export in Standard-3D-Modelldateien
- [ ] Export in das Mesh-Format von Minecraft Bedrock Edition
- [x] Aktivierung von vorderen Konturen (Innenschatten)

## Projektstruktur

- **Native statische Oberfläche**: Einfaches `index.html` plus native ES-Module in `static/js`, kein Build-Schritt erforderlich
- **Three.js-Rendering**: Zuständig für 3D-Modellierung, Materialien, Beleuchtung, Schatten und Kameralogik
- **MDUI**: Lokales globales Skript für Dialoge, Schaltflächen, Eingabefelder und Snackbars
- **CSS/Stil**: Normales CSS in `static/css`
- **Scripts**:
  - `dev`: Startet den lokalen HTTPS-Server (`node server.js`)
  - `build`: Kopiert das Projekt nach `deploy/tools/3dtext/` für die Unterverzeichnis-Bereitstellung
  - `lint`: Führt ESLint zur Stilprüfung aus
  - `test` / `test:e2e`: Führt Unit- und Playwright-Tests aus

## Schnellstart

### 1. Repository klonen und Abhängigkeiten installieren (mit yarn)

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. Lokalen Server starten

```bash
yarn dev
```

Startet einen HTTPS-Server auf Port 9668 (HTTP auf 9667 leitet auf HTTPS um).
Öffne https://localhost:9668 im Browser. Es wird kein Vite-Dev-Server und kein Bundler verwendet.

### 3. Bereitstellen

```bash
yarn build
```

Kopiert das gesamte Projekt nach `deploy/tools/3dtext/`. Du kannst auch das Repository-Stammverzeichnis direkt auf einen statischen Server hochladen; die Seiten laufen ohne Build-Ausgabe.

## Technologie-Stack

- Natives HTML / CSS / ES Modules
- Three.js: 3D-Rendering, Modellierung, Beleuchtung, Kamerasteuerung usw.
- MDUI 2: UI-Komponenten und Snackbars
- TypeScript wird nur von Testdateien und Werkzeugen verwendet, nicht von der laufenden App

Bei Problemen bei der Nutzung oder Entwicklung kannst du gerne ein Issue öffnen. Vielen Dank für deine Unterstützung!

## Lizenz

MIT License
