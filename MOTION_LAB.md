# Portfolio — Un univers vivant

Prototype local du 17 novembre 2026. Branche `codex/portfolio-motion-experiment`, créée depuis `main` (`bcc2aab`) dans un worktree indépendant. `main`, `gh-pages`, `feat/variant-a` et `feat/variant-b` n'ont pas été modifiées. La variante C, absente du premier inventaire, apparaît dans l'inventaire final à `74a1ef5` dans son propre worktree ; elle n'a pas été modifiée par ce chantier. Aucun push ni déploiement.

## Ouvrir et relancer

Le serveur de prévisualisation de production écoute sur <http://127.0.0.1:5195/portfolio/>. Il est lié à la boucle locale, pas exposé au réseau.

```powershell
cd C:\Users\mathis\Documents\test1codex\portfolio-motion-experiment
npm ci
npm run dev
# http://127.0.0.1:5194/portfolio/

npm run build
npm run preview -- --host 127.0.0.1 --port 5195 --strictPort
```

Les études utilisent des fragments (`#projet/noepora`, `#projet/humuscope`, `#projet/insect-vision`) : lien direct et rechargement fonctionnent sans réécriture serveur. La base Vite `/portfolio/` est conservée.

## Direction et effets réellement implémentés

- **Matière vivante** : membrane torique plissée originale, calculée en GLSL/WebGL 1. Les lignes de points évoquent une structure et ses connexions. Le pointeur modifie son orientation ; le scroll change son échelle et sa profondeur. Entrée typographique par masques décalés, deux fragments de vrais projets ouvrent directement les études.
- **Tout est lié** : une scène papier persistante transforme la composition avec le scroll natif. Orbites en rotation, changements d'échelle, photographies en contre-mouvement et approche typographique. La composition mobile place les images et le texte différemment, avec une séquence plus courte.
- **Galerie éditoriale** : grandes scènes asymétriques, alternance de composition, palette par projet, image qui dérive et pivote au scroll. Le pointeur incline le visuel et découvre une seconde image réelle dans un masque circulaire. Les autres images restent accessibles dans l'étude sans survol.
- **Galerie → étude** : View Transitions API avec noms partagés pour l'image et le titre, ouverture plein écran et retour inversé. Même continuité depuis les fragments du hero. Étude suivante, historique arrière/avant, restauration de position et de focus. L'API absente ou le mouvement réduit conduisent à une navigation immédiate utilisable.
- **Carnet** : réalisations secondaires repliables ; Pythia possède un schéma animé Hub/voix/satellite explicitement indiqué comme illustration. Détails techniques des projets principaux accessibles dans « Dans l'atelier ».

Architecture : React 19 + TypeScript, Motion for React pour les valeurs de scroll et transformations DOM, CSS pour les masques et transitions, WebGL direct pour la matière. Aucune dépendance d'exécution ajoutée, aucun moteur de scroll. `src/experiment/` concentre le prototype ; `src/portfolioContent.ts` contient les contenus récupérés de la variante B. Les anciens composants restent disponibles dans le dépôt, mais ne sont plus montés par `App.tsx`.

## Contenus et ressources

Les textes et les neuf images proviennent de la variante B existante : Noépora Learn, Humuscope, SmartHive et NeuroLab. Le CAD Humuscope reste légendé comme rendu de conception. Les travaux Inria confidentiels ne sont pas illustrés par de faux résultats ; les images publiques sont celles de SmartHive. Aucun média généré présenté comme capture réelle. EcoWorld n'est pas mis en avant.

Manrope, DM Sans et Instrument Serif sont servis localement en WOFF2. Leurs licences OFL sont conservées dans `public/fonts/`. Aucun appel externe aux polices, aucune télémétrie distante. Les liens publics des projets, le courriel, GitHub et LinkedIn sont conservés.

## Exploration

Trois démos ont été ouvertes dans Chrome et manipulées :

