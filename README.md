# Kit palettes web

20 palettes de couleurs prêtes pour un site web, avec rôles **60 / 30 / 10**, contrastes WCAG vérifiés et variables CSS copiables.

**Site en ligne : https://ange-morija.github.io/kit_couleurs/** (GitHub Pages, déployé automatiquement à chaque push sur `main`).

## Contenu

- `index.html` — page de démonstration autonome : aperçus de site pour chaque palette, codes hex copiables au toucher, jauges de contraste et bouton « Copier les variables CSS ».
- `palettes.css` — variables CSS par palette (`.palette-patate-douce`, `.palette-balancia`, …).
- `palettes.json` — les mêmes données en JSON : couleurs, rôles, contrastes, notes et sources.
- `favicon.svg`, `og-image.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml` — icône, image de partage et fichiers standards du site.

Le site est responsive (mobile d'abord, testé de 320 à 1440 px, aucun débordement horizontal), accessible (HTML sémantique, focus visibles, cibles tactiles ≥ 44 px, `prefers-reduced-motion`, thème clair/sombre) et sans framework : un seul fichier HTML, polices en `display=swap`.

Navigation et repères : barre de navigation fixe avec liens d'ancre vers les sections (Légumes, Inspirations, Outils, Conseils, Deux couleurs + accent), section active repérée au scroll, menu mobile, barre de progression de lecture et retour en haut. Recherche de palette par nom ou code hex (raccourci `/`), filtres par ambiance (fond clair/sombre, tons chauds/froids) avec compteur de résultats, lien direct partageable par palette (bouton `#` sur chaque carte, copie l'URL), bascule thème clair/sombre mémorisée localement en plus de `prefers-color-scheme`, et pied de page complet (sections, repo, données, sources, date de mise à jour).

Refonte visuelle du 30 décembre 2026, dans l'esprit des templates de site Canva (inspiration de direction, code et formes originaux, aucun asset copié) : hero dégradé vif violet/orange/vert tiré des palettes du kit avec formes organiques décoratives, très grande typographie display (Archivo Black), badge « sticker » incliné, boutons pilule épais, cartes palettes chunky à coins très arrondis et ombres franches colorées, sections aux fonds colorés alternés, chips et recherche en pilules épaisses. Contenu, palettes, hex, contrastes et fonctionnalités inchangés ; contrastes du nouveau chrome calculés (texte du hero ≥ 5,69:1 sur chaque arrêt du dégradé), thème sombre et `prefers-reduced-motion` conservés.

## La règle 60 – 30 – 10

- **60 % fond** : la couleur la plus claire, partout, pour que le site respire.
- **30 % structure** : la couleur la plus foncée pour les titres, les textes et le pied de page.
- **10 % accent** : la couleur la plus vive uniquement pour les boutons à cliquer, jamais pour de longs textes.

## Le piège à éviter

Sur les boutons vifs (orange, jaune, menthe), le texte blanc est souvent illisible. Chaque palette ci-dessous inclut un `--bouton-texte` choisi pour passer le repère **4,5:1** minimum pour un texte normal.

## Les palettes

### Patate douce
*Chaleureux, gourmand, parfait pour convertir*

- Fond `#F9E4C8` · Texte `#8B3A2B` · Accent `#4E8A3C` · Bouton `#F28C28` · Texte du bouton `#2B1608`
- Contrastes : texte sur fond **6,19:1** · texte du bouton sur bouton **7,01:1**
- Note : Texte blanc sur le bouton orange : 2,45:1, à éviter.
- Source : https://facebook.com/reel/4551056421889359/

### Aubergine
*Premium, élégant, confiance*

- Fond `#F2EBD3` · Texte `#3D1F4E` · Accent `#4A7C3A` · Bouton `#6C3A7A` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **11,7:1** · texte du bouton sur bouton **8,32:1**
- Source : https://facebook.com/reel/4551056421889359/

