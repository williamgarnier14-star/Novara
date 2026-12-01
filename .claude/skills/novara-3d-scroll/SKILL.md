---
name: novara-3d-scroll
description: Créer n'importe quelle scène 3D animée pour un site client Novara (hero ou section pilotée par le scroll, objet qui tourne, s'assemble, se transforme, produit, logo, particules, univers du métier) avec three.js sur un site statique HTML + Tailwind. À utiliser dès qu'on demande de la 3D, du WebGL, un effet « waouh », ou de reproduire une vidéo ou un site vu en ligne.
---

# 3D sur mesure — méthode Novara

**La scène se crée à partir de la demande**, jamais en recopiant un exemple. Ce que la personne décrit (un objet, un produit, un logo, une ambiance, une vidéo de référence) devient la scène.

Le fichier `demos/hero-3d.*` est un **exemple technique** : il montre le moteur (section sticky, progression au scroll amortie, `InstancedMesh`, éclairage studio, pause hors écran, mobile, mouvement réduit, absence de WebGL). Réutiliser ce moteur, **remplacer entièrement** les formes, couleurs, textes et chorégraphie.

Pour l'API three.js : skills `threejs-*` du projet (fondamentaux, géométrie, matériaux, lumière, animation, modèles, performance, post-traitement, shaders, textures, pipeline d'assets, interaction).

## 1. Traduire la demande en scène

Avant de coder, écrire en 5 lignes :
1. **Sujet** : l'objet ou l'univers (ex. une tasse de café fumante, le logo du client, une maison qui se construit, des feuilles qui tombent, une bouteille de parfum en verre).
2. **Matière et lumière** : métal, verre, céramique, bois, papier, néon, mat, brillant ; fond clair ou sombre.
3. **Histoire en 3 à 5 temps** liés au scroll (arrivée, transformation, révélation, sortie).
4. **Interaction** : scroll seul, suivi du pointeur, glisser pour tourner, clic.
5. **Texte HTML** autour : titre, promesse, bouton (le canvas ne porte jamais le message).

Si la demande vient d'une vidéo ou d'un site de référence : décrire ce qu'on y voit (formes, matières, mouvements, rythme, cadrage), puis le transposer au client. Reprendre la technique, pas l'identité visuelle d'un autre.

Si une info manque, choisir ce qui sert le mieux l'objectif du site et l'annoncer en une ligne.

## 2. Choisir la technique selon le sujet

| Sujet demandé | Technique |
| --- | --- |
| Produit réel (bouteille, chaussure, meuble, plat) | Modèle glTF (fourni, Sketchfab/Poly Pizza CC0, ou Blender/Spline), rotation et plongée caméra au scroll |
| Logo ou mot | SVG du logo extrudé (`SVGLoader` + `ExtrudeGeometry`) ou `TextGeometry` ; ou particules qui convergent vers la forme du logo |
| Beaucoup d'objets (cubes, feuilles, grains, pièces) | `InstancedMesh`, positions départ / cible, interpolation + délais aléatoires |
| Forme abstraite, organique, liquide | Shader sur une sphère déformée (bruit dans le vertex shader), ou `MeshPhysicalMaterial` irisé / verre |
| Construction, assemblage, éclaté technique | Pièces séparées qui se rejoignent ou s'écartent au scroll |
| Univers, paysage, lieu | Parcours caméra le long d'une courbe (`CatmullRomCurve3`) dans une scène simple et brumeuse |
| Matière à mettre en avant (bois, tissu, pierre) | Gros plan, texture PBR (Poly Haven), lumière rasante qui balaye au scroll |

Formes simples construites en code (primitives, extrusion, instances) dès que possible : pas de téléchargement, rendu net, rapide. Modèle glTF seulement si la forme est vraiment complexe ou doit être exacte.

## 3. Chorégraphie au scroll

- Section « piste » haute (`height: 250–350svh`) contenant un bloc `position: sticky` de `100svh` avec le canvas.
- Progression 0 → 1 sur la section, **amortie** (`progress += (cible - progress) * 0.08–0.12`) pour donner du poids.
- Chaque temps sur sa plage avec `smoothstep`, des chevauchements entre temps, des délais par objet.
- Un seul moment fort (climax) par scène. Le reste soutient.
- Le texte HTML apparaît et disparaît en phase avec les temps (classes CSS pilotées par la progression).

## 4. Matières et lumière

- Toujours un `scene.environment` (studio généré en code comme dans l'exemple, ou HDRI 1k de Poly Haven) : c'est lui qui donne le rendu « réel ».
- Métal : `metalness: 1`, `roughness: 0.1–0.3`. Plastique ou céramique : `metalness: 0–0.3`, `roughness: 0.3–0.6`. Verre : `MeshPhysicalMaterial` avec `transmission`, `thickness`, `ior`.
- `ACESFilmicToneMapping`, `SRGBColorSpace`. Couleurs prises dans la palette de la direction artistique du client.

## 5. Intégration dans un site Novara

- three.js depuis le CDN, **version exacte** (`https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js`) dans un fichier `.js` en `<script type="module">`, avec `<link rel="modulepreload">` vers la même URL.
- **Pas d'import map inline** (bloquée par la CSP). Pour les add-ons (`GLTFLoader`, `SVGLoader`, post-traitement…) : copier `three.module.js`, `three.core.js` et les add-ons nécessaires dans `assets/vendor/three/` et adapter leurs imports en chemins relatifs, ou ajouter le hash `sha256` de l'import map à `script-src`.
- **CSP** (`vercel.json`) : ajouter `https://cdn.jsdelivr.net` à `script-src` de la règle globale ; `'wasm-unsafe-eval'` si un décodeur Draco ou Basis est utilisé.
- Modèles compressés (`npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp`), moins de 2 Mo pour un hero. Crédits et licences dans le README et les mentions légales.

## 6. Performance et accessibilité (obligatoire)

- `setPixelRatio(Math.min(devicePixelRatio, 1.5–1.75))`.
- Mobile : moins d'objets (environ 60 %), objet réduit et recentré en écran vertical.
- Boucle de rendu arrêtée hors écran (`IntersectionObserver`).
- `prefers-reduced-motion` : une image fixe du plus bel état, section ramenée à `100svh`.
- Sans WebGL : classe `no-webgl`, la page reste belle avec son texte et une image de remplacement.
- Canvas en `aria-hidden="true"` ; tout le contenu existe en HTML.
- Une seule scène 3D par page. Pas d'ombres temps réel ni de post-traitement lourd sur mobile.

## 7. Vérifier avant de livrer

- Scroller toute la section en 390 px et en 1440 px, faire des captures à plusieurs moments.
- Console sans erreur, aucune ressource bloquée par la CSP.
- Fluidité sur un vrai téléphone si possible ; sinon réduire le nombre d'objets et la résolution.
- Dérouler ensuite `novara-securite-conformite`.
