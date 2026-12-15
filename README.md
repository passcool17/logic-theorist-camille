# Logic Theorist · Camille

Jeu web éducatif pour découvrir **Logic Theorist** (1955–56, Newell, Simon, Shaw) — le programme qui raisonne plutôt que de seulement calculer.

Fait pour **Camille** (13 ans) : français québécois chaleureux, mobile d’abord, couleurs sauge et crème, cinq chapitres courts, illustrations peintes (JOHNNIAC et chapitres, par le bot Atelier assets, voir `GAME.md`).

**Jouer :** https://passcool17.github.io/logic-theorist-camille/

## Lancer en local

```bash
npm test
npm run serve   # http://localhost:8891
```

Aucun build. HTML / CSS / JS modules ES.

## Contenu

1. Une machine qui raisonne  
2. L’atelier de 1955 (fiches, simulation humaine, JOHNNIAC)  
3. Les règles (substitution, modus ponens, raccourci)  
4. Prouve comme LT — 6 preuves accessibles du ch. 2 des Principia + arbre visuel, mode **guidé** ou **libre** (Camille choisit les lignes), et un atelier bonus de 6 nouveaux théorèmes *2 (*2.07, *2.2, *2.21, *2.03, *2.04, *2.11)  
5. Pourquoi c’est important (38/52, *2.85, Dartmouth, Principia pour 13 ans)

## Son et animations (v9)

Musique douce en boucle (MusicGen, CC BY-NC 4.0 → non commercial) et petits sons synthétisés ; rien ne joue avant le premier toucher. Bouton haut-parleur pour couper (touche M), volumes et « Moins d’animations » dans ⚙. Animations légères (Web Animations API), désactivées si `prefers-reduced-motion`. Détails, ressources et licences : `GAME.md`.

## Version 3D

La version campus 3D a été **retirée du site le 2026-11-09** à la demande de Pascal. Le code 3D reste dans l’historique git et sur la branche `feat/lt-3d`. L’accueil et `/simple/` servent la version 2D.

## Licence du code de ce dépôt

Code et textes originaux de ce jeu. **Ne copie pas** `dmoews/logic-theorist` ni `jeffshrager/IPL-V` (pas de licence claire) : on s’inspire seulement des idées historiques.

## Sauvegarde

`localStorage` clé `lt.camille.v1` (progression conservée ; réglages son / animations / mode ajoutés en v9 avec valeurs par défaut ; les saves v2 de l’ère 3D sont migrées). PWA avec service worker versionné (`lt-camille-v13`) et modules versionnés par import map.

## Liens entre les 3 applis de Camille (lt-camille-v11)

Les 3 applis (Atelier Logique, L’atelier des preuves, Logic Theorist · Camille) se répondent par 15 liens vérifiés, décrits dans `liens.json` (même fichier dans les 3 dépôts) :

- chaque lien porte une étiquette (fait historique établi, même contenu logique ou rapprochement pédagogique) et sa source ;
- un lien s’ouvre dans un tiroir du bas (glisser vers le bas pour fermer) avec la raison, la source et « Ouvrir dans … » ;
- liens profonds `#/<vue>/<élément>` avec `?de=&retour=` : une puce « ← Retour à … » reste visible à l’arrivée ;
- pied de page commun « Les 3 applis de Camille » ;
- `liens.json`, `js/liens.js` et `liens.css` sont dans le cache du service worker (hors ligne, aucune requête externe).

Tests : `node tests/liens.mjs` (tous les liens dans les deux sens, puce retour, sauvegarde intacte, glisser, clair/sombre) , `node tests/offline.mjs` (hors ligne) et `node tests/retour.mjs` (pastille de retour qui ne cache aucun contrôle, PL5 seulement après la preuve). Ils utilisent `playwright-core` et `/usr/bin/google-chrome`, avec un serveur statique sur le dossier parent des 3 dépôts (racine `http://127.0.0.1:38791/` par défaut, ou en argument : `node tests/liens.mjs https://passcool17.github.io/`).

Ajout sans changement de jeu : un lien vers un chapitre ou une preuve ouvre une fiche en lecture seule (« Fiche à lire ») ; ce qui est verrouillé reste verrouillé et la sauvegarde lt.camille.v1 n’est jamais modifiée par un lien.

### Correctifs QA du 14 déc. 2026 (lt-camille-v12)

- La pastille « ← Retour à … » est maintenant dans une bande collée sous la barre du haut, dans le flux de la page : elle pousse le contenu et ne se pose plus sur un bouton (vérifié en portrait 412x915 et en paysage 915x412, avec elementFromPoint sur tous les contrôles, par tests/retour.mjs). L’élément visé arrive juste sous la bande.
- Le lien vers le même théorème dans L’atelier des preuves (PL5) n’apparaît que sur une preuve résolue, aussi sur la fiche à lire.

### Correctifs du 14 déc. 2026, soir (lt-camille-v13)

- À l'arrivée d'un lien, l'élément visé est placé sous la barre du haut et la bande de retour d'après leur hauteur réelle (mesurée), puis revérifié à 0,45 s, 1 s et 1,8 s si la page bouge encore (sauf si l'utilisateur a déjà fait défiler).
- Service worker : il n'efface que ses propres anciens caches. Les très vieux service workers (avant les liens) effacent encore les caches des autres applis du site tant qu'ils ne sont pas remplacés ; la nouvelle version les remplace à la première visite (voir tests/old-sw.mjs).
