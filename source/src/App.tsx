import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BIOMES, CREATURES, RESOURCES, VEHICLES, type GameId } from "./data";
import { STORIES, type StoryLink } from "./story";
import { StoryBook } from "./storybook";
import { LEVIATHANS, LEVIATHAN_KEYS } from "./leviathans";
import { createAmbience, type Ambience } from "./ambience";

import { IMAGES } from "./images";

function imgUrl(path: string | null): string | null {
  if (!path) return null;
  return IMAGES[path] ?? null;
}

type Lang = "fr" | "en";
const GAMES: { id: GameId; label: string; planetFr: string; planetEn: string }[] = [
  { id: "s1", label: "Subnautica", planetFr: "Planète 4546B · le Cratère", planetEn: "Planet 4546B · the Crater" },
  { id: "bz", label: "Below Zero", planetFr: "Planète 4546B · Secteur Zéro arctique", planetEn: "Planet 4546B · arctic Sector Zero" },
  { id: "s2", label: "Subnautica 2", planetFr: "Lune Proteus · Early Access", planetEn: "Moon Proteus · Early Access" },
];

const T = {
  fr: {
    nav: ["Histoire", "Biomes", "Créatures", "Léviathans", "Véhicules & bases", "Ressources"],
    search: "Rechercher une créature…",
    start: "Commencer l'aventure", exploreBiomes: "Explorer les biomes",
    musicPlay: "Activer la musique", musicStop: "Mettre la musique en pause",
    musicTitle: "Ambiance sous-marine", musicSub: "Musique originale du site, en boucle, sans quitter la page.",
    musicClose: "Réduire le lecteur musique", musicOpenControls: "Rouvrir les contrôles musique", volume: "Volume", decor: "Décor du jeu",
    backHome: "Accueil", chooseCategory: "Choisis ta catégorie",
    chapters: "chapitres", entries: "fiches",
    cards: [
      ["Histoire", "Le récit du jeu en livre illustré — sans rien dévoiler ici."],
      ["Biomes", "Les zones du jeu et leurs profondeurs, à découvrir en entrant."],
      ["Créatures", "Tout le bestiaire, des paisibles aux agressives."],
      ["Léviathans", "Les géants du jeu rangés par taille — surprise à l'intérieur."],
      ["Véhicules & bases", "Les engins du jeu et comment construire ta base."],
      ["Ressources", "Quoi chercher, et où le trouver."],
    ],
    ea: "Early Access : contenu en évolution — les données de Subnautica 2 peuvent changer à chaque mise à jour.",
    biomes: "Biomes & profondeurs", creatures: "Bestiaire", vehicles: "Véhicules & bases", resources: "Ressources",
    depth: "Profondeur", resourcesLabel: "Ressources", poi: "Points d'intérêt", foundIn: "Où le trouver",
    all: "Toutes", passive: "Paisibles", defensive: "Défensives", aggressive: "Agressives", leviathan: "Léviathans", extinct: "Éteintes",
    noImage: "Image originale introuvable sur le wiki", noResult: "Aucune créature ne correspond à ta recherche.",
    attitudeUnknown: "Attitude à confirmer (Early Access)",
    basesTitle: "Construire ta base",
    basesText: "Habitat Builder en main : fondations, compartiments, sas, générateur (solaire près de la surface, bioréacteur ou nucléaire en profondeur), fabricateur, casiers et Alien Containment pour élever tes poissons. Surveille l'intégrité de la coque : plus tu descends, plus il faut de renforts en lithium. Dans Below Zero, pense au froid ; dans Subnautica 2, la construction se fait aussi en co-op.",
    discordContact: "Contact Discord : tintin_001",
    legal: ["Conditions", "Confidentialité", "Sources"],
    footerFan: "Site fan non affilié à Unknown Worlds Entertainment ni Krafton. Subnautica, Below Zero et Subnautica 2 sont des marques de leurs propriétaires respectifs. Images des créatures : rendus originaux des jeux via les wikis communautaires (voir Sources).",
    copyright: "© Quentin",
    story: "L'histoire", storySub: "Chaque jeu raconté comme un livre illustré : couverture, sommaire et chapitres à lire à ton rythme.",
    leviScale: "Échelle des Léviathans",
    leviScaleSub: "Du plus petit au plus grand, avec les images originales du jeu. Longueurs vérifiées sur le wiki ; quand la taille officielle est inconnue, c'est indiqué. Touche un Léviathan pour voir sa fiche.",
    diver: "Plongeur (repère d'échelle)", diverSize: "1,80 m",
    unknownSize: "Taille officielle inconnue", extinctTag: "Éteint",
  },
  en: {
    nav: ["Story", "Biomes", "Creatures", "Leviathans", "Vehicles & bases", "Resources"],
    search: "Search a creature…",
    start: "Start the adventure", exploreBiomes: "Explore the biomes",
    musicPlay: "Turn music on", musicStop: "Pause the music",
    musicTitle: "Underwater ambience", musicSub: "Original site music, looping, without leaving the page.",
    musicClose: "Minimise the music player", musicOpenControls: "Reopen the music controls", volume: "Volume", decor: "In-game scenery",
    backHome: "Home", chooseCategory: "Choose your category",
    chapters: "chapters", entries: "entries",
    cards: [
      ["Story", "The game's tale as an illustrated book — nothing revealed here."],
      ["Biomes", "The game's zones and their depths, discovered inside."],
      ["Creatures", "The whole bestiary, from peaceful to aggressive."],
      ["Leviathans", "The game's giants ranked by size — surprise inside."],
      ["Vehicles & bases", "The game's craft and how to build your base."],
      ["Resources", "What to look for, and where to find it."],
    ],
    ea: "Early Access: content is evolving — Subnautica 2 data may change with every update.",
    biomes: "Biomes & depths", creatures: "Bestiary", vehicles: "Vehicles & bases", resources: "Resources",
    depth: "Depth", resourcesLabel: "Resources", poi: "Points of interest", foundIn: "Where to find it",
    all: "All", passive: "Passive", defensive: "Defensive", aggressive: "Aggressive", leviathan: "Leviathans", extinct: "Extinct",
    noImage: "No original image found on the wiki", noResult: "No creature matches your search.",
    attitudeUnknown: "Attitude to confirm (Early Access)",
    basesTitle: "Building your base",
    basesText: "Habitat Builder in hand: foundations, compartments, hatch, power (solar near the surface, bioreactor or nuclear deeper), fabricator, lockers and an Alien Containment to breed fish. Watch hull integrity: the deeper you go, the more lithium reinforcement you need. In Below Zero, mind the cold; in Subnautica 2, building also works in co-op.",
    discordContact: "Discord contact: tintin_001",
    legal: ["Terms", "Privacy", "Sources"],
    footerFan: "Fan site not affiliated with Unknown Worlds Entertainment or Krafton. Subnautica, Below Zero and Subnautica 2 are trademarks of their respective owners. Creature images: original game renders via the community wikis (see Sources).",
    copyright: "© Quentin",
    story: "The story", storySub: "Each game told as an illustrated book: cover, contents and chapters to read at your own pace.",
    leviScale: "Leviathan scale",
    leviScaleSub: "From smallest to largest, with the game's original images. Lengths verified on the wiki; when the official size is unknown, it says so. Tap a Leviathan to see its card.",
    diver: "Diver (scale reference)", diverSize: "1.80 m",
    unknownSize: "Official size unknown", extinctTag: "Extinct",
  },
} as const;