### Brocoli
*Frais, naturel, santé*

- Fond `#DDEFD3` · Texte `#1E4D2B` · Accent `#9ACD7A` · Bouton `#2F6F3E` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **8,07:1** · texte du bouton sur bouton **6,06:1**
- Note : L'accent vert tendre est décoratif seulement, jamais pour du texte.
- Source : https://facebook.com/reel/4551056421889359/

### Courgette
*Léger, moderne, lumineux*

- Fond `#F1F7E8` · Texte `#2D6A4F` · Accent `#B7E4C7` · Bouton `#F4A300` · Texte du bouton `#0F2E1F`
- Contrastes : texte sur fond **5,85:1** · texte du bouton sur bouton **7,05:1**
- Note : Texte blanc sur le bouton jaune : 2,08:1, à éviter. L'accent est décoratif seulement.
- Source : https://facebook.com/reel/4551056421889359/

### Balancia
*Tech / startup, sérieux et frais*

- Fond `#FFFFFF` · Texte `#0B1640` · Accent `#30DC97` · Bouton `#30DC97` · Texte du bouton `#0B1640`
- Contrastes : texte sur fond **17,46:1** · texte du bouton sur bouton **9,82:1**
- Note : Texte blanc sur la menthe : 1,78:1, à éviter.
- Source : https://www.facebook.com/reel/1465972472405244/

### Vidal
*Élégant, vin / haut de gamme*

- Fond `#F3EBDD` · Texte `#5C142B` · Accent `#6B7A2E` · Bouton `#6B7A2E` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **11,16:1** · texte du bouton sur bouton **4,72:1**
- Source : https://www.facebook.com/reel/1127967489877340/

### Aurore
*Santé / confiance*

- Fond `#FFFFFF` · Texte `#0F4C75` · Accent `#CFE6F5` · Bouton `#0F4C75` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **9,09:1** · texte du bouton sur bouton **9,09:1**
- Note : L'accent bleu ciel est décoratif / fonds de sections, pas pour du texte.
- Source : https://www.facebook.com/reel/1465972472405244/

### Sable doré
*Terreux premium*

- Fond `#F8EBD5` · Texte `#2D3526` · Accent `#C8872B` · Bouton `#4D3328` · Texte du bouton `#F8EBD5`
- Contrastes : texte sur fond **10,82:1** · texte du bouton sur bouton **9,8:1**
- Note : Couleur bonus de la source : sable doré #E0B96E. L'ambre en bouton avec texte foncé ne donne que 4,22:1, donc le bouton principal reste brun et l'ambre sert d'accent.
- Source : https://www.facebook.com/permalink.php?story_fbid=pfbid0R7QqAzJLWJ7M8VQ45maquLFHZy4kxyJKsKDsHbNDfX8h9Tdrcv4TrF69TDQj5rikl&id=61589491050574

### Ciel & cacao
*Frais et doux*

- Fond `#F7ECE6` · Texte `#462E25` · Accent `#6089C9` · Bouton `#462E25` · Texte du bouton `#F7ECE6`
- Contrastes : texte sur fond **10,78:1** · texte du bouton sur bouton **10,78:1**
- Note : Ni blanc (3,55:1) ni cacao (3,53:1) ne passent 4,5:1 sur le bleu ciel : bleu ciel en accent décoratif / grands éléments seulement.
- Source : https://www.instagram.com/reel/DguikhAMiXk/

### Forêt nature
*Inspirée nature, esprit proche des palettes légumes*

- Fond `#D8C7B0` · Texte `#2A4937` · Accent `#99986A` · Bouton `#B2501F` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **6,04:1** · texte du bouton sur bouton **5,17:1**
- Note : Couleur bonus de la source : marron #540A00.
- Source : https://www.instagram.com/p/Ddj3jBSHA6I/

### Oignon rouge
*Doux et raffiné, pourpre et blanc rosé*

