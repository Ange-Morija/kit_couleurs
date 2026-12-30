<div align="center">

# Kit palettes web

**20 palettes de couleurs pour un site web, montrées en situation et vérifiées en contraste.**

[**Ouvrir le site**](https://ange-morija.github.io/kit_couleurs/) · [Guide 60-30-10](https://ange-morija.github.io/kit_couleurs/guide.html) · [palettes.css](palettes.css) · [palettes.json](palettes.json)

[![Vérifier le kit](https://github.com/Ange-Morija/kit_couleurs/actions/workflows/verifier.yml/badge.svg)](https://github.com/Ange-Morija/kit_couleurs/actions/workflows/verifier.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-101217)](LICENSE)

![Le catalogue du Kit palettes web](docs/apercu.png)

</div>

## Utiliser une palette

Depuis le site, ouvrir une fiche et copier le code en CSS, Tailwind ou JSON.

Ou charger toutes les palettes d'un coup avec `palettes.css` :

```html
<link rel="stylesheet" href="palettes.css">
<body class="palette-aubergine">
```

```css
body   { background: var(--fond); color: var(--texte); }
button { background: var(--bouton); color: var(--bouton-texte); }
```

| Variable | Rôle | Part |
| --- | --- | --- |
| `--fond` | arrière-plan | 60 % |
| `--texte` | titres, texte, structure | 30 % |
| `--accent` | décoration, mise en avant | 10 % avec le bouton |
| `--bouton` | action principale | |
| `--bouton-texte` | libellé du bouton, au moins 4,5:1 | |

## Organisation

```
index.html            catalogue et fiches palettes
guide.html            règle 60-30-10, checklist, duos, outils
404.html
assets/               styles, scripts, polices, images
data/palettes.json    source unique des palettes
scripts/build.py      génère et vérifie les fichiers ci-dessous
palettes.css          généré
palettes.json         généré
```

Site statique sans dépendance, publié avec GitHub Pages. Pour ajouter une palette, voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Crédits

Les palettes ont été repérées sur Facebook et Instagram ; chaque fiche renvoie à sa publication d'origine, et les textes adaptés pour le contraste sont signalés. Code sous [licence MIT](LICENSE). Polices Schibsted Grotesk et IBM Plex Mono sous licence [OFL](assets/fonts).
