# Mettre le site Subnautica en ligne — guide pas à pas

Site 100 % statique : **pas de base de données, pas de SQL, pas de
connexion Discord, pas de comptes, pas d'avis, aucune variable
d'environnement.** Deux étapes seulement : GitHub, puis Cloudflare Pages.

Noms suggérés :

- Dépôt GitHub : `subnautica`
- Projet Cloudflare Pages : `subnautica` → adresse `subnautica.pages.dev`
  (si le nom est déjà pris, prendre `subnautica-quentin` et mettre le même
  nom dans `wrangler.toml`, ligne `name = "..."`)

## Étape 1 — Dépôt GitHub

1. Dézipper `subnautica-cloudflare.zip` sur le Mac.
2. Sur GitHub : **New repository**, nom `subnautica`, visibilité au choix
   (public comme les autres sites, ou privé — Cloudflare sait lire les deux).
3. Ne cocher aucune case d'initialisation (pas de README, pas de .gitignore
   proposés par GitHub : ils sont déjà dans le paquet).
4. **Create repository**.
5. Sur la page du dépôt vide : **uploading an existing file**.
6. Glisser-déposer **le contenu** du dossier `subnautica-cloudflare`
   (pas le dossier lui-même, pas le zip) : `public`, `source`,
   `wrangler.toml`, `README.md`, `GUIDE-MISE-EN-LIGNE.md`, `.gitignore`.
   Attention : `public/assets` contient 241 images, l'envoi peut prendre
   une minute.
7. **Commit changes**. Vérifier que `public/index.html` est bien visible
   dans le dépôt.

## Étape 2 — Projet Cloudflare Pages

1. Cloudflare : **Workers & Pages** → **Create** → onglet **Pages** →
   **Connect to Git**.
2. Choisir le compte GitHub, puis le dépôt `subnautica`.
3. **Begin setup**.
4. Nom du projet : `subnautica` (c'est lui qui donne l'adresse
   `subnautica.pages.dev` ; si refusé car déjà pris, `subnautica-quentin`).
5. Branche de production : `main`.
6. Réglages de build :
   - Framework preset : **None**
   - Build command : **laisser vide**
   - Build output directory : `public`
7. **Save and Deploy**. Attendre la fin du déploiement (site statique,
   c'est rapide malgré les images).
8. Ouvrir l'adresse `https://subnautica.pages.dev` (ou le nom choisi)
   et vérifier : hero, sélecteur de jeu, catégories, livre d'histoire,
   tiroir PDA, musique, FR/EN.

C'est terminé. Chaque futur commit sur GitHub redéploiera le site
automatiquement.

## En cas de souci

- Page blanche : vérifier que le dossier de sortie est bien `public`
  et que `public/index.html` existe dans le dépôt GitHub.
- Images absentes : vérifier que `public/assets` a bien été envoyé en
  entier (241 fichiers).
- Nom de projet refusé : choisir `subnautica-quentin`, et aligner la
  ligne `name = "..."` de `wrangler.toml` sur ce nom.
