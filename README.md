# Onirium

[Français](#onirium-fr) | [English](#onirium-en)
Site web responsive de trois pages pour un musée d'art contemporain fictif, réalisé en HTML, CSS et JavaScript natif. C'est un projet d'apprentissage : j'ai codé mes propres maquettes Figma, en remplaçant tout le contenu par des textes fictifs et des images libres de droits.

## Démo en ligne

[https://rio0512.github.io/museum-site/](https://rio0512.github.io/museum-site/)

## Technologies

- HTML5 (balisage sémantique)
- CSS3 (variables CSS, Grid, Flexbox, scroll snap, media queries), sans framework
- JavaScript natif
- Google Fonts (Roboto)
- Git et GitHub Pages

## Pages et fonctionnalités

- **Accueil** : bandeau d'accroche, carrousel des expositions en cours, exposition à venir, informations pratiques
- **Toutes les expositions** : expositions en cours et passées, avec deux filtres (par date et par artiste) et un bouton de réinitialisation
- **Fiche d'exposition** : informations clés, description défilante, galerie, expositions recommandées
- Carrousel avec boutons précédent et suivant, et balayage tactile natif ; pas de défilement automatique
- Menu burger sur petits écrans, qui se referme au clic sur un lien ou avec la touche Échap
- Couleurs, typographie et boutons définis une seule fois sous forme de variables CSS, d'après la charte graphique des maquettes Figma
- Accessibilité : lien d'évitement, styles de focus visibles, étiquettes ARIA sur le carrousel et le menu, texte alternatif sur chaque image, filtres utilisables au
- Un curseur fantaisie apparaît au survol des œuvres, un simple clin d'œil à l'interdiction de toucher les œuvres et de manger ou boire près d'elles.
- Prettier et ESLint sont configurés pour le formatage et la vérification du code.

## Lancer le projet en local

1. Téléchargez ou clonez le dépôt :
   ```
   git clone https://github.com/Rio0512/museum-site.git
   ```
2. Ouvrez `index.html` dans votre navigateur, ou utilisez l'extension Live Server de VS Code.

Une connexion internet est nécessaire pour charger la police Roboto depuis Google Fonts.

## Structure du projet

```
museum-site/
├── index.html
├── expositions.html
├── fiche.html
├── css/style.css
├── js/main.js
├── img/
└── README.md
```

## Modifier le carrousel

Si vous ajoutez ou retirez une carte, pensez à mettre à jour l'attribut `aria-label` de chaque carte : la numérotation « 1 sur 3 » est écrite dans le HTML. Par exemple, avec une carte de plus, les cartes deviennent « 1 sur 4 », « 2 sur 4 », « 3 sur 4 » et « 4 sur 4 ».

## Remarques et limites

- Tout est fictif : le nom du musée, les expositions, les artistes, les dates, l'adresse, le numéro de téléphone, l'e-mail et les partenaires. Les textes sont du lorem ipsum ou inventés.
- Seules trois pages sont réalisées. Les maquettes en montrent d'autres (comme un agenda) qui ne font pas partie de ce projet.
- Tous les boutons « Voir la fiche » mènent à la même fiche statique.
- La version mobile suit la maquette de la page d'accueil ; les deux autres pages utilisent une simple disposition en une colonne.
- Certaines images sont réutilisées dans plusieurs sections.
- Les filtres se réinitialisent quand on suit un lien du menu vers une section de la page des expositions.

## Crédits des images

Photos libres de droits provenant d'Unsplash :

- `hero.webp` : photo de Soraya Silvestri sur Unsplash ([\[lien direct\]](https://unsplash.com/@sorayaziziartist?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-1.webp` : photo de David Foodphototasty sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-black-and-white-photo-of-a-wall-3zAwsmmg3Yo))
- `expo-2.webp` : photo de Jean-Philippe Delberghe sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-close-up-of-a-white-wall-with-wavy-lines-75xPHEQBmvA))
- `expo-3.webp` : photo de Logan Voss sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-black-and-yellow-picture-of-a-cats-head-J3FHugWy6bo?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-3.webp` : photo de Rick Rothenberg sur Unsplash ([\[lien direct\]](https://unsplash.com/@rick_rothenberg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-4.webp` : photo de Josep Martins sur Unsplash ([\[lien direc\]](https://unsplash.com/photos/white-and-purple-abstract-painting-l3-erg8nPRU))
- `expo-5.webp` : photo de Steve A Johnson sur Unsplash ([\[Lien direct\]](https://unsplash.com/photos/abstract-white-swirling-brushstrokes-E7267qjDSNk?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-6.webp` : photo de Steve A Johnson sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/white-and-black-abstract-painting-jPT1hVOhqb0?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-7.webp` : photo de Marija Zaric sur Unsplash ([\[lien direct\]](https://unsplash.com/@simplicity))
- `expo-8.webp` : photo de Nathan Dumlao sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-painting-of-an-orange-sun-in-the-middle-of-a-body-of-water-WDjNsJWIxVE?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyTexth&utm_medium=referral&utm_content=creditCopyText))

## Auteure

Marion Serange

<a id="onirium-en"></a>

# Onirium

A responsive three-page website for a fictional contemporary art museum, built with HTML, CSS and vanilla JavaScript. It is a learning project: I coded my own Figma mock-ups, with all content replaced by fictional text and royalty-free images. The site itself is written in French.

## Live demo

[https://rio0512.github.io/museum-site/](https://rio0512.github.io/museum-site/)

## Technologies

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox, scroll snap, media queries), no framework
- JavaScript (vanilla)
- Google Fonts (Roboto)
- Git and GitHub Pages

## Pages and features

- **Home**: hero banner, carousel of current exhibitions, upcoming exhibition, practical information
- **All exhibitions**: current and past exhibitions, with two filters (by date and by artist) and a button to reset them
- **Exhibition sheet**: key information, scrollable description, gallery, recommended exhibitions
- Carousel with previous/next buttons and native swipe on touch screens; no automatic scrolling
- Burger menu on small screens, closed with a click on a link or the Escape key
- Design tokens (colors, typography, buttons) defined once as CSS variables, following the brand board of the Figma mock-ups
- Accessibility: skip link, visible focus styles, ARIA labels on the carousel and the menu, alt text on every image, keyboard-friendly filters
- A playful cursor appears when hovering over the artworks—a simple nod to the rules against touching them or eating and drinking nearby.
- Prettier and ESLint are configured for code formatting and linting.

## Run locally

1. Download or clone the repository:
   ```
   git clone https://github.com/Rio0512/museum-site.git
   ```
2. Open `index.html` in your browser, or use the Live Server extension in VS Code.

An internet connection is needed to load the Roboto font from Google Fonts.

## Project structure

```
museum-site/
├── index.html
├── expositions.html
├── fiche.html
├── css/style.css
├── js/main.js
├── img/
└── README.md
```

## Modifying the carousel

If you add or remove a card, remember to update the attribute on each card: the numbering “1 of 3” is hard-coded in the HTML. For example, with one additional card, the cards become “1 of 4,” “2 of 4,” “3 of 4,” and “4 of 4.” Likewise.

## Notes and limitations

- Everything is fictional: the museum name, exhibitions, artists, dates, address, phone number, e-mail and partners. The text is lorem ipsum or invented.
- Only three pages are built. The mock-ups also show other pages (such as an agenda) that are not part of this project.
- All "Voir la fiche" buttons lead to the same static exhibition sheet.
- The mobile layout follows the home page mock-up; the other two pages use a simple single-column layout.
- Some images are reused across sections.
- Filters reset when you follow a menu link to a section of the exhibitions page.

## Image credits

Royalty-free photos from Unsplash:

- `hero.webp` : photo de Soraya Silvestri sur Unsplash ([\[lien direct\]](https://unsplash.com/@sorayaziziartist?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-1.webp` : photo de David Foodphototasty sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-black-and-white-photo-of-a-wall-3zAwsmmg3Yo))
- `expo-2.webp` : photo de Jean-Philippe Delberghe sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-close-up-of-a-white-wall-with-wavy-lines-75xPHEQBmvA))
- `expo-3.webp` : photo de Logan Voss sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-black-and-yellow-picture-of-a-cats-head-J3FHugWy6bo?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-3.webp` : photo de Rick Rothenberg sur Unsplash ([\[lien direct\]](https://unsplash.com/@rick_rothenberg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-4.webp` : photo de Josep Martins sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/white-and-purple-abstract-painting-l3-erg8nPRU))
- `expo-5.webp` : photo de Steve A Johnson sur Unsplash ([\[Lien direct\]](https://unsplash.com/photos/abstract-white-swirling-brushstrokes-E7267qjDSNk?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-6.webp` : photo de Steve A Johnson sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/white-and-black-abstract-painting-jPT1hVOhqb0?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText))
- `expo-7.webp` : photo de Marija Zaric sur Unsplash ([\[lien direct\]](https://unsplash.com/@simplicity))
- `expo-8.webp` : photo de Nathan Dumlao sur Unsplash ([\[lien direct\]](https://unsplash.com/photos/a-painting-of-an-orange-sun-in-the-middle-of-a-body-of-water-WDjNsJWIxVE?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyTexth&utm_medium=referral&utm_content=creditCopyText))

## Author

Marion Serange
