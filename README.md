# Projet Tailwind CSS v4 – Site de restaurant

Projet de groupe réalisé dans le cadre du cours **Tailwind CSS v4** à l'ESGI.

Maquette multi-pages d'un site de restaurant : présentation, carte, réservation et contact. Le nom du restaurant et son type de cuisine restent à définir.

## Technologies

- HTML
- [Tailwind CSS v4](https://tailwindcss.com/) (CLI)
- JavaScript, uniquement pour le bouton de thème clair / sombre
- Prettier + `prettier-plugin-tailwindcss`

## Installation et lancement

Prérequis : [Node.js](https://nodejs.org/) et npm.

```bash
git clone https://github.com/Lenular91/projet-tailwind.git
cd projet-tailwind
npm install
npm run dev
```

Ouvrir ensuite `index.html` dans le navigateur. Garder `npm run dev` lancé pendant le développement : le CSS est régénéré à chaque modification.

## Scripts

| Commande         | Description                                  |
| ---------------- | -------------------------------------------- |
| `npm run dev`    | Génère le CSS et surveille les modifications |
| `npm run build`  | Génère le CSS minifié                        |
| `npm run format` | Formate le code et trie les classes Tailwind |

## Structure du projet

```
├── index.html        # Accueil
├── carte.html        # La carte (à venir)
├── restaurant.html   # Le restaurant (à venir)
├── reservation.html  # Réservation (à venir)
├── contact.html      # Contact / FAQ (à venir)
├── js/
│   └── theme.js      # Bouton de thème clair / sombre
├── src/
│   └── main.css      # Thème, styles de base et composants Tailwind
├── dist/             # CSS généré (non versionné)
└── package.json
```

## Charte graphique

Couleurs définies dans `@theme` (`src/main.css`) :

| Nom         | Valeur    | Utilisation                              |
| ----------- | --------- | ---------------------------------------- |
| `wine`      | `#7a1f2b` | Couleur principale, boutons, titres      |
| `wine-dark` | `#5e1721` | Survol des boutons                       |
| `olive`     | `#556b2f` | Couleur secondaire                       |
| `gold`      | `#d4a24c` | Accents en mode sombre, contour du focus |
| `cream`     | `#faf6ef` | Fond en mode clair                       |

Polices : **Fraunces** pour les titres (`font-display`), **Inter** pour le texte (`font-sans`).

## Composants disponibles

À utiliser sur toutes les pages plutôt que de recopier de longues listes de classes.

| Classe                            | Rôle                                     |
| --------------------------------- | ---------------------------------------- |
| `container-page`                  | Conteneur centré avec marges latérales   |
| `focus-ring`                      | Contour visible au focus clavier         |
| `btn-primary` / `btn-secondary`   | Boutons                                  |
| `card`                            | Carte (fond, bordure, arrondi)           |
| `badge`                           | Petite étiquette                         |
| `eyebrow` / `section-title`       | Sur-titre et titre de section            |
| `nav-link` / `mobile-link`        | Liens du menu (ordinateur / mobile)      |
| `footer-link`                     | Liens du pied de page                    |
| `label` / `input` / `field-error` | Champs de formulaire et message d'erreur |

Une classe utilitaire ajoutée à côté d'un composant le surcharge, par exemple `btn-primary px-4 py-2 text-sm`.

## Règles de l'équipe

- Pas de JavaScript en dehors de `js/theme.js` : les interactions se font en HTML et Tailwind (`<details>`, `peer`, `has-*`, `user-invalid:`…).
- Utiliser uniquement les couleurs du thème et les composants ci-dessus. Pour ajouter un composant dans `main.css`, prévenir le groupe d'abord.
- Chaque page reprend le header et le footer d'`index.html`. Le lien de la page en cours reçoit `aria-current="page"`, dans le menu ordinateur et dans le menu mobile.
- Vérifier sur chaque page le responsive, le mode sombre et la navigation au clavier.
- Lancer `npm run format` avant chaque Pull Request.

## Organisation Git

- `main` : branche stable, on ne pousse jamais directement dessus.
- Une branche par page ou fonctionnalité : `feature/page-carte`, `feature/page-reservation`…
- Des commits réguliers avec des messages clairs.
- Fusion dans `main` par Pull Request, relue par un autre membre.

## Équipe et répartition des tâches

## Équipe et répartition des tâches

| Membre                   | Partie                                                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Antoine BENJAMIN PIERROT | **Socle commun** : thème, composants et utilitaires (`main.css`), header avec menu burger, footer, mode sombre<br>**Page Accueil** |
| Nour-Elhouda EL-BAZ      | **Page La carte** : onglets, filtres, cartes de plats, badges, effets au survol                                                    |
| Alicia NAGULESWARAN      | **Page Réservation** : formulaire complet, validation HTML et Tailwind, page de confirmation                                       |
| Anis ABDAT               | **Page Le restaurant** : histoire, équipe, galerie avec modale<br>**Page Contact / FAQ** : accordéon, formulaire de contact        |

## Notions du cours utilisées

| Notion                                                                                | Où                                   |
| ------------------------------------------------------------------------------------- | ------------------------------------ |
| `@theme`, `@custom-variant`, `@layer base`, `@layer components`, `@utility`, `@apply` | `src/main.css`                       |
| Mode sombre (`dark:`, `localStorage`, préférence système)                             | `js/theme.js`, toutes les pages      |
| Header `sticky`, `backdrop-blur`, menu burger en `<details>` + `group-open:`          | Toutes les pages                     |
| Flexbox, Grid, `col-span`                                                             | Accueil                              |
| Responsive mobile-first, `max-md:`                                                    | Accueil                              |
| Container queries (`@container`, `@xl:`)                                              | Accueil, burgers signature           |
| `hover:`, `focus-visible:`, `active:`, `group-hover:`, `has-*`                        | Accueil                              |
| `before:`, `after:`, `first:`, `last:`, `divide-y`                                    | Accueil (avis, cartes)               |
| `absolute`, `relative`, `fixed`, `z-*`                                                | Accueil (badges, bouton fixe mobile) |
| `motion-reduce:`, `motion-safe:`                                                      | Boutons et cartes                    |
| `aria-current`, `sr-only`, lien d'évitement                                           | Toutes les pages                     |

## Améliorations envisageables

_À compléter en fin de projet._