- [Seam Transitions](https://tympanus.net/Demos/SeamTransitions/index.html) : passage forêt/papier observé au défilement ; inspiration pour la continuité de matière et le contraste sombre/papier.
- [Infinite Scroll Gallery with Page Transitions](https://tympanus.net/Tutorials/InfiniteScrollGSAPGallery/) : ouverture d'une image en page détaillée observée ; inspiration pour la relation spatiale entre galerie et étude.
- [Atmospheric Depth Gallery](https://tympanus.net/Tutorials/DepthGallery/) : navigation et défilement tentés ; labels chargés mais scène blanche dans le navigateur connecté. Son rendu n'a donc pas pu être évalué complètement.

Lectures complémentaires : [Creative Hub](https://tympanus.net/codrops/hub/all/codrops/), [highlights 2025](https://tympanus.net/codrops/hub/2025-demo-highlights/), [Atelier UI](https://tympanus.net/codrops/2026/10/21/atelier-ui-webgl-dom/), [Motion layout animations](https://motion.dev/docs/react-layout-animations). Les deux articles précis du brief ont renvoyé un accès 403 lors de leur consultation. Aucun fichier de démonstration ni effet propriétaire n'a été repris. Le shader, la mise en page et les transitions de ce prototype sont écrits pour ce chantier.

## Vérifications effectuées

Build TypeScript et Vite de production réussi. ESLint ciblé sur tous les nouveaux fichiers TypeScript et `App.tsx`. Vérification visuelle dans Chrome réel : 1440 × 960, 390 × 844 et écran large du poste. Défilement lent/rapide, galerie, trois études, fragments du hero, étude suivante, détails repliables, rechargement d'un lien d'étude et historique arrière/avant.

Clavier : focus initial sur Retour, boucle Tab/Shift+Tab dans l'étude, Échap et restitution du focus à la source. L'arrière-plan devient `inert` et son défilement est verrouillé pendant l'étude. Retour navigateur vérifié avec restauration exacte `3081 → 3081 px` après un clic utilisateur sur le lien visible.

Mouvement réduit : bouton pause testé et branche réduite forcée via `?reduced-motion`. Absence de WebGL forcée via `?no-webgl` : sculpture CSS visible, liens et études utilisables. Ces paramètres déclenchent les mêmes branches de rendu que les conditions système, mais le réglage système de Chrome n'a pas été changé. `prefers-reduced-motion` est relié à `useReducedMotion` et aux styles CSS.

WebGL : 42 000 points sur bureau, 18 000 en petit format ; DPR plafonné à 1,5. Boucle arrêtée hors champ, pendant une étude et quand le document est masqué. Arrêt hors champ observé : compteur de frames inchangé entre deux lectures. Le cas document masqué est implémenté mais n'a pas été mesuré séparément. Ressources libérées au démontage ; fallback en cas de perte de contexte.

Pas de débordement horizontal ni d'image cassée dans les relevés bureau/mobile. Pas de nouvelle erreur ou alerte console sur le preview de production. Les traces antérieures du serveur de développement (conteneur Motion statique, transition interrompue par redimensionnement) ont conduit à des corrections : conteneur positionné, promesses de transition prises en charge, révision de navigation protégée.

## Mesures locales

Chrome sur cet ordinateur, serveur local de production, sans limitation CPU/réseau ; viewport mobile émulé, pas un téléphone physique. Mesures ponctuelles de `PerformanceObserver`, pas un score Lighthouse ni une garantie en production.

| Relevé | Bureau 1440 × 960 | Mobile 390 × 844 |
| --- | ---: | ---: |
| First Contentful Paint | 408 ms | 176 ms |
| Largest Contentful Paint observé | 408 ms | 176 ms |
| CLS observé | 0,000196 | 0,000320 |
| Tâches longues | 1 (114 ms maximum) | 0 |
| Débordement horizontal | non | non |

Un échantillon de 60 frames du hero bureau donne environ **46,8 images/s** et **0,072 ms** de soumission CPU moyenne par frame WebGL. Ce dernier chiffre ne mesure pas le temps GPU. Le FPS mobile n'a pas été capturé dans le relevé final. Fichiers bruts : `artifacts/desktop-metrics.json` et `artifacts/mobile-metrics.json`. En mode dev ou `?diagnostics`, les métriques sont consultables dans `data-experience-metrics` sur `<html>` et `data-render-stats` sur le canvas, sans transmission.

Dernier bundle : environ 378 ko JS (124 ko gzip), 30 ko CSS (7,4 ko gzip), 105 ko de polices locales séparées. Images de détail en lazy loading ; image alternative de galerie créée au premier mouvement du pointeur. Le build signale uniquement l'ancienneté de la base Browserslist existante.

## Captures réelles et limites

Les JPEG de `artifacts/` sont des captures du navigateur : hero bureau/mobile, scène de passage, galerie, étude mobile et fallback. Pas de capture vidéo livrée.

Seconde itération prioritaire : essais tactiles sur iPhone/Android physiques, Safari/Firefox, mesure GPU et réseau mobile, puis réglage de densité du shader pour viser 60 images/s sur le matériel cible. Le résultat local autour de 47 images/s justifie cette étape. Le fallback sans View Transitions API est implémenté mais n'a pas été testé dans un second moteur de navigateur. Les études ont été intégrées avec les textes existants ; une dernière relecture éditoriale et des captures actualisées des projets pourront suivre. Aucun déploiement n'est lancé par le prototype.
