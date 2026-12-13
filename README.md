<div align="center">

<img src="assets/favicon.svg" alt="Logo Le Pâté de crabe" width="96" height="96">

# Le Pâté de crabe

**Maquette multi-pages d'un restaurant de burgers faits maison, réalisée avec Tailwind CSS v4.**

![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8)
![HTML](https://img.shields.io/badge/HTML-sans_framework-e34f26)
![JavaScript](https://img.shields.io/badge/JavaScript-thème_uniquement-f7df1e)
![ESGI](https://img.shields.io/badge/ESGI-projet_de_groupe-7a1f2b)

<img src="docs/images/accueil.png" alt="Page d'accueil du Pâté de crabe" width="900">

</div>

Projet de groupe réalisé dans le cadre du cours **Tailwind CSS v4** à l'ESGI.
Le site présente **Le Pâté de crabe**, un restaurant de burgers à Paris : la carte, le lieu,
la réservation en ligne et le contact. Il est responsive, utilisable au
clavier et propose un thème clair et un thème sombre.

Tout le site est fait en HTML et Tailwind. Le seul JavaScript sert au bouton
de changement de thème : onglets, filtres, menu mobile, galerie et
validation des formulaires fonctionnent sans script.

## Pages

| Page                                  | Contenu                                                                                                                         |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Accueil** (`index.html`)            | Présentation, points forts, burgers signature, avis clients, appel à réserver.                                                  |
| **La carte** (`carte.html`)           | Burgers, accompagnements, desserts et boissons, avec onglets par catégorie et filtres végétarien / épicé.                       |
| **Le restaurant** (`restaurant.html`) | Histoire, chiffres clés et galerie photo qui s'agrandit au clic.                                                                |
| **Contact / FAQ** (`contact.html`)    | Coordonnées, formulaire de contact avec validation, plan d'accès et questions fréquentes.                                       |
| **Réservation** (`reservation.html`)  | Formulaire en trois parties (coordonnées, table, précisions) avec créneaux et emplacement à choisir, puis page de confirmation. |

<div align="center">
<img src="docs/images/carte.png" alt="La carte avec les onglets par catégorie et les filtres" width="900">
</div>

## Thème sombre et mobile

Le site suit le thème de l'appareil, et un bouton dans le header permet de
changer de thème. Le choix est mémorisé.

<div align="center">
<img src="docs/images/accueil-mobile.png" alt="Page d'accueil sur mobile, en thème clair et en thème sombre" width="500">
</div>

## Installation

Prérequis : [Node.js](https://nodejs.org/) et npm.

```bash
git clone https://github.com/Lenular91/projet-tailwind.git
cd projet-tailwind
npm install
npm run dev
```

Ouvrir ensuite `index.html` dans le navigateur. Laisser `npm run dev` lancé
pendant le développement : le CSS est régénéré à chaque modification.

| Commande         | Description                                             |
| ---------------- | ------------------------------------------------------- |
| `npm run dev`    | Génère le CSS et surveille les modifications            |
| `npm run build`  | Génère le CSS minifié                                   |
| `npm run format` | Formate le code et trie les classes Tailwind (Prettier) |

## Structure du projet

```
├── index.html          Accueil
├── carte.html          La carte
├── restaurant.html     Le restaurant
├── contact.html        Contact / FAQ
├── reservation.html    Réservation
├── confirmation.html   Confirmation après l'envoi de la réservation
├── assets/             Logo, favicon et images du site (img/)
├── docs/images/        Captures d'écran du README
├── js/theme.js         Bouton de thème clair / sombre
├── src/main.css        Thème, styles de base, composants et utilitaires
└── dist/               CSS généré (non versionné)
```

## Charte graphique

Les couleurs sont définies dans `@theme` (`src/main.css`).

| Nom         | Valeur    | Utilisation                              |
| ----------- | --------- | ---------------------------------------- |
| `wine`      | `#7a1f2b` | Couleur principale, boutons, titres      |
| `wine-dark` | `#5e1721` | Survol des boutons                       |
| `olive`     | `#556b2f` | Couleur secondaire, badges               |
| `gold`      | `#d4a24c` | Accents en mode sombre, contour du focus |
| `cream`     | `#faf6ef` | Fond en mode clair                       |

Polices : **Fraunces** pour les titres (`font-display`) et **Inter** pour le
texte (`font-sans`).

## Composants

Classes communes à toutes les pages, définies avec `@layer components` et
`@utility` dans `src/main.css`.

| Classe                                   | Rôle                                     |
| ---------------------------------------- | ---------------------------------------- |
| `container-page`                         | Conteneur centré avec marges latérales   |
| `focus-ring`                             | Contour visible au focus clavier         |
| `btn`, `btn-primary`, `btn-secondary`    | Boutons                                  |
| `card`                                   | Carte (fond, bordure, arrondi)           |
| `badge`                                  | Petite étiquette                         |
| `eyebrow`, `section-title`               | Sur-titre et titre de section            |
| `nav-link`, `mobile-link`, `footer-link` | Liens du menu et du pied de page         |
| `label`, `input`, `field-error`          | Champs de formulaire et message d'erreur |

Une classe utilitaire ajoutée à côté d'un composant le surcharge, par exemple
`btn-primary px-4 py-2 text-sm`.

## Notions du cours utilisées

| Notion                                                                                                 | Où                                                                |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `@theme`, `@custom-variant`, `@layer base`, `@layer components`, `@utility`, `@apply`                  | `src/main.css`                                                    |
| Mode sombre : `dark:`, préférence système, choix mémorisé (`localStorage`)                             | Toutes les pages                                                  |
| Header `sticky` avec `backdrop-blur`, menu mobile en `<details>` + `group-open:`                       | Toutes les pages                                                  |
| Flexbox, Grid, `col-span`, `row-span`, `auto-rows`                                                     | Accueil, Le restaurant (galerie)                                  |
| Responsive mobile-first, `max-md:`                                                                     | Toutes les pages                                                  |
| Container queries (`@container`, `@xl:`)                                                               | Accueil (burgers signature)                                       |
| `hover:`, `focus-visible:`, `active:`, `disabled`, `has-[:disabled]`                                   | Boutons, liens, cartes, créneaux complets (Réservation)           |
| `group-hover:`, `group-has-*`, groupes nommés (`group/menu`)                                           | Accueil, La carte (onglets et filtres)                            |
| `peer`, `peer-checked:`, `has-[:checked]`, `peer-target:`                                              | La carte, Réservation (créneaux, emplacement, allergies), Contact |
| `before:`, `after:`, `first:`, `last:`, `divide-y`                                                     | Accueil (avis, cartes cliquables), Contact (FAQ)                  |
| `absolute`, `relative`, `fixed`, `z-*`, `overflow-hidden`                                              | Badges, bouton « Réserver » fixe sur mobile                       |
| Galerie en `popover` natif, `backdrop:`, `starting:`                                                   | Le restaurant                                                     |
| Validation de formulaire : `required`, `pattern`, `min` / `max`, `user-invalid:`, `peer-user-invalid:` | Réservation, Contact                                              |
| FAQ en accordéon avec `<details name>` (une seule question ouverte)                                    | Contact                                                           |
| `motion-reduce:`, `motion-safe:`                                                                       | Animations des boutons et des cartes                              |
| `aria-current`, `sr-only`, `aria-describedby`, lien « Aller au contenu »                               | Toutes les pages                                                  |

## Organisation Git

- `main` est la branche stable : on n'y pousse jamais directement.
- Une branche par page ou fonctionnalité : `feature/page-carte`, `feature/page-reservation`…
- Des commits réguliers avec des messages clairs.
- Fusion dans `main` par Pull Request, relue par un autre membre.

## Équipe

| Membre                   | Partie                                                                        |
| ------------------------ | ----------------------------------------------------------------------------- |
| Antoine BENJAMIN PIERROT | Socle commun (thème, composants, header, footer, mode sombre) et page Accueil |
| Nour-Elhouda EL-BAZ      | Page La carte                                                                 |
| Alicia NAGULESWARAN      | Page Réservation et page de confirmation                                      |
| Anis ABDAT               | Pages Le restaurant et Contact / FAQ                                          |

Le README, le rapport et le diaporama sont rédigés ensemble, chacun pour la
partie qu'il a développée.

## Améliorations envisageables

- Envoyer réellement les formulaires de contact et de réservation (back-end ou service d'envoi).
- Afficher les créneaux de réservation encore disponibles.
- Permettre de commander en ligne, en livraison ou à emporter.
- Générer le header et le footer une seule fois au lieu de les recopier dans chaque page.
- Proposer le site en anglais.

---

Projet étudiant ESGI, 2026.