- Fond `#F7E6EE` · Texte `#7B2D5B` · Accent `#C08497` · Bouton `#7B2D5B` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **7,39:1** · texte du bouton sur bouton **8,87:1**
- Note : Couleurs source : pourpre #7B2D5B, mauve #C08497, blanc rosé #F7E6EE, brun racine #8C6A4F (4,08:1 sur fond, titres seulement). Texte blanc sur mauve : 3,00:1, à éviter.
- Source : https://facebook.com/reel/1167497509539931/

### Carotte
*Énergique et gourmand, orange et vert fanes*

- Fond `#FFB070` · Texte `#543D2C` · Accent `#3E8E3E` · Bouton `#F57C1F` · Texte du bouton `#2E1603`
- Contrastes : texte sur fond **5,62:1** · texte du bouton sur bouton **6,32:1**
- Note : Couleurs source : orange #F57C1F, abricot #FFB070, vert fanes #3E8E3E, terre #6B4F3A. Texte terre source sur abricot : 4,17:1, insuffisant ; texte adapté #543D2C (terre foncée). Texte blanc sur orange : 2,70:1, à éviter.
- Source : https://facebook.com/reel/1167497509539931/

### Potiron
*Chaleureux et automnal, orange et crème*

- Fond `#F3E7C9` · Texte `#46611F` · Accent `#F6B042` · Bouton `#E86A17` · Texte du bouton `#2E1503`
- Contrastes : texte sur fond **5,71:1** · texte du bouton sur bouton **5,31:1**
- Note : Couleurs source : orange potiron #E86A17, jaune chair #F6B042, crème graines #F3E7C9, vert tige #5A7D2A. Vert source sur crème : 3,88:1, insuffisant ; texte adapté #46611F (vert foncé). Texte blanc sur orange : 3,23:1, à éviter.
- Source : https://facebook.com/reel/1167497509539931/

### Maïs
*Solaire et lumineux, jaune et crème*

- Fond `#FFF4C2` · Texte `#3F612E` · Accent `#6A994E` · Bouton `#F9C80E` · Texte du bouton `#2E2403`
- Contrastes : texte sur fond **6,41:1** · texte du bouton sur bouton **9,71:1**
- Note : Couleurs source : jaune maïs #F9C80E, crème #FFF4C2, paille #C9A66B, vert feuilles #6A994E. Vert source sur crème : 3,02:1, insuffisant ; texte adapté #3F612E (vert foncé), vert source gardé en accent. Texte blanc sur jaune : 1,58:1, à éviter.
- Source : https://facebook.com/reel/1167497509539931/

### Veltro espresso
*Éditorial et calme, crème et vert sapin, accent tomate*

- Fond `#EEE2CB` · Texte `#1B4532` · Accent `#EE4129` · Bouton `#EE4129` · Texte du bouton `#2B0D08`
- Contrastes : texte sur fond **8,42:1** · texte du bouton sur bouton **4,66:1**
- Note : Source GoExpoose (60-30-10) : crème #EEE2CB, vert sapin #1B4532, rouge tomate #EE4129. Texte blanc sur tomate : 3,87:1, insuffisant ; texte du bouton adapté #2B0D08.
- Source : https://www.facebook.com/reel/1693767308779380/

### Aether nuit
*Thème sombre, prune et soie titane, accent ambre*

- Fond `#2B1C33` · Texte `#D9D3CC` · Accent `#FF8C12` · Bouton `#FF8C12` · Texte du bouton `#1C1005`
- Contrastes : texte sur fond **10,74:1** · texte du bouton sur bouton **8,01:1**
- Note : Source GoExpoose (60-30-10, thème sombre) : prune éclipse #2B1C33 en fond, soie titane #D9D3CC en texte, ambre #FF8C12 en accent. Texte blanc sur ambre : 2,33:1, à éviter.
- Source : https://www.facebook.com/reel/1693767308779380/

