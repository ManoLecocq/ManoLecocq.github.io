# Portfolio de Mano Lecocq

Portfolio en ligne : https://manolecocq.github.io

Étudiant en BUT Réseaux & Télécommunications (parcours cybersécurité) à l'IUT de Valence et alternant chez Thales. Le site reprend l'interface de Netflix : générique, profils, rangées de projets avec fiches détaillées, compétences du BUT et parcours en saisons.

## Lancer en local

Aucune installation :

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Modifier le contenu

Tout le contenu est dans `portfolio.config.js` : textes, projets, épisodes, compétences, certifications, parcours. Les images des projets sont dans `assets/projets/`.

## Publication

Chaque push sur `main` est publié automatiquement sur GitHub Pages par `.github/workflows/deploy.yml`.

## Crédits

- Base : template The H Portfolio (Ameer Hamza, licence MIT), entièrement retravaillé.
- Polices : Bebas Neue et Manrope (licence SIL OFL), incluses dans `assets/fonts/`.
