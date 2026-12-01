---
name: Undercover Party
description: "Un jeu de déduction sur téléphone partagé, dans l’esprit d’un jeu de table imprimé."
colors:
  yellow: "#f6d54a"
  yellow-light: "#ffe580"
  ink: "#17362c"
  forest: "#204638"
  mint: "#d3e2be"
  red: "#9e3327"
  rose: "#f9ded4"
  focus: "#8e3b2b"
  paper: "#fffcf0"
  cream: "#fff7db"
  shell: "#f5eedb"
  line: "#9c9b7b"
  muted: "#465f49"
typography:
  display:
    fontFamily: '"Noto Display", "Arial Narrow", system-ui, sans-serif'
    fontSize: "6rem"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "-.04em"
  headline:
    fontFamily: '"Noto Display", "Arial Narrow", system-ui, sans-serif'
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: 1.1
  secret:
    fontFamily: '"Noto Display", "Arial Narrow", system-ui, sans-serif'
    fontSize: "4.25rem"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-.025em"
  body:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1rem"
    lineHeight: 1.5
  label:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: ".9375rem"
    fontWeight: 750
rounded:
  panel: "14px"
  control: "9px"
  ticket: "6px"
  tag: "5px"
spacing:
  control-gap: "9px"
  panel-gap: "14px"
  gutter-narrow: "16px"
  gutter-intermediate: "25px"
  gutter-wide: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "11px 16px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.forest}"
  button-secondary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 16px"
    height: "48px"
  button-primary-on-panel:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 16px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 16px"
    height: "48px"
  button-danger:
    backgroundColor: "{colors.red}"
    textColor: "white"
    rounded: "{rounded.control}"
    padding: "11px 16px"
    height: "48px"
  button-text:
    textColor: "{colors.ink}"
    padding: "8px 0"
    height: "44px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
    height: "48px"
  rules-link:
    textColor: "{colors.ink}"
    height: "44px"
  role-label:
    rounded: "{rounded.tag}"
    padding: "5px 9px"
  role-label-civil:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
  role-label-undercover:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.red}"
  role-label-white:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  game-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.panel}"
    padding: "25px"
  trial-ticket:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ticket}"
    height: "83px"
  trial-ticket-revealed:
    backgroundColor: "{colors.yellow-light}"
  trial-ticket-undercover:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.red}"
  handoff:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.panel}"
    padding: "25px"
  word-ticket:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.secret}"
    rounded: "{rounded.panel}"
    padding: "25px"
    height: "293px"
---

# Design System: Undercover Party

## Overview

**Creative North Star: "Jeu de table imprimé"**

Le fond jaune, les panneaux vert bouteille et les billets perforés reprennent les formes d’un jeu de table imprimé. Les mêmes encoches se retrouvent dans le tour d’essai, sur le billet scellé et autour du mot révélé.

Le tour des prénoms reprend les deux zones de l’accueil. L’invitation se lit sur le fond jaune et le formulaire se trouve dans le panneau sombre. Le passage, le vote et les résultats reprennent cette association, avec du papier clair pour les champs et les billets.

**Key Characteristics:**

- Jaune franc autour des panneaux vert bouteille, avec du papier clair pour les champs et les billets.
- Titres condensés et gras. Les consignes restent en caractères système.
- Billets à encoches latérales, filets fins et aplats.
- Retournement au toucher ou au clavier, avec une brève bascule du billet.

## Colors

### Primary

- Le jaune franc (`yellow`) couvre le fond de l’application et le billet privé. Il indique aussi la sélection au vote, souligne le résultat et remplit les actions principales sur fond vert. Le jaune clair (`yellow-light`) marque un billet d’essai retourné ou survolé.
- L’encre vert bouteille (`ink`) porte le texte sur jaune et forme le fond des panneaux. Le vert forêt (`forest`) sert au survol des boutons verts, à la piste de progression et à la zone de rappel au repos.

### Secondary

- Le vert doux (`mint`) signale les indications collectives et rehausse les actions secondaires au survol. Le rouge sur rose (`red`, `rose`) distingue les erreurs et les actions sensibles, ainsi que l’Undercover dans l’essai terminé.

### Neutral

- Le papier (`paper`) remplit les champs et les billets de résultat. La crème (`cream`) sert de fond aux billets fermés et de couleur de texte sur les aplats verts. Le beige (`shell`) distingue les choix indisponibles.
- Le filet olive (`line`) sépare ou encadre les éléments. L’encre adoucie (`muted`) porte les consignes, les statuts et les légendes sur fond clair. Le contour de focus (`focus`) utilise un rouge brun sur ces mêmes fonds et le jaune sur les panneaux verts.