### Kinetix volt
*Sportif et électrique, lavande et indigo, accent volt*

- Fond `#8E7FE3` · Texte `#1E1830` · Accent `#C6FF24` · Bouton `#C6FF24` · Texte du bouton `#1E1830`
- Contrastes : texte sur fond **5,12:1** · texte du bouton sur bouton **14,43:1**
- Note : Source GoExpoose (60-30-10) : lavande électrique #8E7FE3, indigo nuit #1E1830, vert volt #C6FF24. Texte blanc sur volt : 1,18:1, à éviter ; l'indigo donne 14,43:1.
- Source : https://www.facebook.com/reel/1693767308779380/

### Polar racing
*Léger comme l’air, blanc polaire et bleu glacier, accent rouge racing*

- Fond `#F1F3F4` · Texte `#16324A` · Accent `#9CC6E0` · Bouton `#E4002B` · Texte du bouton `#FFFFFF`
- Contrastes : texte sur fond **11,87:1** · texte du bouton sur bouton **4,85:1**
- Note : Source GoExpoose (60-30-10) : blanc polaire #F1F3F4, bleu glacier #9CC6E0, rouge racing #E4002B. Le glacier ne passe pas en texte (1,63:1 sur fond) : texte adapté #16324A (glacier foncé), glacier gardé en accent décoratif.
- Source : https://www.facebook.com/reel/1674630197338761/

### Désert signal
*Rude et tout-terrain, sable et olive, accent jaune signal*

- Fond `#D8C3A0` · Texte `#45482C` · Accent `#5B5E3C` · Bouton `#FFD21F` · Texte du bouton `#2E2403`
- Contrastes : texte sur fond **5,52:1** · texte du bouton sur bouton **10,58:1**
- Note : Source GoExpoose (60-30-10) : sable désert #D8C3A0, vert olive #5B5E3C, jaune signal #FFD21F. Olive source sur sable : 3,93:1, insuffisant ; texte adapté #45482C (olive foncé), olive source gardé en accent. Texte blanc sur jaune : 1,45:1, à éviter.
- Source : https://www.facebook.com/reel/1674630197338761/

### Tempête sécurité
*Ferme et technique, gris tempête et noir mat, accent orange sécurité*

- Fond `#5A6068` · Texte `#FFFFFF` · Accent `#FF5F00` · Bouton `#FF5F00` · Texte du bouton `#1C1D20`
- Contrastes : texte sur fond **6,35:1** · texte du bouton sur bouton **5,53:1**
- Note : Source GoExpoose (60-30-10) : gris tempête #5A6068 en fond, noir mat #1C1D20, orange sécurité #FF5F00. Noir sur gris : 2,65:1, insuffisant en texte ; texte adapté blanc, noir mat gardé pour le texte du bouton. Texte blanc sur orange : 3,05:1, à éviter.
- Source : https://www.facebook.com/reel/1674630197338761/

## Utilisation rapide

```html
<link rel="stylesheet" href="palettes.css">
<body class="palette-patate-douce">
```

```css
body { background: var(--fond); color: var(--texte); }
.bouton { background: var(--bouton); color: var(--bouton-texte); }
```

Ou ouvrir `index.html` dans un navigateur et copier le bloc `:root` de la palette choisie.

## Outils repérés sur Facebook & Instagram

- **realtimecolors.com** — tester une palette en vrai sur une maquette de site. Source : https://www.facebook.com/reel/2966874903649703/
- **Khroma.co** — générer des duos de couleurs à partir de couleurs qu'on aime, alternative à Color Hunt et Coolors. Source : https://www.facebook.com/reel/907998322346205/

## Conseils design web — Melvin Prre

Dans son reel du 27 décembre 2026, Melvin Prre liste 12 signes qu'un site « beau mais qui ne vend pas » fait fuir le visiteur. La même liste, inversée en checklist à cocher sur sa page :