// Hero : le titre suit la planète du jeu sélectionné (4546B pour le 1 et
// Below Zero, Proteus pour Subnautica 2 — jamais 4546B sur l'onglet du 2).
const HERO: Record<Lang, Record<GameId, { badge: string; title1: string; title2: string; subtitle: string; text: string }>> = {
  fr: {
    s1: {
      badge: "LA PLANÈTE 4546B · LE CRATÈRE",
      title1: "PLONGE DANS", title2: "4546B",
      subtitle: "Tout sur Subnautica",
      text: "L'histoire, les biomes, les créatures, les véhicules et les ressources du Cratère de 4546B, avec les vraies créatures du jeu.",
    },
    bz: {
      badge: "LA PLANÈTE 4546B · SECTOR ZERO",
      title1: "PLONGE DANS LE", title2: "SECTOR ZERO",
      subtitle: "Tout sur Below Zero",
      text: "L'histoire, les biomes arctiques, les créatures, les véhicules et les ressources du Sector Zero de 4546B, avec les vraies créatures du jeu.",
    },
    s2: {
      badge: "LA LUNE PROTEUS · GUIDE FAN",
      title1: "PLONGE DANS", title2: "PROTEUS",
      subtitle: "Tout sur Subnautica 2",
      text: "L'histoire, les biomes, les créatures, les véhicules et les ressources de Proteus, la nouvelle lune de Subnautica 2, avec les vraies créatures du jeu.",
    },
  },
  en: {
    s1: {
      badge: "PLANET 4546B · THE CRATER",
      title1: "DIVE INTO", title2: "4546B",
      subtitle: "All about Subnautica",
      text: "The story, biomes, creatures, vehicles and resources of 4546B's Crater, with the game's real creatures.",
    },
    bz: {
      badge: "PLANET 4546B · SECTOR ZERO",
      title1: "DIVE INTO", title2: "SECTOR ZERO",
      subtitle: "All about Below Zero",
      text: "The story, arctic biomes, creatures, vehicles and resources of 4546B's Sector Zero, with the game's real creatures.",
    },
    s2: {
      badge: "THE MOON PROTEUS · FAN GUIDE",
      title1: "DIVE INTO", title2: "PROTEUS",
      subtitle: "All about Subnautica 2",
      text: "The story, biomes, creatures, vehicles and resources of Proteus, Subnautica 2's new moon, with the game's real creatures.",
    },
  },
};

function Logo({ size = 40 }: { size?: number }) {
  const src = imgUrl("logo-poisson-rose.jpg");
  if (!src) return null;
  return (
    <img
      src={src}
      alt="Logo poisson rose"
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover ring-2 ring-pink-300/70"
      style={{ width: size, height: size }}
      draggable={false}
    />
  );
}

function LeviathanScale({ game, lang, onPick }: { game: GameId; lang: Lang; onPick: (name: string) => void }) {
  const t = T[lang];
  const entries = LEVIATHANS.filter((l) => l.game === game);
  const max = Math.max(60, ...entries.map((l) => l.lengthM ?? 0));
  return (
    <div className="mt-6 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-gradient-to-b from-[#0a3a5c] via-[#06283f] to-[#03182b] p-4 sm:p-6">
      <h3 className="font-game text-xl tracking-wide text-white sm:text-2xl">{t.leviScale}</h3>
      <p className="mt-1 max-w-2xl text-sm text-cyan-100/80">{t.leviScaleSub}</p>
      {/* Repère humain, à la même échelle que les barres ci-dessous */}
      <div className="mt-5 flex items-end gap-3 border-b border-cyan-200/15 pb-3">
        <svg aria-hidden viewBox="0 0 24 64" className="h-9 w-auto shrink-0 text-cyan-100" fill="currentColor">
          <circle cx="12" cy="6" r="5" />
          <path d="M12 13c-3 0-5 2-5 5v14l-3 24c-.2 2 3 2.6 3.6.8L12 40l4.4 16.8c.6 1.8 3.8 1.2 3.6-.8l-3-24V18c0-3-2-5-5-5Z" />
        </svg>
        <p className="text-sm font-semibold text-cyan-50">
          {t.diver} <span className="font-bold text-[var(--accent)]">· {t.diverSize}</span>
        </p>
      </div>
      <ol className="mt-2">
        {entries.map((l) => {
          const creature = CREATURES.find((c) => c.game === l.game && c.name === l.name);
          const src = imgUrl(creature?.img ?? null);
          const pct = l.lengthM ? Math.max(16, Math.round((l.lengthM / max) * 100)) : 42;
          const label = lang === "fr" ? l.labelFr : l.labelEn;
          return (
            <li key={l.name} className="border-b border-cyan-200/10 py-3 last:border-b-0">
              <button type="button" onClick={() => onPick(l.name)} className="block w-full text-left" aria-label={`${l.name} — ${label || t.unknownSize}`}>
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-game text-sm tracking-wide text-white sm:text-base">{l.name.toUpperCase()}</span>
                  {l.extinct && <span className="rounded-full border border-white/30 bg-white/10 px-2 py-0.5 text-[11px] font-bold text-slate-100">{t.extinctTag}</span>}
                  <span className="text-sm font-bold text-[var(--accent)]">{label || t.unknownSize}</span>
                </span>
                <span className="mt-1 block" style={{ width: `${pct}%` }}>
                  {src ? (
                    <img src={src} alt={l.name} loading="lazy" className="max-h-24 w-full object-contain object-left drop-shadow-[0_10px_18px_rgba(0,10,25,0.6)] sm:max-h-32" />
                  ) : (
                    <span className="flex h-16 items-center text-xs font-semibold text-cyan-100/70">{t.noImage}</span>
                  )}
                  <span aria-hidden className="mt-1 block h-1 rounded-full bg-gradient-to-r from-[var(--accent)] to-transparent" />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Navigation par catégories : l'accueil (hero inchangé + grille) et une
// vue propre par catégorie, avec retour clair. Fini la page interminable.
type View = "home" | "histoire" | "biomes" | "creatures" | "leviathans" | "vehicules" | "ressources";
const CATEGORY_VIEWS: View[] = ["histoire", "biomes", "creatures", "leviathans", "vehicules", "ressources"];

// Affiches de catégories anti-spoiler (demandé par Quentin : « je suis
// spoil avant même de mettre les pieds dans la catégorie »). Designs
// créés pour le site, style PDA : dégradé océan du jeu sélectionné,
// rayons, bulles, anneaux cyan/orange et symbole générique de la
// catégorie. Aucune créature, aucun biome, aucun véhicule reconnaissable
// sur l'accueil ; les vraies images du jeu restent DANS les catégories.
const POSTER_PALETTE: Record<GameId, { sky: string; deep: string; glow: string; ring: string; code: string }> = {
  s1: { sky: "#0e7fa8", deep: "#03263f", glow: "rgba(64,224,255,0.55)", ring: "#19d3e6", code: "4546B" },
  bz: { sky: "#7fb6cf", deep: "#0a2e47", glow: "rgba(210,245,255,0.6)", ring: "#aee9ff", code: "SECTOR ZERO" },
  s2: { sky: "#5b3a9e", deep: "#160a33", glow: "rgba(196,120,255,0.55)", ring: "#c478ff", code: "PROTEUS" },
};

function PosterIcon({ view }: { view: View }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (view) {
    case "histoire": // PDA / databank : tablette, lignes de journal, anneau
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
          <rect x="24" y="12" width="48" height="72" rx="9" {...common} />
          <circle cx="48" cy="30" r="8" {...common} />
          <path d="M34 50h28M34 60h28M34 70h17" {...common} />
          <path d="M40 30h16M48 22v16" {...common} strokeWidth={2.4} opacity={0.75} />
        </svg>
      );
    case "biomes": // jauge de profondeur : vagues en strates + échelle
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
          <path d="M10 26c10-7 18 7 28 0s18 7 28 0 14 5 20 1" {...common} />
          <path d="M10 44c10-7 18 7 28 0s18 7 28 0 14 5 20 1" {...common} opacity={0.75} />
          <path d="M10 62c10-7 18 7 28 0s18 7 28 0 14 5 20 1" {...common} opacity={0.5} />
          <path d="M10 80c10-7 18 7 28 0s18 7 28 0 14 5 20 1" {...common} opacity={0.3} />
          <path d="M84 14v68M78 24h6M78 42h6M78 60h6M78 78h6" {...common} strokeWidth={2.6} />
        </svg>
      );
    case "creatures": // scanner : viseur, balayage, échos génériques
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
          <path d="M14 30V16a2 2 0 0 1 2-2h14M66 14h14a2 2 0 0 1 2 2v14M82 66v14a2 2 0 0 1-2 2H66M30 82H16a2 2 0 0 1-2-2V66" {...common} />
          <circle cx="48" cy="48" r="17" {...common} />
          <circle cx="48" cy="48" r="3.5" fill="currentColor" stroke="none" />
          <path d="M48 48 62 34" {...common} />
          <circle cx="63" cy="58" r="2.6" fill="currentColor" stroke="none" opacity={0.85} />
          <circle cx="35" cy="63" r="2.2" fill="currentColor" stroke="none" opacity={0.6} />
          <circle cx="38" cy="36" r="2" fill="currentColor" stroke="none" opacity={0.45} />
        </svg>
      );
    case "leviathans": // ombre floue générique + point d'interrogation
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
          <ellipse cx="48" cy="58" rx="38" ry="15" fill="rgba(2,16,30,0.55)" stroke="none" style={{ filter: "blur(5px)" }} />
          <path d="M48 22c-6 0-10 4-10 9 0 4 2 6 5 8 2 1.4 3 2.6 3 5v3" {...common} strokeWidth={4.4} />
          <circle cx="46" cy="57" r="3.2" fill="currentColor" stroke="none" />
          <path d="M14 82h68M20 82v-5M36 82v-5M52 82v-5M68 82v-5" {...common} strokeWidth={2.6} opacity={0.8} />
        </svg>
      );
    case "vehicules": // engin générique Alterra : capsule + hublot + propulseur
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
          <path d="M18 58c0-13 13-24 30-24s30 11 30 24c0 5-4 8-9 8H27c-5 0-9-3-9-8Z" {...common} />
          <circle cx="48" cy="52" r="11" {...common} />
          <path d="M30 66l-7 12M66 66l7 12M48 34V22M40 22h16" {...common} />
          <path d="M78 52h8M14 52H6" {...common} strokeWidth={2.6} opacity={0.75} />
        </svg>
      );
    default: // ressources : cristal / minerai générique
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
          <path d="M48 12 66 38 56 82H40L30 38Z" {...common} />
          <path d="M30 38h36M48 12 40 38l8 44 8-44-8-26" {...common} strokeWidth={2.4} opacity={0.8} />
          <path d="M20 82h56" {...common} strokeWidth={2.6} opacity={0.7} />
          <path d="M74 22l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="currentColor" stroke="none" opacity={0.9} />
        </svg>
      );
  }
}

