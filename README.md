# Floartis landschapsarchitecten — Inhoud, pagina's en technische eisen

## 4. Inhoudelijke Richtlijnen & Belgische Vakterminologie

Verwerk onderstaande inhoudelijke pijlers organisch en overtuigend over de pagina's.

### Positionering

> Waar natuur en architectuur samenvloeien.

Gekwalificeerde en ervaren landschapsarchitecten voor zowel intieme stadstuinen en villatuinen als grootschalige openbare parken en bedrijfsomgevingen.

### Totaalontzorging (Van eerste schets tot oplevering)

- Conceptstudie, terreinanalyse en voorontwerp.
- Gedetailleerde beplantingsplannen en materiaalstudies.
- Opmaak van lastenboeken, meetstaten en kostenramingen (aanbestedingsklaar voor zowel particulieren als openbare besturen).
- Aankoopbegeleiding van kwalitatief plantgoed en duurzame materialen.
- Projectplanning en nauwgezette werf- en aannemersopvolging tot en met de definitieve oplevering.

### Klimaatrobuuste & Onderhoudsvriendelijke Pareltjes

- **Ontharding & Waterbuffering (Blue Deal):** slimme regenwaterinfiltratie, wadi's, waterdoorlatende verhardingen en retentie.
- **Bodemgezondheid & Inheemse Biodiversiteit:** droogtetolerante, meerjarige beplanting die elk seizoen structuur en kleur biedt met een beheersbaar, ecologisch onderhoud.

### Openbare Ruimte & Overheidseisen

- Verkoelende groene longen en groene corridors in verstedelijkte gebieden om hittestress tegen te gaan.
- Integratie van duurzaam straatmeubilair, natuurlijke zitbanken, speelprikkels en ontmoetingsplekken die sociale cohesie stimuleren.

## 5. Pagina-per-Pagina Specificaties

### `index.html` (Startpagina)

- **Hero-sectie:** volledige breedte of split-layout met `img/site/hero-tuin.png`. Kop: "Tijdloze buitenruimtes, ontworpen voor het klimaat van morgen." Subtitel over de brug tussen particuliere tuinen en openbare groene longen. Primaire CTA-knop naar `contact.html` ("Plan een kennismaking") en secundaire link naar `diensten.html`.
- **Introductie / Bureau-DNA:** korte krachtige tekst over de symbiose van Flora (natuur) en Artis (architectuur & vakmanschap), geïllustreerd met `img/site/studio-ontwerp.png`.
- **3 Doelgroep- & Expertisekaarten:**
  - **Particuliere Tuinen:** onderhoudsvriendelijke, klimaatrobuuste pareltjes op maat van woning en omgeving.
  - **Openbare Ruimte & Overheden:** verkoelende groene longen, ontharding, wadi's en zitbanken volgens actuele klimaatnormen.
  - **Totaalbegeleiding & Werfopvolging:** van eerste schets, lastenboek en aankoop tot strikte opvolging van aannemers.
- **Uitgelicht Projectblok:** visuele showcase met `img/site/openbaar-park.png` over klimaatadaptatie in de stad.

### `diensten.html` (Aanpak & Diensten)

- **Stappenplan (5 Fasen):** visuele tijdlijn van
  1. Terreinanalyse & Concept
  2. Ontwerp & Beplantingsplan
  3. Lastenboek, Meetstaat & Aankoop
  4. Projectplanning & Aannemersopvolging
  5. Oplevering & Beheeradvies
- **Focusblok Klimaat & Overheid:** duidelijke uitleg over Blue Deal-principes, ontharding, hittestressbestrijding, biodiversiteit en onderhoudsarme beheerplannen.

### `projecten.html` (Realisaties & Visie)

Filterbare (met subtiele vanilla JS tabs: Alles, Particulier, Openbare Ruimte, Bedrijfsomgeving) of overzichtelijke projectgalerij met de 4 beelden uit `img/site/`, voorzien van uitgebreide projectbeschrijvingen (uitdaging, klimaatoplossing, materiaalgebruik en onderhoudsvriendelijkheid).

### `contact.html` (Contact)

Helder contactoverzicht voor zowel particuliere bouwheren als gemeenten, architecten en projectontwikkelaars.

- **Werkgebied:** Heel Vlaanderen & Brussel.
- Directe e-maillink (`mailto:info@floartis.be`) en een clean, statisch contactformulier (voorbereid op Formspree of direct e-mailgebruik, zonder kapotte backend-calls).

## 6. Technische Kwaliteitseisen

- **Geen dode links of ontbrekende assets:** verwijs uitsluitend naar bestanden die in de mappenstructuur hierboven staan.
- **Responsive Design:** mobile-first CSS Grid en Flexbox; perfect leesbaar op smartphone, tablet en desktop.
- **Toegankelijkheid & SEO:** semantische HTML5-tags (`header`, `nav`, `main`, `section`, `article`, `footer`), correcte alt-teksten op alle afbeeldingen, unieke `title` en `meta name="description"` per pagina, en `loading="lazy"` op afbeeldingen onder de vouw.