1. **Titre ciblé** — le titre dit clairement à qui tu t'adresses, pas un titre vague.
2. **Cartes de fonctionnalités différenciées** — pas 3 ou 4 cartes copiées-collées de tes concurrents.
3. **Sections pleines** — pas de section à moitié vide qui ne prouve rien.
4. **Animations maîtrisées** — pas d'animations qui partent dans tous les sens.
5. **Couleurs avec une direction artistique** — pas de couleurs fades sans intention (c'est là que les palettes de ce kit servent).
6. **Icônes originales** — pas les icônes déjà vues sur mille sites.
7. **Textes concrets** — pas de phrases bateau du type « propulser votre croissance ».
8. **Témoignages crédibles** — avec photo et prénom, pas des témoignages qui sonnent faux.
9. **Tableau d'offre lisible** — pas un tableau qui donne mal à la tête.
10. **Démonstration du produit** — montrer le produit en action, pas seulement le décrire.
11. **Client détaillé** — au moins un cas client raconté en détail.
12. **Site rapide et fonctionnel** — pas un site cassé ou beaucoup trop lent.

Source : Melvin Prre, https://www.facebook.com/reel/2126750147981233/ — checklist inversée à partir de sa liste de signes, sans ajout.

## Deux couleurs + un accent

Plusieurs reels envoyés par Ange le 30 décembre 2026 convergent sur le même principe, complémentaire du 60-30-10 : deux couleurs de base sobres posent l'ambiance, une troisième couleur d'accent vive arrête le regard et rend la marque mémorable. Combinaisons citées (noms de couleurs seulement, sans codes hex dans les sources) :

- **Paysagisme** : vert + grès, accents vert citron ; **extensions de maison** : anthracite + crème, touche d'orange ; **détailling auto** : bleu marine + argent, un peu de violet ; **Pilates** : bordeaux + blanc chaud, rose vif (Ben Knell).
- **Tech** : bleu nuit + bleu glace + bleu électrique, accent chartreuse ; **café** : brun caramel + lait d'avoine + rose fraise, accent olive ; **avocats** : sarcelle profond + bleu ardoise + pierre, accent orange brûlé ; **skincare** : terracotta + nude + doré, accent crème (A.Song Studio).
- Rose + crème vanille, touche émeraude ; lin doux + bleu marine, rose bonbon ; bleu nuit + bleu glacier, rouge racing (Lena Loves ecom).
- Rose + noir, accent vert = rétro ; bleu + bleu marine, accent rouge = esprit olympique ; bleu + marron, accent caramel = gourmand (Mertifact).
- Sarcelle profond + sable, accent orange coucher de soleil ; graphite + argent, accent violet électrique ; bleu marine + glace, accent jaune néon (SmartDuke Technologies).

Sources : https://www.facebook.com/reel/1169389812268631/ · https://www.facebook.com/reel/28750945154562459/ · https://www.facebook.com/reel/2674135593026875/ · https://www.facebook.com/reel/1548538217338836/ · https://www.facebook.com/reel/1567270841907480/

## Origine

Les 4 premières palettes (Patate douce, Aubergine, Brocoli, Courgette) viennent d'une vidéo d'Inès Mertens sur les palettes inspirées des légumes. Les 6 suivantes ont été repérées ensuite sur Facebook et Instagram. Les palettes 11 à 14 (Oignon rouge, Carotte, Potiron, Maïs) viennent d'une seconde vidéo d'Inès Mertens du 20 décembre 2026. Les 6 dernières (Veltro espresso, Aether nuit, Kinetix volt, Polar racing, Désert signal, Tempête sécurité) viennent de deux reels GoExpoose en 60-30-10 ajoutés le 30 décembre 2026, avec leurs codes hex d'origine. Toutes sont adaptées en rôles web avec contrastes vérifiés ; quand une couleur source ne passe pas 4,5:1 en texte, la note indique la couleur adaptée.
