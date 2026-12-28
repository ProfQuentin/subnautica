# Subnautica — guide fan

Site fan de Quentin, 100 % statique et informatif, sur **Subnautica**,
**Subnautica: Below Zero** et **Subnautica 2** :

- hero par jeu (4546B / Sector Zero / Proteus) sur décors officiels HD
- 6 catégories anti-spoiler : Histoire, Biomes, Créatures, Léviathans,
  Véhicules & bases, Ressources
- livre d'histoire illustré : 23 chapitres, avertissement spoiler d'abord
- 140 créatures, 85 biomes, 13 véhicules — images officielles du jeu en HD
- échelle des Léviathans par jeu, tiroir PDA, musique d'ambiance intégrée
  minimisable, titres en Days One, logo poisson rose, FR/EN
- pages Conditions / Confidentialité / Sources

**Aucun compte, aucune connexion, aucun avis, aucune base de données.**
Le contact Discord `tintin_001` en pied de page est juste un contact public.

## Arborescence

```
public/            le site complet, servi tel quel par Cloudflare Pages
  index.html
  css/app.css      js/app.js
  assets/          241 images officielles HD (créatures, biomes, véhicules,
                   fonds, logo, police Days One)
  conditions.html  confidentialite.html  sources.html (+ versions -en)
  404.html  _headers  manifest.webmanifest  robots.txt
source/            code source React (pour les futures mises à jour)
wrangler.toml      config Cloudflare Pages minimale (aucun binding)
GUIDE-MISE-EN-LIGNE.md
```

## Mise en ligne

Voir **GUIDE-MISE-EN-LIGNE.md** : dépôt GitHub + projet Cloudflare Pages
branché dessus, c'est tout. Aucune commande de build, dossier de sortie
`public`, aucune variable d'environnement, aucune base de données.

## Mettre à jour le site plus tard

Le site servi est `public/`. Pour régénérer `public/js/app.js` et
`public/css/app.css` depuis le code source :

```
cd source
bun install
bun run build
```

Puis commit + push : Cloudflare Pages redéploie tout seul.

Site fan non affilié à Unknown Worlds Entertainment ni Krafton.
© Quentin
