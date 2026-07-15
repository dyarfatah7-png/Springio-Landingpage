# Springio – Landingpage

Automatisiertes Schichtmanagement für Pflegedienste im DACH-Raum.

## Projektstruktur

```
springio-project/
├── index.html      # Haupt-HTML-Datei
├── style.css        # Alle Styles
├── script.js        # Modal- und Cookie-Banner-Logik
├── assets/
│   ├── logo.svg      # Springio Logo
│   └── favicon.svg   # Favicon
└── README.md
```

## Lokal öffnen

Einfach `index.html` im Browser öffnen — keine Build-Schritte nötig.

Für einen lokalen Server (empfohlen, z. B. für saubere relative Pfade):

```bash
npx serve .
```

## Deployment auf Vercel

1. Repository auf GitHub pushen
2. Auf [vercel.com](https://vercel.com) einloggen → **New Project**
3. GitHub-Repository auswählen und importieren
4. Framework Preset: **Other** (statisches HTML, kein Build-Schritt nötig)
5. Deploy klicken

Vercel erkennt `index.html` automatisch als Einstiegspunkt.

## Domain verbinden

Nach dem Deployment in Vercel unter **Settings → Domains** die eigene Domain
(z. B. `springrs.de`) hinzufügen und die DNS-Einträge beim Domain-Anbieter
(z. B. IONOS) entsprechend setzen.

## Kontakt

info@springio.de