**Règle des états lisibles.** Associer le rôle ou le résultat au texte visible, y compris quand une couleur permet de le repérer plus vite.

## Typography

Noto Display Condensed Black (900) est servie localement sous le nom **Noto Display**. Les titres, les prénoms et les mots partagent cette graisse. Les textes courants utilisent la pile système (1rem, interligne 1.5).

- Le titre d’accueil descend de `6rem` à `3.8rem` selon la largeur. L’interligne serré (`.96`) et l’approche négative restent constants.
- Les titres de panneau commencent à `2rem`. Le prénom de passage passe de `3.5rem` à `2.875rem` sur téléphone. Le mot privé descend de `4.25rem` à `3rem` sur les plus petites largeurs. Les chaînes longues peuvent se couper sur plusieurs lignes.

**Règle du passage.** Donner la première place au prénom sur l’écran de passage et au mot sur le billet retourné.

## Layout

Le cadre général se limite à `1304px`. Les marges intérieures latérales passent de `32px` à `25px` sous `850px`, puis à `16px` à `480px`. Le cadre tient compte des zones de sécurité de l’écran. Sous `850px`, le tour d’essai se place sous l’action principale. À `480px`, les règles et les réglages passent sur une colonne et le bouton de lancement remplit la largeur.

Les panneaux de jeu s’empilent avec `14px` d’écart. Les écrans font au plus `740px` de large, `540px` pour les phases de passage et de révélation et `1010px` pour le vote. Le tour des prénoms place l’invitation au-dessus du formulaire sur téléphone. À partir de `760px`, les deux zones se côtoient dans un cadre de `930px` maximum. À partir de `850px`, le vote se place à côté des consignes et affiche trois joueurs par ligne. En paysage jusqu’à `460px` de haut, l’en-tête et le billet privé se resserrent verticalement.

## Elevation & Depth

Les aplats et les traits d’un pixel délimitent les surfaces. Les encoches reprennent la couleur du fond et le pointillé détache le numéro du billet dans la version d’essai.

## Shapes

Les panneaux ont des coins arrondis (`14px`), les boutons et les champs reprennent un arrondi plus court (`9px`). Les billets d’essai (`6px`) et les étiquettes de rôle (`5px`) gardent une silhouette rectangulaire. Les encoches des billets sont des demi-cercles opposés au milieu des bords latéraux.

## Components

### Commandes et formulaires

Le bouton principal est vert sur le fond jaune et jaune dans les panneaux verts. Sous le billet privé jaune, il prend la couleur crème. Les actions secondaires utilisent la crème ou un contour fin. Le bouton rouge confirme l’élimination. La hauteur habituelle des boutons et des champs est de `48px` minimum. Les commandes textuelles et le lien « Règles du jeu » gardent au moins `44px`. Les champs ont une étiquette et un contour rouge lorsqu’ils sont invalides. Un chevron vert indique la liste des thèmes. Le focus clavier dessine un trait de `3px` à `4px` du bord.

### Billets du tour d’essai

Chaque billet numéroté est un bouton à bascule. On peut retourner les billets dans l’ordre de son choix et les refermer. Une fois les trois mots visibles, l’essai colore le billet différent et annonce le mot de l’Undercover dans le texte d’état. « Rejouer l’essai » referme les billets, change le duo et la position du mot différent, puis replace le focus sur le premier billet.

### Billet privé

Le panneau vert nomme le destinataire et représente le billet scellé. « Retourner mon billet » reprend le geste de l’essai et affiche le mot sur un billet jaune. « Cacher et passer » retire le mot avant de nommer la personne suivante. Dans le rappel en cours de partie, le mot reste visible pendant le maintien du bouton et disparaît au relâchement.

### Mouvement

Le kit d’animation accompagne l’entrée de l’accueil, le survol au pointeur précis et la pression des boutons. À la révélation, le billet bascule légèrement en perspective sur `240ms`, dans l’essai comme en partie. Avec `prefers-reduced-motion: reduce`, l’accueil et la face retournée apparaissent directement. Les couleurs, les libellés et le focus continuent d’indiquer l’état.

## Do's and Don'ts

### Do

- Présenter le même billet scellé pour tous les rôles jusqu’au geste de révélation.
- Garder un libellé visible pour le rôle révélé, l’élimination et le résultat de l’essai.
- Conserver les changements de texte et de couleur quand la préférence de mouvement réduit est active.
