# Persönlicher Webauftritt von Hebat-Allah Ghouich
## Projektbeschreibung 
Dieses Portfolio entstand im Kurs „Grundlagen der Web-Programmierung" im Studiengang Mediendesign. Es stellt meine Arbeiten aus Grafikdesign, UX/UI, 3D und Fotografie vor und ist mit HTML, CSS und JavaScript umgesetzt. Die Seite ist responsiv (360 bis 1920 px), bietet ein Light und ein Dark Theme und wurde auf Barrierefreiheit und Performance getestet.

**Live:** https://iu-webprogrammierung.github.io/2026-09-website-hghouich/


## Inhalt

- [Seiten](#seiten)
- [Technologien](#technologien)
- [Responsive Design](#responsive-design)
- [Dark Theme](#dark-theme)
- [Interaktivität (JavaScript)](#interaktivität-javascript)
- [Barrierefreiheit](#barrierefreiheit)
- [Tests](#tests)
- [Optimierungen](#optimierungen)
- [Bekannte Einschränkungen](#bekannte-einschränkungen)
- [Git und Versionierung](#git-und-versionierung)

## Seitenübersicht

## Seiten

| Seite | Datei |
|---|---|
| Startseite | `index.html` |
| Über Mich | `about.html` |
| Projekte | `projects.html` |
| UX/UI (Loagh App) | `uxui.html`, `loagh-app.html` |
| 3D Scenes (Aquarium) | `3d-scenes.html`, `aquarium.html` |
| Fotografie | `fotografie.html` |
| Kontakt | `contact.html` |
| Danke (nach dem Absenden) | `danke.html` |
| Impressum | `impressum.html` |
| Datenschutz | `datenschutz.html` |
| Fehlerseite | `404.html` |

**Hinweis zur 404-Seite:** Einige Projekte (zum Beispiel Grafik Design und Cross Media) sind bewusst auf die Fehlerseite `404.html` verlinkt. So lässt sich die Fehlerseite über die Navigation testen, ohne eine falsche Adresse von Hand einzugeben.

### Hauptseiten
| Datei | Seite | Inhalt |
| ----- | ----- | ------ |
| `index.html` | Startseite | Hero-Bereich mit Name, animierte Tagline („Serving clean [Disziplin]" wechselt zwischen UX/UI Design, Cross Media, Fotografie, etc.), Intro-Text, CTA-Buttons (Projekte ansehen) & (Kontakt), Footer mit Datenschutz und Impressum. | 
|`about.html` | Über Mich | Portrait, Bio-Text, Design-Philosophie, Skills-Liste, Software-Kenntnisse, CTA Buttons (Projekte ansehen) & (Kontakt). |
| `projects.html`| Projekte | Grid-Übersicht aller Projektbereiche mit   Sneak Peeks und Verlinkung zu Unterseiten. |
| `contact.html` | Kontakt | Kontaktformular (Vorname, Nachname, E-Mail, Kategorie, Nachricht), Kontaktdaten, Social-Links | 

### Projektübersichten
| Datei | Seite | Inhalt |
| ----- | ----- | ------ |
| `uxui-preview.html` | UX/UI Sneak Peek | Teaser-Ansicht mit ausgewählten UX/UI-Projekten als Modal-Vorschau. |
| `uxui.html`| UX/UI Design Projekte | Projektvorschaukarten, Verlinkung zu Einzelprojekten | 
| `fotografie-preview.html`| Fotografie Sneak Peek | Teaser-Ansicht der Fotografie-Kategorie. | 
| `3d-preview.html` | 3D-Scenes Sneak Peek | Teaser-Ansicht der 3D-Visualisierungen. | 
| `3d-scenes.html` | 3D-Scenes | Projektübersicht 3D-Visualisierungen. | 

### Einzelprojektseiten
| Datei | Seite | Inhalt |
| ----- | ----- | ------ |
| `loaghapp.html` | Loagh App | Projektbeschreibung, Flows, Prozess (User Research, Konkurrenzanalyse, Informationsarchitektur, Design System), Scribbles, Plakat als finales Mockup. |
| `aquarium.html` | Aquarium 3D-Szene | Konzeptskizze, Clay-Render, Materialien (Node Editor Screenshots), finales Rendering, Detailaufnahmen (Discokugel, Lampen, Goldfische, Vase). |
| `fotografie.html` | Fotografie Seite mit Tabs | Tab-Navigation (Wild Life / Architecture / Nature) mit Bildgalerien und Texten pro Kategorie. |

### Rechtliches 
| Datei | Seite | Inhalt |
| ----- | ----- | ------ |
| `impressum.html` | Impressum | Angaben gemäß § 5 TMG, Kontaktdaten, Urheberrechtshinweis, Hinweis auf studentisches Projekt. | 
| `datenschutz.html` |  Datenschutz | DSGVO-konforme Datenschutzerklärung. |

### Sonstiges
| Datei | Seite | Inhalt |
| ----- | ----- | ------ |
 `404.html` | Fehlerseite (Seite nicht gefunden) | Benutzerdefinierte Fehlerseite: „404 — lost in the pixels. Ein Pixel zu weit gegangen." mit Link zur Startseite. | 
`danke.html` | Danke - nach dem Senden | Benutzerdefinierte Danke Seite: „Danke! — Deine Nachricht ist angekommen. Ich melde mich so schnell wie möglich bei Dir." mit Link zur Startseite. | 
| Footer | (alle Seiten, exclusiv Home & 404 Seiten) | Impressum- und Datenschutz-Links, Copyright-Hinweis mit Urheberrechtsschutzvermerk für alle gezeigten Arbeiten, Designs, Fotografien und 3D-Renderings.|



## Technologien

| Technologie | Zweck | Phase |
|---|---|---|
| **HTML5** | Semantische Seitenstruktur | Phase 1 |
| **CSS3** | Layout, Animationen, Dark Theme, CSS-Variablen | Phase 2 |
| **Media Queries** | Responsive Breakpoints (Mobile 402px, Tablet 744px, Desktop 1512px) | Phase 2 |
| **JavaScript** | Tabs, Modal, Lightbox, Dark Mode Toggle, Hamburger-Menü, Formularvalidierung, Back-to-top | Phase 2 & 3 |
| **Figma** | Hi-Fi Wireframes, Bildexport | Phase 1 |
| **Git/GitHub** | Versionskontrolle mit Conventional Commits | Phase 1, 2 & 3 |
| **GitHub Pages** | Hosting der veröffentlichten Seite | Phase 3 |
| **Font Awesome** | Icon-Bibliothek | Phase 1 |
| **Fontshare** | Schriften (Switzer, Amulya) | Phase 2 |
| **RealFaviconGenerator** | Favicon-Set (SVG, PNG, ICO, Apple-Touch-Icon, Web-Manifest) | Phase 3 |
| **Web3Forms** | Versand des Kontaktformulars per E-Mail | Phase 3 |
| **Squoosh** | Bildkomprimierung (WebP) | Phase 3 |
| **Lighthouse / WAVE** | Tests für Performance und Barrierefreiheit | Phase 3 |

## Animationen und Übergänge

- Ein- und Ausblenden des Modals (`opacity`, `visibility`, `transform` mit `transition`)
- Hover-Effekte auf Projektkarten (`translateY`, `scale`, `box-shadow`)
- Animierter Wechseltext im Hero-Bereich der Startseite
- Weicher Scroll zum Seitenanfang (`scroll-behavior: smooth`)
- Icon-Wechsel beim Theme-Toggle (Sonne und Mond)

- **CSS Custom Properties** in zwei Ebenen: Farbpalette und Rollen-Variablen
- **CSS Grid** für Seitenlayouts, Projektkarten, Bildgalerien, Footer und Kontaktbereich
- **Flexbox** für Navigation, Formularfelder und Buttons
- **`clamp()`** für fließende Schriftgrößen, Abstände, Breiten und Positionen
- **Media Queries** für Mobile, Tablet und Desktop, teilweise mit `orientation: landscape`
- **`minmax(0, 1fr)`** in Grid-Spalten, damit Inhalte nicht über den Rand laufen
- **`color-mix()`** für halbtransparente Farben in der Palette
- **`backdrop-filter`** für Glas-Effekte (Header, Theme-Toggle)
- **`position: sticky`** für den Header, **`position: fixed`** für Back-to-top und Modal
- **`dvh`-Einheiten** für Seiten, die genau eine Bildschirmhöhe haben (404, Danke)
- **`:focus-visible`** für sichtbaren Tastaturfokus
- **Eigener Select-Pfeil** (`appearance: none` mit SVG-Hintergrund)
- **SVG-Dekoelemente** (Bögen, Ovale, Sterne) mit eigenen Dark-Varianten
- **Semantische Elemente:** `header`, `nav`, `main`, `section`, `aside`, `footer`, `form`, `label`

## Refactorings

- Theme-Umstellung von einer Body-Klasse (`dark-mode`) auf das Attribut `data-theme="dark"` am `<html>`-Element
- Umstellung fester Farbwerte auf Rollen-Variablen und Umbenennung der Palette in kurze Namen
- Zusammenführen doppelter und überlappender Media-Queries pro Breakpoint
- Formular neu strukturiert: Felder in `.field`-Blöcken, Grid-Container `contact-layout` um Formular und Aside
- Überschriften ohne `<br>`: Zeilenumbrüche über `<span>` und `display: block`
- Aufteilung des CSS in eine gemeinsame `style.css` und seitenspezifische Dateien
- Dateinamen ohne Umlaute und Sonderzeichen, einheitlich in Kleinbuchstaben
- Falsche Selektoren, Tippfehler und doppelte Regeln bereinigt

## Formular und Datenschutz

- Kontaktformular mit Labels, Pflichtfeldern und Formatprüfung der E-Mail-Adresse
- Senden-Button bleibt deaktiviert, bis alle Pflichtfelder gültig sind (`checkValidity()`)
- Versand per Web3Forms, danach Weiterleitung auf die eigene Danke-Seite
- Impressum und Datenschutzerklärung von jeder Seite aus erreichbar, mit Hinweis auf den Formular-Dienst

## Externe Bibliotheken und Ressourcen

- **Font Awesome** (Icons)
- **Fontshare** (Schriften Switzer und Amulya)
- **RealFaviconGenerator** (Favicon-Set)
- **Web3Forms** (Formularversand)
- **Squoosh** (Bildkomprimierung)
- Kein CSS-Framework: Das CSS ist vollständig selbst geschrieben.

## Git-Workflow

- Arbeit im `main`-Branch mit kleinen, thematisch getrennten Commits
- Conventional Commits mit den Präfixen `feat`, `fix`, `style`, `refactor`, `perf`, `chore`, `docs`
- Tags für die Projektphasen (`v1.0-konzept`, `v2.0-design`, `v3.0-final`)
- Test auf der veröffentlichten Seite nach jedem Push (GitHub Pages unterscheidet Groß- und Kleinschreibung)

## Git-Strategie

**Branch:** `main` / *Conventional Commits*

| Prefix | Verwendung |
|---|---|
| `feat:` | Neue Seite oder neue Funktion hinzugefügt |
| `fix:` | Fehler behoben (Struktur, Barrierefreiheit, etc.) |
| `style:` | Gestaltung oder Formatierung ohne Logikänderung |
| `refactor:` | Code umstrukturiert ohne Funktionsänderung |
| `perf:` | Performance-Verbesserung (z. B. Bilder, Schriften) |
| `chore:` | Wartungsaufgaben (z. B. `.gitignore`, Dateien umbenennen) |
| `docs:` | Dokumentation |


## Responsive Design

Getestet von 360 bis 1920 px. Die Layouts nutzen Breakpoints für Mobile, Tablet und Desktop (u. a. 320 bis 743 px, 744 bis 1023 px, 1024 bis 1920 px). Größen von Schrift, Abständen und Bildern laufen über `clamp()` und CSS-Variablen (8-Punkt-Rastersystem).

## Dark Theme

- Farben sind als CSS-Variablen in zwei Ebenen angelegt: eine Palette und Rollen (`--bg`, `--surface`, `--text`, `--text-muted`, `--accent`, `--pr-accent` `--pr-colors` `--pr-accent-text` `--accent-text`).
- Das Theme wird über das Attribut `data-theme="dark"` am `<html>`-Element gesetzt.
- Die Auswahl wird im `localStorage` gespeichert und gilt für alle Seiten.
- Dekorative Grafiken haben eigene Dark-Varianten.

## Interaktivität (JavaScript)

- Theme-Toggle (Desktop und Mobile)
- Tab-Navigation auf der Fotografie-Seite
- Sneak-Peek-Modal auf der Projekte-Seite
- Lightbox für Bildgalerien
- Hamburger-Menü (Mobile)
- Back-to-top-Button
- Kontaktformular: Der Senden-Button ist deaktiviert, bis alle Pflichtfelder gültig sind
- Header und Footer werden auf allen Seiten geladen

## Barrierefreiheit

- Semantisches HTML: `<header>`, `<main>`, `<footer>`, `<nav>`, `<aside>`, `<form>`
- `lang="de"` auf allen Seiten
- `aria-label` auf `<nav>`, Theme-Toggle und Back-to-top-Button
- Informative Bilder mit Alt-Text, dekorative Bilder mit `alt=""`
- `aria-hidden="true"` für dekorative Icons und Elemente
- `<label>` für alle Formularfelder, `required` für Pflichtfelder
- `aria-current="page"` in der Breadcrumb-Navigation
- Tab-Navigation (Fotografie): `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`
- Sichtbarer Fokus über `:focus-visible`
- Kontraste im Light und Dark Theme geprüft (mindestens 4,5:1 für Text)

## Tests

### Lighthouse

Chrome Lighthouse auf dem Live Server (Desktop). Pro Seite ein Lauf, bei Schwankungen der bessere Wert.

| Seite | Modus | Performance | Accessibility | Best Practices |
|---|---|---|---|---|
| Startseite | Light | 100 | 100 | 100 |
| Startseite | Dark | 97 | 100 | 100 |
| Über Mich | Light | 95 | 95 | 100 |
| Über Mich | Dark | 95 | 100 | 100 |
| Projekte | Light | 97 | 100 | 96 |
| Projekte | Dark | 96 | 100 | 96 |
| UX/UI | Light | 96 | 100 | 100 |
| UX/UI | Dark | 96 | 100 | 100 |
| Fotografie | Light | 87 | 96 | 100 |
| Fotografie | Dark | 90 | 96 | 100 |
| Aquarium | Light | 95 | 95 | 96 |
| Aquarium | Dark | 95 | 95 | 96 |
| 3D Scenes | Dark | 96 | 100 | 100 |
| 3D Scenes | Dark | 97 | 100 | 100 |
| Kontakt | Light | 97 | 100 | 100 |
| Kontakt | Dark | 96 | 100 | 100 |
| Impressum | Light | 96 | 100 | 100 |
| Impressum | Light | 96 | 100 | 100 |
| Datenschutz | Light | 96 | 96 | 100 |
| Datenschutz | Dark | 96 | 96 | 100 |
| 404 | Light | 97 | 100 | 100 |
| 404 | Dark | 97 | 100 | 100 |
| Danke | Light | 97 | 100 | 100 |
| Danke | Dark | 97 | 100 | 100 |

### WAVE

| Seite | Modus | Errors | Contrast Errors | AIM Score |
|---|---|---|---|---|
| Startseite | Light | 0 | 0 | 10/10 |
| Startseite | Dark | 0 | 0 | 10/10 |
| Über Mich | Light | 0 | 0 | 10/10 |
| Über Mich | Dark | 0 | 0 | 10/10 |
| Kontakt | Light | 0 | 0 | 10/10 |
| Kontakt | Dark | 0 | 0 | 10/10 |
| Projekte | Light | 0 | 0 | 10/10 |
| Loagh App | Light | 0 | 0 | 10/10 |
| Loagh App | Dark | 0 | 0 | 10/10 |
| 3D Scene | Light | 0 | 0 | 10/10 |
| 3D Scene| Dark | 0 | 0 | 10/10 |
| Fotografie | Light | 0 | 1 | 9,7/10 |
| Fotografie | Dark | 0 | 2 | 9,4/10 |

Befunde und Maßnahmen:

- **Alerts** (redundante Links, auffällige Alt-Texte) sind Hinweise, keine Fehler.
- **Fotografie:** Die inaktiven Tabs hatten zu wenig Kontrast. Die Textfarbe wurde abgedunkelt, sie wirken aber weiter zurückhaltender als der aktive Tab. TODO Wert eintragen.

### Kontrast (von Hand)

Lighthouse und WAVE prüfen Text auf Verläufen nicht zuverlässig. Deshalb habe ich diese Stellen im Color Picker der DevTools geprüft.

| Element | Modus | Kontrast | Ergebnis |
|---|---|---|---|
| Kontakt, H1 | Dark | 7,41:1 | AA und AAA bestanden |


## Optimierungen

- Bilder als WebP komprimiert, mit `width`, `height` und `loading="lazy"`
- Fotografie: Performance von 70 auf 85 bis 90
- Aquarium: Performance von 71 auf 95 (Seitengewicht von rund 12,7 MB deutlich reduziert)
- Webfonts vorgeladen (`preload`), `font-display: swap`
- Dateinamen ohne Umlaute und Sonderzeichen, damit sie auf GitHub Pages geladen werden
- Konsolenfehler (Font-Pfade, Manifest-Link) behoben

## Bekannte Einschränkungen

- **Bildqualität und Dateigröße:** Um die Ladezeit zu verbessern, habe ich die Bilder verkleinert und komprimiert. Bei einigen Bildern ist dadurch ein leichter Qualitätsverlust sichtbar. Das war ein bewusster Kompromiss, weil die Seite sonst auf mobilen Geräten zu langsam lädt.
- **Responsive Images:** Lighthouse empfiehlt für einzelne Fotografie-Bilder `srcset`, weil einige Dateien größer sind als ihre Anzeigegröße. Das habe ich aus Zeitgründen nicht mehr umgesetzt.
- **Layout Shift (CLS):** Auf einigen Seiten (UX/UI, Fotografie, Über Mich) liegt der CLS knapp über dem Zielwert, vor allem durch das Nachladen der Webfonts. Eine angeglichene Fallback-Schrift wäre der nächste Schritt.
- **Schwankungen:** Lighthouse-Werte schwanken zwischen Läufen und Fenstergrößen um einige Punkte.
- **Formular:** Das Formular läuft über den externen Dienst Web3Forms. Er ist in der Datenschutzerklärung genannt.

## Git und Versionierung

Jede Projektphase ist mit einem Git-Tag markiert:

- `v1.0-konzept`: Phase 1, Konzeptionsphase
- `v2.0-design`: Phase 2, Erarbeitungsphase
- `v3.0-final`: Phase 3, Finalisierungsphase

Commits folgen den Conventional Commits (`feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `perf`).

## Wireframes
Die Wireframes und Hi-Fi-Entwürfe für alle Seiten und Breakpoints habe ich in Figma erstellt: [Portfolio in Figma](https://www.figma.com/design/tYBYVC8bNm3iqDtUcozoUA/Portfolio?node-id=2664-5093)


## Fazit

Mit dem Portfolio konnte ich Web-Programmierung vom ersten Entwurf bis zur veröffentlichten, getesteten Seite anwenden. Am meisten gelernt habe ich beim Fehlersuchen mit den DevTools und beim Testen, denn viele Probleme zeigten sich erst online oder erst in den Prüfwerkzeugen.

### Was gut geklappt hat

- **Responsive Layouts:** Ich habe Breakpoints von 360 bis 1920 px für alle Seiten umgesetzt und mit `clamp()`, Grid und Flexbox flexibel gestaltet.
- **Dark Theme:** Ich habe die Farben auf Rollen-Variablen umgestellt und das Theme über `data-theme` und `localStorage` gelöst. Auch Verläufe und dekorative Grafiken habe ich für den Dark Mode angepasst.
- **Barrierefreiheit und Tests:** Ich habe jede Seite mit Lighthouse und WAVE geprüft und Kontraste von Hand im Color Picker kontrolliert. Gefundene Probleme habe ich behoben und die Ergebnisse dokumentiert.
- **Performance:** Durch Komprimieren der Bilder, feste Bildgrößen und Lazy Loading stieg die Performance der Fotografie-Seite von 70 auf bis zu 90 und die der Aquarium-Seite von 71 auf 95.
- **Git-Workflow:** Ich habe mit kleinen Commits, Conventional Commits und Tags pro Phase gearbeitet.

### Wo ich Schwierigkeiten hatte

- **CSS-Selektoren und Spezifität:** Regeln griffen nicht, weil Selektoren falsch geschrieben waren (zum Beispiel ein fehlender Punkt oder ein Leerzeichen zu viel) oder weil eine andere Regel gewann.
- **Überlappende Media-Queries:** Gleiche Bereiche waren mehrfach definiert, und die Reihenfolge entschied, welche Regel galt.
- **Zentrieren und Positionieren:** Wrapper, Ränder, `position: absolute` und Grid-Verhalten haben mir bei Bögen, Bildern und Buttons viel Zeit gekostet.
- **Unterschied zwischen lokal und online:** Auf dem Mac lief alles, auf GitHub Pages fehlten Dateien. Ursachen waren Groß- und Kleinschreibung bei Ordnern, Umlaute in Dateinamen und Dateien, die ich nicht gepusht hatte.
- **Performance:** Layout Shift durch Webfonts und riesige Bilder, darunter SVG-Dateien mit eingebetteten Fotos (bis zu 28 MB), ließen sich nicht auf Anhieb beheben.
- **Kontrast auf Verläufen:** Prüfwerkzeuge erkennen Text auf Verläufen nur eingeschränkt, deshalb musste ich diese Stellen von Hand kontrollieren.
- **Zeitmanagement:** Gegen Ende musste ich priorisieren und manche Optimierungen bewusst offenlassen (z.B. Sprach-Toggle).
- **Dekorative Elemente (Oval-Deko):** Das Oval auf Startseite und 404-Seite in allen Breakpoints an der richtigen Stelle zu halten, war besonders schwierig. Position, Größe und Abstand hängen über `clamp()` und `vw` von der Fensterbreite ab, und überlappende Media-Queries sowie ein ungültiger Wert (ein Tippfehler in `left`) haben die Position verschoben. Ich habe es über die DevTools Breakpoint für Breakpoint angepasst und die Dark-Variante mit denselben Regeln versehen.

### Was ich mitnehme

- Prüfwerkzeuge (Lighthouse, WAVE, DevTools) früh einsetzen, nicht erst am Ende.
- Immer die veröffentlichte Seite testen und nicht nur den lokalen Stand.
- Dateien klein schreiben und ohne Umlaute benennen.
- Bilder von Anfang an in passender Größe und im passenden Format exportieren.
- Farben und Abstände konsequent über Variablen steuern, das spart beim Dark Theme viel Arbeit.

### Nächste Schritte

- Responsive Images mit `srcset`
- Angleichung der Fallback-Schrift, um den Layout Shift zu verringern
- Weitere Tests mit Screenreadern