function CategoryPoster({ view, game, index }: { view: View; game: GameId; index: number }) {
  const pal = POSTER_PALETTE[game];
  const bubbles = [
    { left: "12%", top: "62%", size: 7 }, { left: "20%", top: "38%", size: 5 },
    { left: "84%", top: "56%", size: 8 }, { left: "76%", top: "26%", size: 5 },
    { left: "66%", top: "74%", size: 4 }, { left: "30%", top: "78%", size: 4 },
  ];
  return (
    <span
      aria-hidden
      className="relative block h-28 overflow-hidden sm:h-44"
      style={{ background: `radial-gradient(90% 90% at 72% 0%, ${pal.glow}, transparent 58%), linear-gradient(180deg, ${pal.sky} 0%, ${pal.deep} 88%)` }}
    >
      {/* rayons de lumière */}
      <span className="rays" />
      {/* anneaux PDA concentriques derrière le symbole */}
      <span className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed opacity-50 sm:h-52 sm:w-52" style={{ borderColor: pal.ring }} />
      <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-70 sm:h-36 sm:w-36" style={{ borderColor: pal.ring }} />
      <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-md sm:h-36 sm:w-36" style={{ background: pal.glow }} />
      {/* bulles */}
      {bubbles.map((b, i) => (
        <span key={i} className="absolute rounded-full border border-white/50 bg-white/10" style={{ left: b.left, top: b.top, width: b.size, height: b.size }} />
      ))}
      {/* symbole générique de la catégorie, au centre de l'affiche */}
      <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-[0_6px_16px_rgba(0,15,35,0.65)] sm:h-24 sm:w-24">
        <PosterIcon view={view} />
      </span>
      {/* coins PDA + étiquettes d'affiche, aucun contenu dévoilé */}
      <span className="absolute left-2.5 top-2.5 font-game text-[10px] tracking-[0.22em] text-white/85">PDA · 0{index + 1}</span>
      <span className="absolute right-2.5 top-2.5 font-game text-[10px] tracking-[0.22em] text-white/70">{pal.code}</span>
      <span className="absolute bottom-2 left-2.5 h-1 w-8 rounded-full bg-[#ff9a3c]" />
      <span className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#02182b]/80 to-transparent" />
    </span>
  );
}


