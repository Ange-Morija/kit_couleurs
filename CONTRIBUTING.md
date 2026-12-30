# Ajouter ou corriger une palette

Tout se passe dans [`data/palettes.json`](data/palettes.json). Les autres fichiers de couleurs sont générés.

1. Ajouter une entrée avec les champs suivants :

   | Champ | Contenu |
   | --- | --- |
   | `id` | minuscules, chiffres et tirets ; sert d'adresse (`#mon-id`) |
   | `name`, `mood`, `description` | textes affichés |
   | `collection` | `legumes` ou `inspirations` |
   | `colors` | `fond`, `texte`, `accent`, `bouton`, `bouton-texte` en `#RRGGBB` |
   | `contrast` | `texte_sur_fond` et `bouton_texte_sur_bouton`, à 2 décimales |
   | `source`, `sourceName` | lien et auteur de la publication d'origine |
   | `extras`, `note` | facultatifs |

2. Générer puis vérifier :

   ```bash
   python3 scripts/build.py
   ```

   ```bash
   python3 scripts/build.py --check
   ```

La vérification refuse tout texte sous **4,5:1**. GitHub la relance à chaque push.

## Voir le site en local

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.
