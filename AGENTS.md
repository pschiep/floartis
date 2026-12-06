# AGENTS.md — Website Specificaties voor Floartis Landschapsarchitecten (floartis.be)

## 1. Projectoverzicht & Doel
Bouw een hoogwaardige, tijdloze en razendsnelle statische website voor **Floartis Landschapsarchitecten** (`floartis.be`), een Belgisch bureau van gekwalificeerde en ervaren landschapsarchitecten.
- **Taal:** Nederlands (Vlaams/Belgisch zakelijk en warm taalgebruik).
- **Hosting:** GitHub Pages (100% statisch: uitsluitend HTML5, moderne CSS3 en minimale vanilla JS zonder build-stappen of frameworks).
- **Architectuur:** Multi-page website (4 HTML-pagina's) met een gedeelde stylesheet en consistente header/footer.

---

## 2. Mappen- en Bestandsstructuur
Houd exact deze structuur aan zodat alles direct werkt op GitHub Pages:

```text
/
├── AGENTS.md
├── CNAME                  # Bevat enkel: floartis.be
├── index.html             # Startpagina: Visie, Hero, Kernpijlers & Sfeerimpressie
├── diensten.html          # Totaaltraject (Ontwerp -> Aankoop -> Lastenboek -> Werfopvolging) & Overheidseisen
├── projecten.html         # Portfolio (Particulier, Bedrijven & Openbare Ruimte / Groene Longen)
├── contact.html           # Contactgegevens, werkgebied België & vrijblijvende kennismaking
├── css/
│   └── style.css          # Volledige styling met CSS Custom Properties
├── js/
│   └── main.js            # Mobiel navigatiemenu & subtiele scroll-animaties
└── img/
    └── site/
        ├── logo.jpeg           # Transparant Floartis logo (f + a monogram + wordmark)
        ├── hero-tuin.jpeg      # Sfeerbeeld particuliere klimaatrobuuste tuin
        ├── openbaar-park.jpeg  # Sfeerbeeld openbaar park, wadi & straatmeubilair
        ├── studio-ontwerp.jpeg # Sfeerbeeld ontwerptafel, plannen & materiaalstalen
        └── bedrijfs-groen.jpeg # Sfeerbeeld natuurgerichte bedrijfsomgeving
```

## 3. Contact
Het enige e-mailadres op de website is `info@floartis.be`. Gebruik `nathalie@floartis.be` nergens: niet in de tekst, mailto-links, het formulier of gestructureerde data.