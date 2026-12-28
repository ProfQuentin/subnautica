// Léviathans des trois jeux — listes et longueurs vérifiées sur les wikis
// (subnautica.fandom.com / subnautica2.fandom.com, champs « length » des
// infobox et fiches PDA). lengthM = null quand aucune taille officielle
// n'est publiée : l'interface l'indique au lieu d'inventer un chiffre.
// Vue « échelle » inspirée de la célèbre affiche de comparaison de tailles
// (mise en page seulement ; images originales des wikis, pas l'affiche).
import type { GameId } from "./data";

export interface LeviathanEntry {
  game: GameId;
  /** Nom exact dans CREATURES (renvoi vers la fiche du bestiaire). */
  name: string;
  /** Longueur utilisée pour l'échelle visuelle, en mètres. */
  lengthM: number | null;
  labelFr: string;
  labelEn: string;
  extinct?: boolean;
}

export const LEVIATHANS: LeviathanEntry[] = [
  // --- Subnautica ---
  { game: "s1", name: "Reefback Leviathan", lengthM: 30, labelFr: "plus de 30 m", labelEn: "over 30 m" },
  { game: "s1", name: "Reaper Leviathan", lengthM: 55, labelFr: "55 m", labelEn: "55 m" },
  { game: "s1", name: "Ghost Leviathan Juvenile", lengthM: 67, labelFr: "67 m", labelEn: "67 m" },
  { game: "s1", name: "Ghost Leviathan", lengthM: 107, labelFr: "107 m", labelEn: "107 m" },
  { game: "s1", name: "Sea Dragon Leviathan", lengthM: 112, labelFr: "112 m", labelEn: "112 m" },
  { game: "s1", name: "Sea Emperor Leviathan", lengthM: 180, labelFr: "160 à 200 m", labelEn: "160–200 m" },
  { game: "s1", name: "Sea Treader Leviathan", lengthM: null, labelFr: "", labelEn: "" },
  { game: "s1", name: "Ancient Floater", lengthM: null, labelFr: "", labelEn: "" },
  { game: "s1", name: "Gargantuan Fossil", lengthM: null, labelFr: "", labelEn: "", extinct: true },
  // --- Below Zero ---
  { game: "bz", name: "Glow Whale", lengthM: 30, labelFr: "30 m", labelEn: "30 m" },
  { game: "bz", name: "Chelicerate", lengthM: 40, labelFr: "40 m", labelEn: "40 m" },
  { game: "bz", name: "Shadow Leviathan", lengthM: 60, labelFr: "60 m", labelEn: "60 m" },
  { game: "bz", name: "Void Chelicerate", lengthM: 65, labelFr: "65 m", labelEn: "65 m" },
  { game: "bz", name: "Ice Worm", lengthM: 95, labelFr: "95 m", labelEn: "95 m" },
  { game: "bz", name: "Ventgarden", lengthM: 110, labelFr: "110 m de haut", labelEn: "110 m tall" },
  { game: "bz", name: "Frozen Leviathan", lengthM: 150, labelFr: "≈ 150 m avec la queue (≈ 70 m sans)", labelEn: "≈150 m with tail (≈70 m without)", extinct: true },
  // --- Subnautica 2 (Early Access : aucune longueur officielle publiée) ---
  { game: "s2", name: "Collector Leviathan", lengthM: null, labelFr: "", labelEn: "" },
  { game: "s2", name: "Shiver Leviathan", lengthM: null, labelFr: "", labelEn: "" },
  { game: "s2", name: "Shiver Male", lengthM: null, labelFr: "", labelEn: "" },
  { game: "s2", name: "Deepwing Brooder", lengthM: null, labelFr: "", labelEn: "" },
  { game: "s2", name: "Great Jaw", lengthM: null, labelFr: "", labelEn: "" },
];

export const LEVIATHAN_KEYS = new Set(LEVIATHANS.map((l) => `${l.game}:${l.name}`));