// Icônes ligne cyan du tiroir PDA (maquette A choisie par Quentin) :
// livre, montagnes/vagues, poisson, ombre de Léviathan, sous-marin, cristal.
function MenuIcon({ view }: { view: View }) {
  const c = { fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (view) {
    case "histoire":
      return (<svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden><path d="M24 10c-3-2.6-7-4-12-4v30c5 0 9 1.4 12 4 3-2.6 7-4 12-4V6c-5 0-9 1.4-12 4Zm0 0v30" {...c} /><circle cx="17" cy="17" r="3" {...c} strokeWidth={2} /><path d="M29 14h4M29 20h4" {...c} strokeWidth={2} /></svg>);
    case "biomes":
      return (<svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden><path d="M5 30 16 14l6 8 5-6 16 14" {...c} /><path d="M4 38c5-4 9 3 14 0s9 3 14 0 8 2 12 0" {...c} /><path d="M36 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="currentColor" stroke="none" /></svg>);
    case "creatures":
      return (<svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden><path d="M6 24c6-8 14-12 22-12 6 0 10 4 14 12-4 8-8 12-14 12-8 0-16-4-22-12Z" {...c} /><path d="M6 24 2 15M6 24l-4 9" {...c} /><circle cx="34" cy="21" r="2.2" fill="currentColor" stroke="none" /><path d="M24 14c3 3 3 17 0 20" {...c} strokeWidth={2} opacity={0.7} /></svg>);
    case "leviathans":
      return (<svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden><path d="M4 30c8-12 20-18 34-16-4 3-6 6-7 10 4 0 8 2 11 6-8 6-18 8-27 4l-9 6 3-9c-2 0-4 0-5-1Z" {...c} /><circle cx="33" cy="22" r="2" fill="currentColor" stroke="none" /><path d="M14 24c4 4 10 6 16 5" {...c} strokeWidth={2} opacity={0.7} /></svg>);
    case "vehicules":
      return (<svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden><path d="M8 30c0-6 7-10 16-10s16 4 16 10c0 4-3 6-7 6H15c-4 0-7-2-7-6Z" {...c} /><circle cx="24" cy="29" r="5" {...c} /><path d="M24 20v-6h7M40 30h5M3 30h5M15 36l-3 6M33 36l3 6" {...c} /></svg>);
    default:
      return (<svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden><path d="M24 4 36 18 30 44H18L12 18Z" {...c} /><path d="M12 18h24M24 4l-6 14 6 26 6-26-6-14" {...c} strokeWidth={2} opacity={0.8} /></svg>);
  }
}

function GameSelector({ game, setGame, lang }: { game: GameId; setGame: (g: GameId) => void; lang: Lang }) {
  const gameInfo = GAMES.find((g) => g.id === game) ?? GAMES[0]!;
  return (
    <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={lang === "fr" ? "Jeu" : "Game"}>
      {GAMES.map((g) => (
        <button
          key={g.id}
          type="button"
          role="tab"
          aria-selected={game === g.id}
          onClick={() => setGame(g.id)}
          className={`rounded-full px-4 py-2 font-game text-sm tracking-wide transition ${
            game === g.id ? "bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_0_24px_rgba(25,211,230,0.5)]" : "border border-[var(--border)] bg-[#02182b]/60 text-cyan-50 hover:bg-white/10"
          }`}
        >
          {g.label}
        </button>
      ))}
      <span className="text-sm text-cyan-100/85">{lang === "fr" ? gameInfo.planetFr : gameInfo.planetEn}</span>
    </div>
  );
}

function SectionHeader({
  title, game, setGame, lang, onBack,
}: {
  title: string; game: GameId; setGame: (g: GameId) => void; lang: Lang; onBack: () => void;
}) {
  const t = T[lang];
  const gameInfo = GAMES.find((g) => g.id === game) ?? GAMES[0]!;
  return (
    <div className="pt-24 sm:pt-28">
      <button
        type="button"
        onClick={onBack}
        className="rounded-full border border-[var(--border)] bg-[#02182b]/60 px-4 py-2 font-game text-sm tracking-wide text-cyan-50 hover:bg-white/10"
      >
        ← {t.backHome}
      </button>
      <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
        {title} <span className="text-[var(--accent)]">— {gameInfo.label}</span>
      </h2>
      <div className="mt-4">
        <GameSelector game={game} setGame={setGame} lang={lang} />
      </div>
      {game === "s2" && <p className="mt-3 max-w-xl text-sm font-semibold text-amber-200">{t.ea}</p>}
    </div>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("sub-lang") as Lang) || "fr");
  const [game, setGame] = useState<GameId>("s1");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [legal, setLegal] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<View>("home");
  const [musicOpen, setMusicOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.7);
  const ambienceRef = useRef<Ambience | null>(null);
  const t = T[lang];
  const hero = HERO[lang][game];


  useEffect(() => { localStorage.setItem("sub-lang", lang); }, [lang]);
  // Tiroir PDA : Échap ferme, le fond ne défile pas derrière.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [menuOpen]);
  useEffect(() => {
    const logo = imgUrl("logo-poisson-rose.jpg");
    if (logo) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
      link.href = logo;
    }
  }, []);
  // Musique : lecteur intégré au site (ambiance originale Web Audio).
  // Plus aucun lecteur YouTube : sur iPhone il éjectait Quentin vers
  // l'app YouTube. Ici le son naît dans le tap, reste dans la page et
  // continue pendant la navigation entre catégories.
  // openPanel : vrai uniquement au premier démarrage depuis le bouton
  // Musique. Reprendre depuis le lecteur réduit ne rouvre pas le bloc.
  const toggleMusic = useCallback(async (openPanel = false) => {
    if (!ambienceRef.current) ambienceRef.current = createAmbience(musicVolume);
    const ambience = ambienceRef.current;
    if (musicPlaying) {
      await ambience.pause();
      setMusicPlaying(false);
    } else {
      if (openPanel) setMusicOpen(true);
      await ambience.play();
      setMusicStarted(true);
      setMusicPlaying(true);
    }
  }, [musicPlaying, musicVolume]);
  // Réduire le lecteur (petite croix) : le bloc se replie en petit bouton
  // flottant SANS arrêter la musique (demandé par Quentin). Seul le
  // bouton pause coupe le son.
  const minimizeMusic = useCallback(() => {
    setMusicOpen(false);
  }, []);
  const changeVolume = useCallback((v: number) => {
    setMusicVolume(v);
    ambienceRef.current?.setVolume(v);
  }, []);
  useEffect(() => () => ambienceRef.current?.stop(), []);

  const openView = useCallback((v: View) => {
    setView(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const storyLink = useCallback((link: StoryLink) => {
    if (link.target === "creatures") { setQuery(link.query ?? ""); setFilter("all"); }
    openView(link.target as View);
  }, [openView]);

  const creatures = useMemo(
    () =>
      CREATURES.filter((c) => c.game === game)
        .filter((c) => filter === "all" || c.attitude === filter || (filter === "leviathan" && (c.attitude.startsWith("leviathan") || LEVIATHAN_KEYS.has(`${c.game}:${c.name}`))))
        .filter((c) => !query.trim() || c.name.toLowerCase().includes(query.trim().toLowerCase())),
    [game, filter, query],
  );
  const biomes = useMemo(() => BIOMES.filter((b) => b.game === game), [game]);
  const vehicles = useMemo(() => VEHICLES.filter((v) => v.game === game), [game]);

  // Fond = vrai décor de chaque jeu (captures officielles via les wikis,
  // pleine résolution d'origine 1920/2560px, possédées dans assets) :
  // Safe Shallows turquoise pour le 1, Glacial Bay arctique pour Below
  // Zero, Proteus pour le 2. Le décor n'est affiché qu'en haut du hero
  // (hauteur bornée + fondu) : l'étirer sur toute la section accueil le
  // zoomait jusqu'à le rendre flou/pixelisé en portrait (retour Quentin).
  const heroBg = imgUrl(game === "s1" ? "bg-s1.webp" : game === "bz" ? "bg-bz.webp" : "bg-s2.webp");
  const decorName = game === "s1" ? "Safe Shallows · 4546B" : game === "bz" ? "Glacial Bay · Sector Zero" : "Proteus";
  const gameInfo = GAMES.find((g) => g.id === game) ?? GAMES[0]!;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      {/* Ambiance du jeu sélectionné derrière tout le site, très voilée pour
          garder le texte lisible ; le hero montre le même décor en pleine lumière. */}
      {heroBg && (
        <div
          className="pointer-events-none fixed inset-x-0 top-0 h-[72svh] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
          aria-hidden
        >
          <img key={game} src={heroBg} alt="" className="bg-fade h-full w-full object-cover opacity-30" style={{ objectPosition: game === "bz" ? "50% 30%" : "50% 40%" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#02182b]/60 via-[#02182b]/80 to-[#02182b]" />
        </div>
      )}
      {/* ---------- Navigation ---------- */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] bg-[#02182b]/85 pt-safe backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
          <button type="button" onClick={() => openView("home")} className="flex items-center gap-2" aria-label={lang === "fr" ? "Subnautica — accueil" : "Subnautica — home"}>
            <Logo size={38} />
            <span className="font-game text-base tracking-wide sm:text-xl">SUBNAUTICA</span>
          </button>
          <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Sections">
            {t.nav.map((label, i) => (
              <button key={label} type="button" onClick={() => openView(CATEGORY_VIEWS[i]!)} aria-current={view === CATEGORY_VIEWS[i] ? "page" : undefined} className={`rounded-full px-3 py-2 font-game text-[13px] tracking-wide ${view === CATEGORY_VIEWS[i] ? "bg-[var(--accent)]/25 text-white" : "text-cyan-50/90 hover:bg-white/10"}`}>
                {label}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button type="button" onClick={() => { openView("creatures"); window.setTimeout(() => document.querySelector<HTMLInputElement>('input[type="search"]')?.focus(), 80); }} aria-label={lang === "fr" ? "Recherche de créature" : "Creature search"} className="rounded-full border border-[var(--border)] px-3 py-1.5 text-base leading-none">
              ⌕
            </button>
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="Menu PDA" aria-haspopup="dialog" aria-expanded={menuOpen} className="flex items-center gap-2 rounded-full border border-[var(--accent)]/60 px-3.5 py-1.5 font-game text-sm tracking-wide text-cyan-50 hover:bg-[var(--accent)]/15">
              <span aria-hidden className="text-base leading-none">☰</span>
              <span className="hidden sm:inline">PDA</span>
            </button>
          </div>
        </div>
      </header>

      {/* ---------- Tiroir PDA (proposition A choisie par Quentin) ----------
          Panneau latéral façon interface PDA du jeu qui glisse depuis la
          droite sur le site voilé/flouté : coins anguleux tech, bordures
          fines cyan, accents orange, jauges HUD décoratives en bas. */}
      <div
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-50 bg-[#010d1a]/60 backdrop-blur-[3px] transition-opacity duration-300 motion-reduce:transition-none ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu PDA"
        inert={!menuOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(88vw,384px)] flex-col border-l border-cyan-300/40 bg-gradient-to-b from-[#041c31]/97 via-[#02182b]/97 to-[#010f1e]/98 shadow-[-24px_0_60px_rgba(0,10,25,0.7)] transition-transform duration-300 ease-out motion-reduce:transition-none [clip-path:polygon(20px_0,100%_0,100%_100%,0_100%,0_28px)] ${menuOpen ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
      >
        {/* liseré cyan vertical façon PDA */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[3px] w-px bg-gradient-to-b from-transparent via-[var(--accent)]/70 to-transparent" />
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-4 pt-safe">
          {/* En-tête du tiroir : vrai logo poisson rose dans un anneau PDA */}
          <div className="flex items-start gap-3 pt-4">
            <button type="button" onClick={() => openView("home")} aria-label={lang === "fr" ? "Subnautica — accueil" : "Subnautica — home"} className="relative shrink-0 rounded-full p-[3px]" style={{ background: "conic-gradient(from 210deg, var(--accent) 0deg 250deg, #ff9a3c 250deg 320deg, rgba(120,220,240,0.35) 320deg 360deg)" }}>
              <span className="block rounded-full bg-[#02182b] p-[2px]">
                <Logo size={48} />
              </span>
            </button>
            <div className="min-w-0 flex-1 pt-1">
              <p className="font-game text-[19px] leading-none tracking-wide text-white">SUBNAUTICA</p>
              <p className="mt-1.5 flex items-center gap-2 text-[11px] font-bold tracking-[0.34em] text-[var(--accent)]">
                <span aria-hidden className="h-px w-4 bg-[var(--accent)]/60" />
                FAN SITE
                <span aria-hidden className="h-px w-4 bg-[var(--accent)]/60" />
              </p>
              <p className="mt-1.5 text-[11px] tracking-[0.14em] text-cyan-100/60">
                PDA {"//"} MENU · {lang === "fr" ? "fan non affilié" : "unofficial fan site"}
              </p>
            </div>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label={lang === "fr" ? "Fermer le menu" : "Close menu"} className="flex h-10 w-10 shrink-0 items-center justify-center border border-cyan-300/40 text-cyan-100 [clip-path:polygon(8px_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%,0_8px)] hover:bg-[var(--accent)]/15">
              <span aria-hidden>✕</span>
            </button>
          </div>
          <div aria-hidden className="mt-4 flex items-center gap-2">
            <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-[#ff9a3c] to-transparent" />
            <span className="h-px flex-1 bg-cyan-300/25" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-100/50">{lang === "fr" ? "FERMER" : "CLOSE"} ›</span>
          </div>

          {/* Liste des catégories */}
          <nav className="mt-3 flex flex-col gap-1.5" aria-label="Sections">
            {t.nav.map((label, i) => {
              const catView = CATEGORY_VIEWS[i]!;
              const active = view === catView;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => openView(catView)}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex items-center gap-4 px-4 py-2.5 text-left [clip-path:polygon(12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%,0_12px)] transition ${
                    active
                      ? "bg-gradient-to-r from-[var(--accent)]/30 via-[var(--accent)]/12 to-transparent shadow-[inset_0_0_0_1px_rgba(25,211,230,0.65)]"
                      : "bg-cyan-300/[0.04] shadow-[inset_0_0_0_1px_rgba(120,220,240,0.22)] hover:bg-[var(--accent)]/12"
                  }`}
                >
                  {active && <span aria-hidden className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#ff9a3c]" />}
                  <span aria-hidden className={`h-8 w-8 shrink-0 ${active ? "text-white" : "text-[var(--accent)]"}`}>
                    <MenuIcon view={catView} />
                  </span>
                  <span className={`font-game flex-1 text-[15px] tracking-wide ${active ? "text-white" : "text-cyan-50"}`}>{label}</span>
                  <span aria-hidden className={`text-lg leading-none ${active ? "text-[#ff9a3c]" : "text-[var(--accent)]/80"}`}>›</span>
                </button>
              );
            })}
          </nav>

          {/* Séparateur PDA */}
          <div aria-hidden className="mt-3.5 flex items-center gap-2">
            <span className="h-px flex-1 bg-cyan-300/20" />
            <span className="text-[8px] text-[var(--accent)]">◆</span>
            <span className="h-[3px] w-10 rounded-full bg-[#ff9a3c]/80" />
            <span className="h-px flex-1 bg-cyan-300/20" />
          </div>

          {/* Musique / Langue (aucune connexion sur ce site) */}
          <div className="mt-3 bg-cyan-300/[0.04] px-4 py-1 shadow-[inset_0_0_0_1px_rgba(120,220,240,0.22)] [clip-path:polygon(12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%,0_12px)]">
            <div className="flex items-center gap-4 py-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  if (!musicStarted) void toggleMusic(true);
                  else setMusicOpen(true);
                }}
                aria-label={t.musicOpenControls}
                className="flex min-w-0 flex-1 items-center gap-4 text-left"
              >
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center text-[var(--accent)]">
                  <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"><path d="M18 36V12l20-4v24" /><circle cx="12" cy="36" r="6" /><circle cx="32" cy="32" r="6" /></svg>
                </span>
                <span className="font-game text-[15px] tracking-wide text-cyan-50">{lang === "fr" ? "Musique" : "Music"}</span>
              </button>
              <button
                type="button"
                onClick={() => void toggleMusic()}
                aria-pressed={musicPlaying}
                aria-label={musicPlaying ? t.musicStop : t.musicPlay}
                className="flex shrink-0 items-center gap-2.5 rounded-full border border-cyan-300/30 py-1.5 pl-3 pr-2 hover:bg-[var(--accent)]/12"
              >
                <span aria-hidden className="flex h-4 items-end gap-[2.5px]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className={`w-[3px] rounded-full bg-[var(--accent)] ${musicPlaying ? "eq-bar" : ""}`} style={{ height: `${6 + ((i * 7) % 11)}px`, animationDelay: `${i * 0.14}s`, transform: musicPlaying ? undefined : "scaleY(0.35)", transformOrigin: "bottom" }} />
                  ))}
                </span>
                <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-[11px] text-[var(--on-accent)]">{musicPlaying ? "❚❚" : "▶"}</span>
              </button>
            </div>

            <div className="flex items-center gap-4 border-t border-cyan-300/15 py-2">
              <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center text-[var(--accent)]">
                <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round"><circle cx="24" cy="24" r="17" /><path d="M7 24h34M24 7c5 5 7 10 7 17s-2 12-7 17c-5-5-7-10-7-17s2-12 7-17Z" /></svg>
              </span>
              <span className="font-game flex-1 text-[15px] tracking-wide text-cyan-50">FR<span className="text-[var(--accent)]">/</span>EN</span>
              <span className="flex shrink-0 rounded-full border border-cyan-300/35 p-1" role="group" aria-label="FR / EN">
                {(["fr", "en"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    aria-label={l === "fr" ? "Français" : "English"}
                    className={`rounded-full px-4 py-1.5 font-game text-sm tracking-wide transition ${lang === l ? "bg-gradient-to-b from-cyan-200 to-[var(--accent)] text-[var(--on-accent)] shadow-[0_0_16px_rgba(25,211,230,0.55)]" : "text-cyan-100/80 hover:text-white"}`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </span>
            </div>
          </div>

          {/* Décoration HUD du jeu : jauges + profondeur, purement décoratives */}
          <div aria-hidden className="pointer-events-none relative mt-2 overflow-hidden px-1 pb-1 pt-1">
            <svg viewBox="0 0 320 130" className="h-[96px] w-full text-[var(--accent)]" preserveAspectRatio="xMidYMax meet" fill="none">
              <circle cx="78" cy="128" r="104" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 5" />
              <circle cx="78" cy="128" r="84" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="78" cy="128" r="66" stroke="#ff9a3c" strokeOpacity="0.85" strokeWidth="2.5" strokeDasharray="300 115" transform="rotate(155 78 128)" />
              <path d="M78 6v122M-20 74h196" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
              <circle cx="34" cy="52" r="3" fill="#ff9a3c" stroke="none" />
              <path d="M196 116 306 26" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <path d="M196 116c26-2 34-26 52-28 20-2 30 16 58 10" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
              <path d="M196 122h114" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 4" />
            </svg>
            <div className="absolute bottom-1 left-2 space-y-1 text-[11px] font-semibold text-cyan-100/85">
              {([["O2", 135, 9], ["H2O", 100, 7], [lang === "fr" ? "Santé" : "Health", 100, 7]] as [string, number, number][]).map(([label, value, filled]) => (
                <p key={label} className="flex items-center gap-2">
                  <span className="w-10">{label}</span>
                  <span className="flex gap-[2px]">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span key={i} className={`h-2.5 w-[5px] ${i < filled ? "bg-[var(--accent)]" : "bg-cyan-100/20"}`} />
                    ))}
                  </span>
                  <span className="text-cyan-50">{value}</span>
                </p>
              ))}
            </div>
            <p className="absolute bottom-1 right-2 text-right">
              <span className="block text-[10px] font-bold tracking-[0.22em] text-cyan-100/70">{lang === "fr" ? "PROFONDEUR" : "DEPTH"}</span>
              <span className="font-game text-sm tracking-wide text-white">-128 m</span>
            </p>
          </div>

          <p className="mt-auto flex items-center justify-between gap-3 border-t border-cyan-300/15 pb-safe pt-3 text-[10px] tracking-[0.14em] text-cyan-100/50">
            <span>PDA OS v2.4 — AL4886</span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#ff9a3c]" />
              © {lang === "fr" ? "FAN NON OFFICIEL" : "UNOFFICIAL FAN SITE"}
            </span>
          </p>
        </div>
      </aside>


      {/* ---------- Hero / accueil (début inchangé, aimé par Quentin) ---------- */}
      {view === "home" && (
      <section className="ocean-bg relative overflow-hidden pt-safe">
        {/* Décor du jeu en haut du hero seulement, hauteur bornée pour
            rester net en portrait comme en desktop, fondu vers le fond
            sombre avant la grille de catégories. Aucun flou : juste un
            voile sombre léger côté texte. */}
        {heroBg && (
          <div className="absolute inset-x-0 top-0 h-[62svh] sm:h-[86svh]" aria-hidden>
            <img
              key={game}
              src={heroBg}
              alt=""
              fetchPriority="high"
              decoding="async"
              className="bg-fade h-full w-full object-cover"
              style={{ objectPosition: game === "bz" ? "42% 32%" : game === "s2" ? "50% 42%" : "50% 40%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#02182b]/75 via-[#02182b]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#02182b]/40 via-transparent to-[var(--bg)]" />
          </div>
        )}
        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:pt-24">
          {/* Sélecteur de jeu */}
          <div className="mb-6">
            <GameSelector game={game} setGame={setGame} lang={lang} />
          </div>

          <div className="max-w-3xl">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/60 bg-[#02182b]/50 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-cyan-100">
                ◎ {hero.badge}
              </p>
              <h1 className="font-game mt-4 text-[11.5vw] leading-[1.02] tracking-wide sm:text-6xl lg:text-7xl">
                {hero.title1}
                <br />
                <span className="bg-gradient-to-b from-white to-cyan-300 bg-clip-text text-transparent">{hero.title2}</span>
              </h1>
              <div className="mt-4 h-0.5 w-16 bg-[var(--accent)]" aria-hidden />
              <p className="font-game mt-4 text-xl tracking-wide sm:text-2xl">{hero.subtitle}</p>
              <p className="mt-2 max-w-xl text-cyan-50/85">{hero.text}</p>
              {game === "s2" && (
                <p className="mt-3 max-w-xl rounded-xl border border-amber-300/50 bg-amber-400/15 px-3 py-2 text-sm font-semibold text-amber-100">{t.ea}</p>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => openView("histoire")} className="rounded-full bg-gradient-to-r from-cyan-300 to-[var(--accent)] px-6 py-3 font-bold text-[var(--on-accent)] shadow-[0_8px_28px_rgba(25,211,230,0.45)]">
                  {t.start} →
                </button>
                <button type="button" onClick={() => openView("biomes")} className="rounded-full border border-cyan-100/50 bg-[#02182b]/40 px-6 py-3 font-bold text-white hover:bg-white/10">
                  ✦ {t.exploreBiomes}
                </button>
              </div>
              <p className="mt-4 inline-block rounded-full bg-[#02182b]/55 px-2.5 py-1 text-[11px] font-semibold text-cyan-50/90">
                {t.decor} : {decorName}
              </p>
            </div>
          </div>

          {/* Catégories : l'accueil tient en hero + cette grille, chaque
              catégorie s'ouvre comme sa propre page. */}
          <h2 className="mt-10 text-2xl tracking-wide sm:text-3xl">{t.chooseCategory}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {t.cards.map(([title, text], i) => {
              const catView = CATEGORY_VIEWS[i]!;
              const count = [`${STORIES[game].chapters.length} ${t.chapters}`, `${biomes.length} ${t.entries}`, `${CREATURES.filter((c) => c.game === game).length} ${t.entries}`, `${LEVIATHANS.filter((l) => l.game === game).length} ${t.entries}`, `${vehicles.length} ${t.entries}`, `${RESOURCES[game].length} ${t.entries}`][i];
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => openView(catView)}
                  aria-label={`${title} — ${gameInfo.label}`}
                  className="glass card-hover overflow-hidden text-left"
                >
                  <CategoryPoster view={catView} game={game} index={i} />
                  <span className="block p-3.5 sm:p-4">
                    <span className="font-game block text-base leading-snug tracking-wide sm:text-xl">{title}</span>
                    <span className="mt-1 hidden text-sm text-cyan-50/80 sm:block">{text}</span>
                    <span className="mt-2 flex items-center justify-between text-sm font-bold text-[var(--accent)]">
                      <span>{count}</span>
                      <span aria-hidden>→</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </section>
      )}

      <main className="relative mx-auto max-w-7xl px-4 pb-16">
        {/* ---------- Histoire : le livre (spoiler d'abord) ---------- */}
        {view === "histoire" && (
        <section>
          <SectionHeader title={t.story} game={game} setGame={setGame} lang={lang} onBack={() => openView("home")} />
          <p className="mt-3 max-w-2xl text-[var(--dim)]">{t.storySub}</p>
          <StoryBook key={game} game={game} lang={lang} onLink={storyLink} />
        </section>

        )}

        {/* ---------- Biomes ---------- */}
        {view === "biomes" && (
        <section>
          <SectionHeader title={t.biomes} game={game} setGame={setGame} lang={lang} onBack={() => openView("home")} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {biomes.map((b) => {
              const src = imgUrl(b.img);
              return (
                <article key={b.name} className="glass card-hover overflow-hidden">
                  {src ? (
                    <img src={src} alt={b.name} loading="lazy" className="h-40 w-full object-cover" />
                  ) : (
                    <div className="ocean-bg relative flex h-40 items-end p-4">
                      <span className="font-display relative text-2xl font-black text-white/90">{b.name}</span>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-display text-lg font-extrabold">{b.name}</h3>
                    <p className="mt-1 text-sm font-bold text-[var(--accent)]">{t.depth} : {b.depth}</p>
                    {b.resources.length > 0 && (
                      <p className="mt-2 text-sm text-cyan-50/85"><span className="font-semibold">{t.resourcesLabel} :</span> {b.resources.join(", ")}</p>
                    )}
                    {b.poi.length > 0 && (
                      <p className="mt-1 text-sm text-[var(--dim)]"><span className="font-semibold">{t.poi} :</span> {b.poi.join(", ")}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        )}

        {/* ---------- Créatures / Bestiaire ---------- */}
        {view === "creatures" && (
        <section>
          <SectionHeader title={t.creatures} game={game} setGame={setGame} lang={lang} onBack={() => openView("home")} />
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search}
              aria-label={t.search}
              className="w-full rounded-full border border-[var(--border)] bg-[#02182b]/70 px-5 py-2.5 text-white placeholder:text-cyan-100/50 sm:max-w-sm"
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtre attitude">
              {[
                ["all", t.all], ["leviathan", `🐋 ${t.leviathan}`], ["passive", t.passive], ["defensive", t.defensive],
                ["aggressive", t.aggressive], ["extinct", t.extinct],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value!)}
                  aria-pressed={filter === value}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${
                    filter === value
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : value === "leviathan"
                        ? "border border-amber-300/70 bg-amber-400/15 text-amber-100 hover:bg-amber-400/25"
                        : "border border-[var(--border)] text-cyan-50 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-sm text-[var(--dim)]">{creatures.length} / {CREATURES.filter((c) => c.game === game).length}</p>
          {creatures.length === 0 && <p className="glass mt-6 p-6 text-center">{t.noResult}</p>}
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {creatures.map((c) => {
              const src = imgUrl(c.img);
              const note = lang === "fr" ? c.noteFr : c.noteEn;
              const isLeviathan = c.attitude.startsWith("leviathan") || LEVIATHAN_KEYS.has(`${c.game}:${c.name}`);
              const attLabel = isLeviathan
                ? c.attitude === "extinct" ? `${t.leviathan} · ${t.extinct}` : t.leviathan
                : c.attitude === "passive" ? t.passive : c.attitude === "defensive" ? t.defensive :
                  c.attitude === "aggressive" ? t.aggressive :
                  c.attitude === "extinct" ? t.extinct : t.attitudeUnknown;
              const attColor =
                c.attitude === "aggressive" || c.attitude === "leviathan" ? "bg-red-400/20 text-red-200 border-red-300/40" :
                isLeviathan ? "bg-amber-400/20 text-amber-100 border-amber-300/40" :
                c.attitude === "defensive" ? "bg-amber-400/20 text-amber-100 border-amber-300/40" :
                c.attitude === "extinct" ? "bg-white/10 text-slate-200 border-white/30" :
                "bg-emerald-400/15 text-emerald-100 border-emerald-300/40";
              return (
                <article key={`${c.game}-${c.name}`} className="glass card-hover flex flex-col overflow-hidden">
                  <div className="ocean-bg relative flex h-36 items-center justify-center p-3 sm:h-44">
                    {src ? (
                      <img src={src} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain drop-shadow-[0_10px_20px_rgba(0,20,40,0.5)]" />
                    ) : (
                      <span className="px-2 text-center text-xs font-semibold text-cyan-100/80">{t.noImage}</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <h3 className="font-display font-extrabold leading-tight">{c.name}</h3>
                    <span className={`mt-2 inline-block w-fit rounded-full border px-2 py-0.5 text-[11px] font-bold ${attColor}`}>{attLabel}</span>
                    {note && <p className="mt-2 text-sm text-cyan-50/85">{note}</p>}
                    {c.biomes.length > 0 && (
                      <p className="mt-auto pt-2 text-xs text-[var(--dim)]"><span className="font-semibold">{t.foundIn} :</span> {c.biomes.join(", ")}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        )}

        {/* ---------- Léviathans ---------- */}
        {view === "leviathans" && (
        <section>
          <SectionHeader title={t.leviathan} game={game} setGame={setGame} lang={lang} onBack={() => openView("home")} />
          <LeviathanScale
            game={game}
            lang={lang}
            onPick={(name) => {
              setFilter("all");
              setQuery(name);
              openView("creatures");
            }}
          />
          <button
            type="button"
            onClick={() => { setFilter("leviathan"); setQuery(""); openView("creatures"); }}
            className="mt-6 rounded-full border border-amber-300/70 bg-amber-400/15 px-5 py-2.5 font-game text-sm tracking-wide text-amber-100 hover:bg-amber-400/25"
          >
            {t.creatures} · {t.leviathan} →
          </button>
        </section>
        )}

        {/* ---------- Véhicules & bases ---------- */}
        {view === "vehicules" && (
        <section>
          <SectionHeader title={t.vehicles} game={game} setGame={setGame} lang={lang} onBack={() => openView("home")} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => {
              const src = imgUrl(v.img);
              return (
                <article key={v.name} className="glass card-hover overflow-hidden">
                  <div className="ocean-bg flex h-44 items-center justify-center p-4">
                    {src ? <img src={src} alt={v.name} loading="lazy" className="max-h-full max-w-full object-contain drop-shadow-[0_12px_24px_rgba(0,20,40,0.5)]" /> : <span className="text-xs font-semibold text-cyan-100/80">{t.noImage}</span>}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-extrabold">{v.name}</h3>
                    <p className="mt-1 text-sm font-bold text-[var(--accent)]">{t.depth} max : {v.depth}</p>
                    <p className="mt-2 text-sm text-cyan-50/85">{lang === "fr" ? v.fr : v.en}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {v.mods.map((m) => (
                        <li key={m} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-semibold text-cyan-100">{m}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="glass mt-6 p-6">
            <h3 className="font-display text-2xl font-black">{t.basesTitle}</h3>
            <p className="mt-2 max-w-3xl text-cyan-50/90">{t.basesText}</p>
          </div>
        </section>

        )}

        {/* ---------- Ressources ---------- */}
        {view === "ressources" && (
        <section>
          <SectionHeader title={t.resources} game={game} setGame={setGame} lang={lang} onBack={() => openView("home")} />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES[game].map(([nameFr, whereFr, nameEn, whereEn]) => (
              <article key={nameFr} className="glass card-hover p-4">
                <h3 className="font-display font-extrabold">{lang === "fr" ? nameFr : nameEn}</h3>
                <p className="mt-1 text-sm text-cyan-50/85"><span className="font-semibold">{t.foundIn} :</span> {lang === "fr" ? whereFr : whereEn}</p>
              </article>
            ))}
          </div>
        </section>
        )}

      </main>

      {/* ---------- Pied de page ---------- */}
      <footer className="relative border-t border-[var(--border)] bg-[#02182b]/85 pb-safe backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <p className="flex items-center gap-3">
            <Logo size={44} />
            <span className="font-game text-lg tracking-wide sm:text-xl">SUBNAUTICA</span>
          </p>
          <p className="mt-2 max-w-3xl text-sm text-[var(--dim)]">{t.footerFan}</p>
          <p className="mt-3 text-sm font-semibold">{t.discordContact}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {t.legal.map((label) => (
              <button key={label} type="button" onClick={() => setLegal(label)} className="rounded-full border border-[var(--border)] px-4 py-1.5 text-sm font-semibold hover:bg-white/10">
                {label}
              </button>
            ))}
            <span className="ml-auto text-sm text-[var(--dim)]">{t.copyright}</span>
          </div>
        </div>
      </footer>

      {/* ---------- Musique : lecteur intégré au site ----------
          Ambiance originale jouée en direct dans la page (Web Audio) :
          aucun lecteur externe, aucune redirection, elle continue
          pendant la navigation entre catégories. */}
      <div className="fixed bottom-safe-offset-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2">
        {musicOpen && (
          <div className="glass w-[min(300px,calc(100vw-2rem))] bg-[#02182b]/92 p-4 shadow-[0_16px_40px_rgba(0,15,30,0.65)]" role="group" aria-label={t.musicTitle}>
            <div className="flex items-start gap-3">
              <span aria-hidden className="flex h-10 items-end gap-[3px] rounded-xl border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-2.5 pb-2 pt-2">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`w-[3px] rounded-full bg-[var(--accent)] ${musicPlaying ? "eq-bar" : ""}`}
                    style={{ height: `${10 + (i % 3) * 5}px`, animationDelay: `${i * 0.16}s`, transform: musicPlaying ? undefined : "scaleY(0.35)", transformOrigin: "bottom" }}
                  />
                ))}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-game text-sm tracking-wide text-white">{t.musicTitle}</p>
                <p className="mt-0.5 text-xs leading-snug text-cyan-100/75">{t.musicSub}</p>
              </div>
              <button
                type="button"
                onClick={minimizeMusic}
                aria-label={t.musicClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-base font-bold leading-none text-cyan-50 hover:bg-white/10"
              >
                <span aria-hidden>⌄</span>
              </button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => void toggleMusic()}
                aria-pressed={musicPlaying}
                aria-label={musicPlaying ? t.musicStop : t.musicPlay}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-lg text-[var(--on-accent)] shadow-[0_8px_24px_rgba(25,211,230,0.45)]"
              >
                <span aria-hidden>{musicPlaying ? "❚❚" : "▶"}</span>
              </button>
              <label className="min-w-0 flex-1">
                <span className="mb-1 block text-xs font-bold text-cyan-100/80">
                  {t.volume} · {Math.round(musicVolume * 100)} %
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(musicVolume * 100)}
                  onChange={(e) => changeVolume(Number(e.target.value) / 100)}
                  aria-label={t.volume}
                  className="volume w-full"
                />
              </label>
            </div>
          </div>
        )}
        {!musicOpen && (!musicStarted ? (
          <button
            type="button"
            onClick={() => void toggleMusic(true)}
            aria-pressed={musicPlaying}
            aria-label={t.musicPlay}
            className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[#02182b]/85 px-4 py-2.5 text-sm font-bold text-cyan-50 shadow-[0_10px_30px_rgba(0,20,40,0.55)] backdrop-blur-md transition hover:bg-white/10"
          >
            <span aria-hidden>♪</span>
            {lang === "fr" ? "Musique" : "Music"}
            <span aria-hidden className="h-2 w-2 rounded-full bg-cyan-100/40" />
          </button>
        ) : (
          /* Lecteur réduit : petit bouton discret, la musique continue.
             Toucher « Musique » rouvre les contrôles (volume) ; le bouton
             rond à droite met en pause / reprend sans rouvrir le bloc. */
          <div
            className={`flex items-center gap-1 rounded-full py-1 pl-3 pr-1 text-sm font-bold shadow-[0_10px_30px_rgba(0,20,40,0.55)] backdrop-blur-md transition ${
              musicPlaying
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "border border-[var(--border)] bg-[#02182b]/85 text-cyan-50"
            }`}
          >
            <button
              type="button"
              onClick={() => setMusicOpen(true)}
              aria-label={`${t.musicOpenControls} (${musicPlaying ? (lang === "fr" ? "en lecture" : "playing") : (lang === "fr" ? "en pause" : "paused")})`}
              className="flex items-center gap-2 rounded-full px-1 py-1"
            >
              <span aria-hidden className="flex h-4 items-end gap-[2.5px]">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`w-[3px] rounded-full ${musicPlaying ? "eq-bar bg-[var(--on-accent)]" : "bg-cyan-100/50"}`}
                    style={{ height: `${8 + (i % 3) * 4}px`, animationDelay: `${i * 0.16}s`, transform: musicPlaying ? undefined : "scaleY(0.35)", transformOrigin: "bottom" }}
                  />
                ))}
              </span>
              {lang === "fr" ? "Musique" : "Music"}
            </button>
            <button
              type="button"
              onClick={() => void toggleMusic()}
              aria-pressed={musicPlaying}
              aria-label={musicPlaying ? t.musicStop : t.musicPlay}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] leading-none ${
                musicPlaying ? "bg-[#02182b]/15 text-[var(--on-accent)]" : "bg-[var(--accent)] text-[var(--on-accent)]"
              }`}
            >
              <span aria-hidden>{musicPlaying ? "❚❚" : "▶"}</span>
            </button>
          </div>
        ))}
      </div>

      {legal && <LegalModal label={legal} lang={lang} onClose={() => setLegal(null)} />}
    </div>
  );
}

function LegalModal({ label, lang, onClose }: { label: string; lang: Lang; onClose: () => void }) {
  const fr = lang === "fr";
  const isSources = label === "Sources";
  const isPrivacy = label === "Confidentialité" || label === "Privacy";
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={label}>
      <div className="glass max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-b-none bg-[#04304d]/95 p-6 sm:rounded-b-[var(--radius)]">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-2xl font-black">{label}</h2>
          <button type="button" onClick={onClose} aria-label={fr ? "Fermer" : "Close"} className="rounded-full border border-[var(--border)] px-3 py-1 font-bold">✕</button>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-cyan-50/90">
          {isSources ? (
            <>
              <p>{fr ? "Noms officiels, attitudes, biomes, profondeurs et images originales des créatures vérifiés sur les wikis communautaires :" : "Official names, attitudes, biomes, depths and original creature images verified on the community wikis:"}</p>
              <ul className="list-disc space-y-1 pl-5">
                <li><a className="text-[var(--accent)] underline" href="https://subnautica.fandom.com/wiki/Fauna" target="_blank" rel="noreferrer">Subnautica Wiki — Fauna (Subnautica + Below Zero)</a></li>
                <li><a className="text-[var(--accent)] underline" href="https://subnautica.fandom.com/wiki/Peeper" target="_blank" rel="noreferrer">Subnautica Wiki — Peeper</a></li>
                <li><a className="text-[var(--accent)] underline" href="https://subnautica.fandom.com/wiki/Storyline" target="_blank" rel="noreferrer">Subnautica Wiki — Storyline (histoire du 1 et de Below Zero)</a></li>
                <li>{fr ? "Livre d'histoire : synthèse originale écrite pour ce site à partir des faits du lore (Storyline et pages personnages/lieux du wiki Subnautica ; pages Cicada, NoA, Pioneers, Tailings, Axum, Biomods, Proteavirus et Tar Trek du wiki officiel Subnautica 2). Aucun texte de wiki recopié ; les encadrés « journal de bord » sont des résumés, pas des citations. Pour Subnautica 2 (Early Access), le livre distingue les faits confirmés des inconnues." : "Story book: an original synthesis written for this site from lore facts (Storyline and character/place pages on the Subnautica Wiki; Cicada, NoA, Pioneers, Tailings, Axum, Biomods, Proteavirus and Tar Trek pages on the official Subnautica 2 wiki). No wiki text copied; the log boxes are summaries, not quotations. For Subnautica 2 (Early Access), the book separates confirmed facts from unknowns."}</li>
                <li><a className="text-[var(--accent)] underline" href="https://wiki.subnautica.com/sn2/" target="_blank" rel="noreferrer">Wiki officiel Subnautica 2 (wiki.subnautica.com) — renders officiels des créatures, captures des biomes et des châssis du Tadpole</a></li>
                <li><a className="text-[var(--accent)] underline" href="https://subnautica2.fandom.com/wiki/Fauna" target="_blank" rel="noreferrer">Subnautica 2 Wiki (Fandom) — Fauna</a></li>
                <li><a className="text-[var(--accent)] underline" href="https://games.gg/fr/subnautica-2/guides/subnautica-2-guide-complet-de-la-flore-et-de-la-faune/" target="_blank" rel="noreferrer">games.gg — Subnautica 2, flore et faune</a></li>
                <li><a className="text-[var(--accent)] underline" href="https://www.neoseeker.com/subnautica-2/Creates" target="_blank" rel="noreferrer">Neoseeker — Subnautica 2 creatures</a></li>
              </ul>
              <p>{fr ? "Toutes les créatures des trois jeux ont leur image originale du jeu (140 sur 140), ainsi que tous les véhicules. Seules trois sous-zones de Subnautica 2 (Anemone Hills, Blighted Coral, Sparse Plains) n'ont pas encore de capture officielle sur les wikis : leur carte l'indique au lieu d'afficher un autre décor. Aucun visuel recréé ou fan-art n'est présenté comme officiel." : "Every creature from all three games has its original in-game image (140 of 140), as do all vehicles. Only three Subnautica 2 sub-zones (Anemone Hills, Blighted Coral, Sparse Plains) have no official screenshot on the wikis yet: their card says so instead of showing another place. No recreated visual or fan art is presented as official."}</p>
              <p>{fr ? "Fond du site : vrais décors de chaque jeu, qui changent avec l'onglet — Safe Shallows (Subnautica), Glacial Bay (Below Zero) et une capture officielle de Proteus (Subnautica 2), via les wikis communautaires. Le logo poisson rose est l'image fournie par Quentin, utilisée telle quelle." : "Site background: real scenery from each game, changing with the tab — Safe Shallows (Subnautica), Glacial Bay (Below Zero) and an official Proteus screenshot (Subnautica 2), via the community wikis. The pink fish logo is the image provided by Quentin, used as is."}</p>
              <p>{fr ? "Tous les titres du site en Days One (Jovanny Lemonad, licence SIL Open Font License, auto-hébergée) : c'est la typographie du logo du jeu." : "All site titles set in Days One (Jovanny Lemonad, SIL Open Font License, self-hosted): the typeface of the game's logo."} <a className="text-[var(--accent)] underline" href="https://fontmeme.com/subnautica-video-game-font/" target="_blank" rel="noreferrer">FontMeme — Subnautica font</a></p>
              <p>{fr ? "Musique du lecteur intégré : ambiance sous-marine originale créée pour ce site et jouée directement dans la page, pour ne jamais te renvoyer vers une autre application. Ce n'est pas la bande originale du jeu. L'OST de Subnautica, composée par Simon Chylinski, s'écoute ici (lien fourni par Quentin) :" : "Music in the built-in player: an original underwater ambience created for this site and played right in the page, so it never sends you to another app. It is not the game's soundtrack. The Subnautica OST, composed by Simon Chylinski, can be heard here (link provided by Quentin):"} <a className="text-[var(--accent)] underline" href="https://youtu.be/aT9_-P7N950" target="_blank" rel="noreferrer">SUBNAUTICA - Full Soundtrack OST - Music by Simon Chylinski</a></p>
              <p>{fr ? "Échelle des Léviathans : longueurs vérifiées sur les wikis (champs « length » des fiches) ; aucune taille inventée — quand elle est inconnue (Sea Treader, Ancient Floater, Gargantuan Fossil, Léviathans de Subnautica 2 en Early Access), c'est indiqué. Mise en page inspirée de la célèbre affiche de comparaison de tailles, sans la republier : seules les images originales des wikis sont utilisées." : "Leviathan scale: lengths verified on the wikis (infobox “length” fields); no invented sizes — when unknown (Sea Treader, Ancient Floater, Gargantuan Fossil, Subnautica 2 Leviathans in Early Access), it says so. Layout inspired by the famous size-comparison poster, without republishing it: only the wikis' original images are used."}</p>
              <p>{fr ? "Site fan non affilié à Unknown Worlds Entertainment ni Krafton." : "Fan site not affiliated with Unknown Worlds Entertainment or Krafton."}</p>
            </>
          ) : isPrivacy ? (
            <>
              <p>{fr ? "Aucun compte, aucune connexion, aucun e-mail demandé. Tes préférences d'affichage (langue, lecture du livre d'histoire) restent dans ton navigateur." : "No account, no sign-in, no email requested. Your display preferences (language, story-book reading) stay in your browser."}</p>
              <p>{fr ? "Aucun traceur publicitaire, aucune revente de données. Contact : Discord tintin_001." : "No advertising trackers, no data resale. Contact: Discord tintin_001."}</p>
            </>
          ) : (
            <>
              <p>{fr ? "Guide fan gratuit, fourni tel quel, sans garantie. Les informations de Subnautica 2 (Early Access) peuvent devenir obsolètes à chaque mise à jour." : "Free fan guide, provided as is, without warranty. Subnautica 2 (Early Access) information may become outdated with each update."}</p>
              <p>{fr ? "Subnautica, Below Zero et Subnautica 2 appartiennent à Unknown Worlds Entertainment / Krafton. Ce site n'est ni affilié ni approuvé par eux." : "Subnautica, Below Zero and Subnautica 2 belong to Unknown Worlds Entertainment / Krafton. This site is neither affiliated with nor endorsed by them."}</p>
            </>
          )}
          <p className="text-[var(--dim)]">© Quentin</p>
        </div>
      </div>
    </div>
  );
}

