// Le livre d'histoire des trois jeux — synthèse originale écrite pour ce
// site à partir des faits du lore (wiki Subnautica « Storyline », pages
// personnages/lieux, wiki officiel Subnautica 2) ; voir page Sources.
// Aucun texte de wiki recopié, aucune citation présentée comme verbatim :
// les encadrés « journal de bord » sont des résumés. Images : uniquement
// les captures et rendus officiels déjà présents dans le site.
import type { GameId } from "./data";

export interface StoryLink { label: string; target: "biomes" | "creatures" | "vehicules"; query?: string }
export interface StoryImage {
  img: string;
  captionFr: string;
  captionEn: string;
  /** scene = capture de décor (pleine largeur) ; render = créature/véhicule détouré */
  kind: "scene" | "render";
}
export interface Chapter {
  kickerFr: string; kickerEn: string;
  titleFr: string; titleEn: string;
  paragraphsFr: string[];
  paragraphsEn: string[];
  images: StoryImage[];
  journal?: { labelFr: string; labelEn: string; textFr: string; textEn: string };
  links: StoryLink[];
}
export interface GameStory {
  titleFr: string; titleEn: string;
  subtitleFr: string; subtitleEn: string;
  coverImg: string;
  coverCaptionFr: string; coverCaptionEn: string;
  introFr: string; introEn: string;
  chapters: Chapter[];
}

export const STORIES: Record<GameId, GameStory> = {
  s1: {
    titleFr: "Le naufragé de 4546B",
    titleEn: "The castaway of 4546B",
    subtitleFr: "Subnautica — l'histoire complète",
    subtitleEn: "Subnautica — the complete story",
    coverImg: "bg-s1.webp",
    coverCaptionFr: "Décor officiel du jeu : les Safe Shallows, là où tout commence.",
    coverCaptionEn: "Official in-game scenery: the Safe Shallows, where it all begins.",
    introFr: "Un vaisseau abattu par une arme que personne ne comprend, un seul survivant, et un océan qui cache la raison pour laquelle personne ne peut repartir. Voici l'histoire de Ryley Robinson — mais elle commence mille ans avant lui, avec une civilisation disparue, une bactérie et un très vieux Léviathan qui n'a jamais cessé d'espérer.",
    introEn: "A ship shot down by a weapon nobody understands, a single survivor, and an ocean hiding the reason why no one can leave. This is Ryley Robinson's story — but it begins a thousand years before him, with a vanished civilisation, a bacterium, and a very old Leviathan that never stopped hoping.",
    chapters: [
      {
        kickerFr: "Environ mille ans avant le crash · 4546B",
        kickerEn: "About a thousand years before the crash · 4546B",
        titleFr: "Les Architects et la bactérie",
        titleEn: "The Architects and the bacterium",
        paragraphsFr: [
          "Bien avant que les humains ne regardent vers les étoiles, une civilisation cybernétique, les Architects, sillonnait la galaxie. En étendant leur réseau de mondes, ils tombèrent sur une bactérie d'une agressivité inouïe : le Kharaa. Une défaillance de leurs protocoles de quarantaine laissa la maladie atteindre leurs mondes centraux. Le bilan conservé dans leurs archives dépasse 143 milliards de morts. Les Architects mirent leurs propres planètes sous quarantaine et cherchèrent un remède loin de chez eux, sur des mondes isolés. L'un d'eux était 4546B, une planète presque entièrement couverte d'océan.",
          "Dans le Cratère, un volcan sous-marin éteint devenu un écosystème à part, ils bâtirent un réseau d'installations : un laboratoire de recherche sur la maladie, une centrale géothermique au fond des zones de lave, des caches où stocker leurs esprits, des arches de téléportation — et, sur l'île montagneuse, une plateforme de quarantaine armée d'un canon capable d'abattre tout vaisseau qui approcherait ou tenterait de partir. Pour contenir l'infection dans l'océan, ils fabriquèrent aussi les Warpers, des créatures biomécaniques chargées de traquer et d'éliminer les animaux infectés.",
          "Puis vint la découverte qui changea tout : le Sea Emperor Leviathan, le plus grand animal connu de la planète, produisait naturellement une substance, l'Enzyme 42, qui rendait immunisé contre le Kharaa. Les Architects construisirent au plus profond du Cratère une installation de confinement et y enfermèrent une Sea Emperor âgée de 1 600 ans, avec ses sept œufs. Mais l'espoir tourna court : trop vieille, elle ne produisait plus qu'une enzyme instable, insuffisante comme remède durable. Les Architects se tournèrent vers les œufs, persuadés qu'un jeune spécimen produirait l'enzyme stable. La mère tenta de leur parler par télépathie, de leur expliquer que forcer l'éclosion ne marcherait pas. Selon ses propres mots, plus tard : ils ne pouvaient pas l'entendre. Un œuf fut disséqué, et le petit mourut.",
          "Pour comprendre comment faire éclore les œufs restants, les Architects volèrent l'œuf d'un Sea Dragon Leviathan et l'emportèrent dans leur laboratoire. La mère suivit la trace de son œuf et chargea l'installation à coups de tête jusqu'à la faire s'effondrer dans les profondeurs. Les sept Architects présents moururent, le Sea Dragon succomba à ses blessures — et le Kharaa, jusque-là contenu, se répandit dans tout l'océan. Les Architects déclenchèrent la quarantaine planétaire, éteignirent les arches, activèrent le canon, puis transférèrent leurs esprits dans des caches et disparurent. La maladie ravagea 4546B : des espèces entières s'éteignirent, dont tous les Sea Emperors libres, privés de leur nourriture. Il ne resta que la prisonnière des profondeurs et ses cinq œufs dans l'incubateur. Alors, patiemment, elle dressa de minuscules poissons, les Peepers, à transporter de petites doses d'Enzyme 42 par les conduits alien jusqu'à la surface, pour ralentir l'épidémie. Pendant mille ans, le plus petit poisson du Cratère a porté l'espoir de toute la planète.",
        ],
        paragraphsEn: [
          "Long before humans looked to the stars, a cybernetic civilisation, the Architects, travelled the galaxy. Expanding their network of worlds, they stumbled on a bacterium of terrifying aggressiveness: Kharaa. A failure in their quarantine protocols let the disease reach their core worlds. The toll preserved in their archives exceeds 143 billion dead. The Architects quarantined their own planets and searched for a cure far from home, on isolated worlds. One of them was 4546B, a planet almost entirely covered by ocean.",
          "In the Crater, an extinct underwater volcano turned self-contained ecosystem, they built a network of facilities: a disease research laboratory, a geothermal plant deep in the lava zones, caches to store their minds, teleportation arches — and, on the mountain island, a quarantine platform armed with a cannon able to shoot down any ship that approached or tried to leave. To contain the infection in the ocean, they also built the Warpers, biomechanical creatures tasked with hunting and killing infected animals.",
          "Then came the discovery that changed everything: the Sea Emperor Leviathan, the largest known animal on the planet, naturally produced a substance, Enzyme 42, that granted immunity to Kharaa. Deep below the Crater, the Architects built a containment facility and locked inside it a 1,600-year-old Sea Emperor with her seven eggs. But hope ran short: too old, she produced only an unstable enzyme, useless as a lasting cure. The Architects turned to the eggs, convinced a young specimen would produce the stable enzyme. The mother tried to speak to them telepathically, to explain that forcing the eggs to hatch would not work. In her own later words: they could not hear. One egg was dissected, and the baby died.",
          "To learn how to hatch the remaining eggs, the Architects stole a Sea Dragon Leviathan's egg and took it to their laboratory. The mother tracked her egg and rammed the facility until it collapsed into the depths. The seven Architects present died, the Sea Dragon succumbed to its wounds — and Kharaa, until then contained, spread through the whole ocean. The Architects triggered the planetary quarantine, shut down the arches, activated the cannon, then transferred their minds into caches and vanished. The disease ravaged 4546B: whole species died out, including every free Sea Emperor, starved of their food. Only the prisoner of the depths remained, with her five eggs in the incubator. So, patiently, she trained tiny fish, the Peepers, to carry small doses of Enzyme 42 through the alien vents to the surface, slowing the epidemic. For a thousand years, the smallest fish in the Crater carried the hope of an entire planet.",
        ],
        images: [
          { img: "creatures/s1-sea-emperor-leviathan.webp", kind: "render", captionFr: "Le Sea Emperor Leviathan, render officiel du jeu : la dernière de son espèce, gardienne de l'Enzyme 42.", captionEn: "The Sea Emperor Leviathan, official game render: the last of her kind, keeper of Enzyme 42." },
          { img: "creatures/s1-peeper.webp", kind: "render", captionFr: "Le Peeper, render officiel : messager minuscule de l'enzyme, héros discret de cette histoire.", captionEn: "The Peeper, official render: tiny messenger of the enzyme, quiet hero of this story." },
        ],
        journal: {
          labelFr: "Archive des Architects · résumé",
          labelEn: "Architect archive · summary",
          textFr: "Contagion Kharaa : plus de 143 milliards de morts confirmés. Quarantaine des mondes centraux. Recherche d'un remède délocalisée sur des mondes isolés, dont 4546B.",
          textEn: "Kharaa contagion: over 143 billion confirmed deaths. Core worlds quarantined. Cure research moved to isolated worlds, including 4546B.",
        },
        links: [
          { label: "Sea Emperor Leviathan", target: "creatures", query: "Sea Emperor Leviathan" },
          { label: "Peeper", target: "creatures", query: "Peeper" },
          { label: "Warper", target: "creatures", query: "Warper" },
        ],
      },
      {
        kickerFr: "Dix ans avant l'Aurora · le Cratère",
        kickerEn: "Ten years before the Aurora · the Crater",
        titleFr: "Le Degasi, premiers naufragés",
        titleEn: "The Degasi, the first castaways",
        paragraphsFr: [
          "Le canon de quarantaine dormait depuis des siècles quand un vaisseau humain frôla 4546B pour la première fois : le Degasi, propriété de la famille Torgal. Abattu sans sommation, il s'écrasa dans le Cratère. Trois personnes survécurent : Paul Torgal, le patriarche, son fils Bart, jeune biologiste curieux de tout, et Marguerit Maida, mercenaire engagée pour protéger le vaisseau des pirates. Sous une pluie torrentielle, ils attendirent des jours dans leurs capsules avant d'apercevoir une île qui flottait sur l'océan, portée par d'immenses créatures. Ils y construisirent leurs premières bases avec les débris du Degasi.",
          "L'île flottante ne suffit pas longtemps. Un glissement de terrain, les pluies, et surtout le tempérament de Marguerit — qui voulait descendre, toujours plus profond, pour comprendre qui les avait abattus — les poussèrent dans la Jellyshroom Cave, puis, des mois plus tard, dans le Deep Grand Reef, au bord des abysses. Paul voulait rester en surface ; Bart voulait étudier ; Marguerit voulait survivre et se battre. C'est elle qui trouvait les tablettes alien, elle qui rapportait des spécimens à Bart, elle qui affrontait les Stalkers à mains nues pour leurs dents. Et c'est Bart qui, le premier, comprit la vérité : ils étaient infectés par quelque chose qui ne figurait dans aucune base de données humaine.",
          "Bart étudiait la faune pour trouver une réponse, mais ses spécimens arrivaient morts ou mourants, et la maladie progressait. Dans un geste désespéré, Marguerit traîna jusqu'à leur base un Reaper Leviathan presque mort pour que Bart puisse l'étudier. Elle n'avait pas vu le second Reaper qui l'avait suivie. La créature déchira la base. Paul nagea vers une lumière dans le noir — sans doute un Mesmer — et disparut. Bart s'enfuit vers les eaux peu profondes. Marguerit, elle, fut aperçue une dernière fois accrochée au cou du Reaper, un éclat de métal planté dans sa chair, refusant de lâcher.",
          "Bart survécut un temps, seul : il se construisit une base, un Seamoth, et revint même sur l'île flottante écrire son dernier journal. Tout laisse penser que le Kharaa finit par l'emporter. Quant à Marguerit… son histoire ne s'arrête pas là. Mais ça, c'est le livre suivant. Retiens seulement ceci : quand l'Aurora arrivera dix ans plus tard, les bases abandonnées des Degasi seront les premières preuves que quelqu'un a vécu — et est mort — dans le Cratère avant Ryley.",
        ],
        paragraphsEn: [
          "The quarantine cannon had slept for centuries when a human ship first skimmed 4546B: the Degasi, owned by the Torgal family. Shot down without warning, it crashed into the Crater. Three people survived: Paul Torgal, the patriarch, his son Bart, a young biologist curious about everything, and Marguerit Maida, a mercenary hired to protect the ship from pirates. Under torrential rain, they waited for days in their pods before spotting an island floating on the ocean, held up by immense creatures. There they built their first bases from the Degasi's wreckage.",
          "The floating island was not enough for long. A landslide, the rains, and above all Marguerit's temperament — she wanted to go down, ever deeper, to learn who had shot them down — pushed them into the Jellyshroom Cave, then, months later, into the Deep Grand Reef, at the edge of the abyss. Paul wanted to stay near the surface; Bart wanted to study; Marguerit wanted to survive and fight. She was the one who found the alien tablets, who brought Bart his specimens, who wrestled Stalkers bare-handed for their teeth. And Bart was the first to grasp the truth: they were infected with something that appeared in no human database.",
          "Bart studied the wildlife for an answer, but his specimens arrived dead or dying, and the disease advanced. In a desperate move, Marguerit dragged a near-dead Reaper Leviathan back to their base so Bart could study it. She had not seen the second Reaper that had followed her. The creature tore the base apart. Paul swam toward a light in the dark — likely a Mesmer — and vanished. Bart fled to the shallows. Marguerit was last seen clinging to the Reaper's neck, a shard of metal planted in its flesh, refusing to let go.",
          "Bart survived a while, alone: he built himself a base, a Seamoth, and even returned to the floating island to write his final log. Everything suggests Kharaa eventually took him. As for Marguerit… her story does not end there. But that is the next book. Remember only this: when the Aurora arrives ten years later, the Degasi's abandoned bases will be the first proof that someone lived — and died — in the Crater before Ryley.",
        ],
        images: [
          { img: "biomes/s1-floating-island.webp", kind: "scene", captionFr: "La Floating Island, capture officielle : premier refuge des Degasi, au-dessus des abysses.", captionEn: "The Floating Island, official screenshot: the Degasi's first refuge, above the abyss." },
          { img: "creatures/s1-reaper-leviathan.webp", kind: "render", captionFr: "Le Reaper Leviathan, render officiel : celui qui a détruit la dernière base des Degasi.", captionEn: "The Reaper Leviathan, official render: the one that destroyed the Degasi's last base." },
        ],
        journal: {
          labelFr: "Journal de Bart Torgal · résumé",
          labelEn: "Bart Torgal's log · summary",
          textFr: "Nous sommes infectés par quelque chose d'inconnu. Tout l'écosystème l'est. Il faut comprendre avant que la maladie ne nous emporte.",
          textEn: "We are infected with something unknown. The whole ecosystem is. We must understand before the disease takes us.",
        },
        links: [
          { label: "Floating Island", target: "biomes" },
          { label: "Jellyshroom Cave", target: "biomes" },
          { label: "Reaper Leviathan", target: "creatures", query: "Reaper Leviathan" },
        ],
      },
      {
        kickerFr: "Le jour du crash · orbite de 4546B",
        kickerEn: "Crash day · orbit of 4546B",
        titleFr: "L'Aurora tombe du ciel",
        titleEn: "The Aurora falls from the sky",
        paragraphsFr: [
          "L'Aurora était un vaisseau capital d'Alterra, l'une des plus grandes corporations de la galaxie, avec 157 personnes à bord. Sa mission officielle : rejoindre le bras d'Ariadne pour y construire une nouvelle porte de phase. Sa mission secrète, connue de quelques officiers seulement : survoler 4546B et retrouver la trace du Degasi, disparu dix ans plus tôt. Personne à bord ne s'attendait vraiment à trouver quoi que ce soit. Le vaisseau devait simplement frôler l'atmosphère de la planète, le temps d'une manœuvre de fronde gravitationnelle.",
          "Le canon de quarantaine, lui, ne dormait pas. Il détecta l'Aurora, tira, et le vaisseau en feu se disloqua dans le ciel de 4546B avant de s'écraser dans le Cratère. L'évacuation fut chaotique : entre 29 et 44 personnes parvinrent à s'éjecter dans les capsules de sauvetage numérotées de 1 à 25. Dix seulement atteignirent la surface de l'océan. Parmi elles, la capsule 5, occupée par Ryley Robinson, chef de maintenance des systèmes non essentiels — autrement dit, l'homme le moins important du vaisseau. Pendant la descente, un panneau mal fixé le frappa à la tête. Il resta inconscient trois heures.",
          "Trois heures. C'est le temps qu'il fallut pour que tous les autres survivants meurent. Quand Ryley se réveilla, sa capsule flottait dans les Safe Shallows, un lagon turquoise peuplé de poissons paisibles, avec à l'horizon l'épave fumante de l'Aurora. Son PDA lui fit le résumé de la situation avec le calme froid des machines : planète océan, faune inconnue, aucun secours en route. Il lui restait un fabricateur, quelques rations, et tout un océan à apprendre. Le naufragé le plus improbable de l'histoire d'Alterra venait de commencer son premier jour sur 4546B.",
          "Ce que Ryley ignorait, c'est qu'il était déjà infecté. Le Kharaa était dans l'eau, dans l'air, dans chaque poisson qu'il mangerait. Seule l'enzyme instable transportée par les Peepers ralentissait la maladie dans son corps — comme elle le faisait pour tout l'écosystème depuis mille ans. Le compte à rebours avait commencé dès la première gorgée d'eau de mer, même s'il ne le saurait que bien plus tard, au fond d'un laboratoire alien.",
        ],
        paragraphsEn: [
          "The Aurora was an Alterra capital ship, one of the largest corporations in the galaxy, with 157 people aboard. Its official mission: reach the Ariadne Arm to build a new phase gate. Its secret mission, known to only a few officers: fly by 4546B and find traces of the Degasi, missing for ten years. Nobody aboard truly expected to find anything. The ship was only meant to skim the planet's atmosphere for a gravitational slingshot manoeuvre.",
          "The quarantine cannon, however, was not asleep. It detected the Aurora, fired, and the burning ship broke apart in 4546B's sky before crashing into the Crater. The evacuation was chaos: between 29 and 44 people managed to eject in lifepods numbered 1 to 25. Only ten reached the ocean's surface. Among them, Lifepod 5, carrying Ryley Robinson, Non-Essential Systems Maintenance Chief — in other words, the least important man on the ship. During descent, a loose panel struck his head. He stayed unconscious for three hours.",
          "Three hours. That is how long it took for every other survivor to die. When Ryley woke, his pod floated in the Safe Shallows, a turquoise lagoon of peaceful fish, with the Aurora's smoking wreck on the horizon. His PDA summarised the situation with a machine's cold calm: ocean planet, unknown wildlife, no rescue on the way. He had a fabricator, a few rations, and a whole ocean to learn. The most unlikely castaway in Alterra's history had just begun his first day on 4546B.",
          "What Ryley did not know was that he was already infected. Kharaa was in the water, in the air, in every fish he would eat. Only the unstable enzyme carried by the Peepers slowed the disease in his body — as it had for the whole ecosystem for a thousand years. The countdown had begun with his first mouthful of seawater, even if he would only learn it much later, at the bottom of an alien laboratory.",
        ],
        images: [
          { img: "biomes/s1-safe-shallows.webp", kind: "scene", captionFr: "Les Safe Shallows, capture officielle : le lagon où Ryley se réveille, seul.", captionEn: "The Safe Shallows, official screenshot: the lagoon where Ryley wakes up, alone." },
          { img: "biomes/s1-crash-zone.webp", kind: "scene", captionFr: "La Crash Zone, capture officielle : les eaux troubles autour de l'épave de l'Aurora.", captionEn: "The Crash Zone, official screenshot: the murky waters around the Aurora's wreck." },
        ],
        journal: {
          labelFr: "PDA de Ryley · résumé",
          labelEn: "Ryley's PDA · summary",
          textFr: "Capsule 5 à la surface. Un seul occupant conscient. L'Aurora est perdue. Priorité : eau, nourriture, et comprendre où je suis.",
          textEn: "Lifepod 5 on the surface. One conscious occupant. The Aurora is lost. Priority: water, food, and understanding where I am.",
        },
        links: [
          { label: "Safe Shallows", target: "biomes" },
          { label: "Crash Zone", target: "biomes" },
          { label: "Seaglide", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Les premiers jours · le Cratère",
        kickerEn: "The first days · the Crater",
        titleFr: "Des voix à la radio, puis le silence",
        titleEn: "Voices on the radio, then silence",
        paragraphsFr: [
          "La radio de la capsule 5 se mit à recevoir des signaux. Un par un, les messages des autres capsules racontèrent l'histoire des survivants de l'Aurora — toujours avec quelques heures de retard, toujours trop tard. Ozzy, de la capsule 17, parlait encore de la cafétéria du vaisseau. D'autres signaux menaient à des capsules éventrées au fond de l'eau, leurs occupants emportés par les créatures du Cratère. L'officier médical Danby, dans la capsule 12, décrivit ses symptômes : des pustules vertes lumineuses sur la peau, apparues en trois heures à peine. Ryley ne le savait pas encore, mais c'était le Kharaa, et Danby mourut avant qu'il puisse le rejoindre. Chaque coordonnée radio était une tombe à visiter, et parfois un plan de construction à récupérer sur les débris.",
          "Pendant ce temps, l'Aurora agonisait. Son réacteur, endommagé dans le crash, finit par exploser, irradiant les eaux autour de l'épave. Si Ryley voulait explorer le vaisseau — et il le devait, car c'était là que se trouvaient les plans des véhicules et, peut-être, un moyen de partir — il lui fallait une combinaison anti-radiation et de quoi réparer le cœur du réacteur avant que la contamination ne s'étende à tout le Cratère. Le chemin passait par la Crash Zone, territoire d'un Reaper Leviathan qui avait élu domicile autour de l'épave.",
          "À l'intérieur, l'Aurora était un mausolée de couloirs inondés et de salles éventrées : la baie des Seamoth, celle des Prawn Suit, les quartiers de l'équipage, et tout au fond, la salle du réacteur où Ryley colmata les brèches une à une, sous les alarmes. Dans les quartiers du capitaine, il trouva le plan de la fusée d'évacuation Neptune. Un moyen de partir existait donc. Restait à savoir si la planète le laisserait faire.",
          "Un message d'Alterra arriva enfin, capté par la radio : la corporation avait reçu le signal de détresse, mais aucun secours ne viendrait avant longtemps. Le message se terminait par un rappel glaçant de la politique maison : toute ressource utilisée sur 4546B serait facturée à Ryley. Même naufragé au bout de la galaxie, un employé d'Alterra restait un client. Ryley continua donc seul : construire une base, descendre plus profond, et chercher pourquoi un vaisseau capital avait été abattu par une arme qui n'aurait pas dû exister.",
        ],
        paragraphsEn: [
          "Lifepod 5's radio began receiving signals. One by one, messages from the other pods told the story of the Aurora's survivors — always a few hours late, always too late. Ozzy, from Lifepod 17, was still talking about the ship's cafeteria. Other signals led to pods torn open on the seabed, their occupants taken by the Crater's creatures. Medical Officer Danby, in Lifepod 12, described his symptoms: glowing green pustules on his skin, appearing in barely three hours. Ryley did not know it yet, but it was Kharaa, and Danby died before Ryley could reach him. Every radio coordinate was a grave to visit, and sometimes a blueprint to salvage from the debris.",
          "Meanwhile, the Aurora was dying. Its reactor, damaged in the crash, eventually exploded, irradiating the waters around the wreck. If Ryley wanted to explore the ship — and he had to, for the vehicle blueprints and perhaps a way off the planet were inside — he needed a radiation suit and the means to repair the drive core before contamination spread across the whole Crater. The way in crossed the Crash Zone, territory of a Reaper Leviathan that had made its home around the wreck.",
          "Inside, the Aurora was a mausoleum of flooded corridors and torn-open rooms: the Seamoth bay, the Prawn Suit bay, the crew quarters, and at the very bottom, the reactor room where Ryley sealed the breaches one by one under the alarms. In the captain's quarters he found the blueprint for the Neptune escape rocket. A way home existed, then. The question was whether the planet would let him use it.",
          "A message from Alterra finally arrived over the radio: the corporation had received the distress call, but no rescue would come for a long time. The message ended with a chilling reminder of company policy: every resource used on 4546B would be billed to Ryley. Even shipwrecked at the edge of the galaxy, an Alterra employee remained a customer. So Ryley carried on alone: build a base, dive deeper, and find out why a capital ship had been shot down by a weapon that should not exist.",
        ],
        images: [
          { img: "biomes/s1-grassy-plateaus.webp", kind: "scene", captionFr: "Les Grassy Plateaus, capture officielle : sur la route des capsules perdues.", captionEn: "The Grassy Plateaus, official screenshot: on the way to the lost lifepods." },
          { img: "vehicles/s1-seamoth.webp", kind: "render", captionFr: "Le Seamoth, render officiel : le petit sous-marin qui ouvre les profondeurs à Ryley.", captionEn: "The Seamoth, official render: the little submersible that opens the depths to Ryley." },
        ],
        journal: {
          labelFr: "Signal radio, capsule 12 · résumé",
          labelEn: "Radio signal, Lifepod 12 · summary",
          textFr: "Officier médical Danby : symptômes inconnus, pustules vertes apparues en quelques heures. Il demande de l'aide. Personne n'arrivera à temps.",
          textEn: "Medical Officer Danby: unknown symptoms, green pustules within hours. He asks for help. Nobody will arrive in time.",
        },
        links: [
          { label: "Grassy Plateaus", target: "biomes" },
          { label: "Seamoth", target: "vehicules" },
          { label: "Reaper Leviathan", target: "creatures", query: "Reaper Leviathan" },
        ],
      },
      {
        kickerFr: "Environ une semaine après le crash · Mountain Island",
        kickerEn: "About a week after the crash · Mountain Island",
        titleFr: "Le Sunbeam et le canon",
        titleEn: "The Sunbeam and the cannon",
        paragraphsFr: [
          "Puis, un jour, la radio apporta une vraie bonne nouvelle. Le Sunbeam, un petit vaisseau de transport de passage dans le secteur, avait capté le signal de détresse. Son capitaine, Avery Quinn, promit de venir chercher Ryley : rendez-vous sur la Mountain Island, la seule terre émergée du Cratère avec l'île flottante, où le Sunbeam pourrait se poser. Pour la première fois depuis le crash, Ryley avait une date, un lieu, une raison d'espérer. Il traversa le Cratère jusqu'à l'île, grimpa ses pentes rocailleuses au milieu des Cave Crawlers, et attendit en regardant le ciel.",
          "Le Sunbeam apparut, descendit vers l'île… et la montagne s'ouvrit. La structure alien qui couronnait l'île n'était pas une ruine : c'était le canon de quarantaine des Architects, et il tira. Sous les yeux de Ryley, le vaisseau de secours explosa en plein ciel. Le silence qui suivit fut le pire moment de son naufrage : ce n'était pas un accident, ni une panne. Quelque chose, sur cette planète, abattait systématiquement tout ce qui approchait. Le Degasi, l'Aurora, le Sunbeam : trois vaisseaux, trois tirs, mille ans de quarantaine sans faille.",
          "Ryley explora alors l'installation. Les couloirs de pierre noire et de lumière verte, les tablettes alien, la salle de contrôle : tout confirmait qu'une civilisation avait bâti cet endroit pour empêcher quoi que ce soit de quitter 4546B. Quand il tenta de désactiver le canon, le terminal le scanna, le piqua pour prélever un échantillon — et refusa. Le verdict tomba : sujet infecté, quarantaine maintenue. Ryley comprit d'un coup les pustules de Danby, la maladie des Degasi, et sa propre fièvre latente. Il était porteur du Kharaa. Le canon ne s'éteindrait que pour quelqu'un de guéri.",
          "Le problème changeait de nature. Construire une fusée ne suffisait plus : il fallait d'abord trouver un remède à une bactérie qui avait exterminé une civilisation galactique. Les données de l'installation pointaient vers le bas, toujours plus bas : un laboratoire de recherche sur la maladie, quelque part dans les profondeurs du Cratère. Ryley redescendit de la montagne avec une certitude nouvelle : la sortie de 4546B se trouvait au fond de l'océan.",
        ],
        paragraphsEn: [
          "Then, one day, the radio brought genuinely good news. The Sunbeam, a small transport ship passing through the sector, had picked up the distress call. Its captain, Avery Quinn, promised to come for Ryley: rendezvous on the Mountain Island, the Crater's only land besides the floating island, where the Sunbeam could land. For the first time since the crash, Ryley had a date, a place, a reason to hope. He crossed the Crater to the island, climbed its rocky slopes among the Cave Crawlers, and waited, watching the sky.",
          "The Sunbeam appeared, descended toward the island… and the mountain opened. The alien structure crowning the island was no ruin: it was the Architects' quarantine cannon, and it fired. Before Ryley's eyes, the rescue ship exploded in mid-sky. The silence that followed was the worst moment of his shipwreck: this was no accident, no malfunction. Something on this planet systematically shot down everything that approached. The Degasi, the Aurora, the Sunbeam: three ships, three shots, a thousand years of flawless quarantine.",
          "Ryley explored the facility. Corridors of black stone and green light, alien tablets, the control room: everything confirmed a civilisation had built this place to stop anything leaving 4546B. When he tried to disable the cannon, the terminal scanned him, pricked him for a sample — and refused. The verdict fell: subject infected, quarantine maintained. In one blow Ryley understood Danby's pustules, the Degasi's illness, and his own latent fever. He carried Kharaa. The cannon would only stand down for someone cured.",
          "The problem changed nature. Building a rocket was no longer enough: first he needed a cure for a bacterium that had exterminated a galactic civilisation. The facility's data pointed down, ever down: a disease research laboratory somewhere in the Crater's depths. Ryley came down from the mountain with a new certainty: the way out of 4546B lay at the bottom of the ocean.",
        ],
        images: [
          { img: "biomes/s1-mountain-island.webp", kind: "scene", captionFr: "La Mountain Island, capture officielle : là où le Sunbeam devait se poser.", captionEn: "The Mountain Island, official screenshot: where the Sunbeam was meant to land." },
          { img: "creatures/s1-warper.webp", kind: "render", captionFr: "Le Warper, render officiel : sentinelle biomécanique de la quarantaine.", captionEn: "The Warper, official render: biomechanical sentinel of the quarantine." },
        ],
        journal: {
          labelFr: "Terminal de quarantaine · résumé",
          labelEn: "Quarantine terminal · summary",
          textFr: "Sujet scanné : infection Kharaa détectée. Désactivation refusée. La quarantaine ne sera levée que lorsque la planète sera saine.",
          textEn: "Subject scanned: Kharaa infection detected. Deactivation refused. Quarantine lifts only when the planet is healthy.",
        },
        links: [
          { label: "Mountain Island", target: "biomes" },
          { label: "Warper", target: "creatures", query: "Warper" },
          { label: "Ghost Leviathan", target: "creatures", query: "Ghost Leviathan" },
        ],
      },
      {
        kickerFr: "La descente · Lost River et zones de lave",
        kickerEn: "The descent · Lost River and lava zones",
        titleFr: "Plus profond que la lumière",
        titleEn: "Deeper than the light",
        paragraphsFr: [
          "La descente prit des semaines. En Seamoth d'abord, puis en Prawn Suit — l'exosquelette de forage capable de marcher au fond — et enfin en Cyclops, le grand sous-marin qui servait de base mobile, Ryley s'enfonça dans les grottes du Cratère. Dans le Lost River, une rivière de saumure verte coulant au fond d'une caverne immense, il trouva les fossiles de créatures titanesques, dont un squelette de Gargantuan Leviathan étudié par les Architects, et un cache alien. Les Ghost Leviathans, translucides et furieux, gardaient les passages. Chaque mètre de profondeur coûtait plus cher en coque, en oxygène et en courage.",
          "Le laboratoire de recherche sur la maladie, suspendu au-dessus d'une fosse, raconta le reste de l'histoire des Architects : les expériences sur la faune, la fabrication des Warpers, l'œuf de Sea Dragon volé et l'effondrement qui avait libéré le Kharaa. C'est là aussi que le PDA de Ryley, après un auto-scan, confirma ce que le terminal du canon avait dit : infection avancée, pustules vertes sur la peau. L'incubation du Kharaa durait environ deux semaines ; sans l'enzyme des Peepers, Ryley serait déjà mort. Il lui restait un temps inconnu, et une seule direction : encore plus bas, vers la centrale thermique des Architects, dans les zones de lave gardées par les Sea Dragon Leviathans.",
          "Dans le château de lave, au cœur de la fournaise, Ryley récupéra la tablette bleue qui ouvrait la dernière porte : celle de l'installation de confinement primaire, tout au fond du Cratère, à plus de 1 400 mètres de profondeur. C'est là que les Architects avaient enfermé leur espoir mille ans plus tôt. En chemin, les Warpers le traquaient dès qu'ils détectaient son infection, le téléportant hors de son véhicule pour tenter de l'éliminer, comme n'importe quel animal malade du Cratère. Pour la quarantaine, Ryley n'était plus un naufragé : c'était un vecteur.",
          "Il faut imaginer ce que signifiait cette descente pour un chef de maintenance des systèmes non essentiels. Ryley n'était ni soldat, ni explorateur, ni scientifique. Il avait appris la planète en la vivant : quels poissons manger, quelles créatures éviter, comment construire une base qui tienne la pression des abysses. Chaque installation alien visitée, chaque journal des Degasi retrouvé, chaque signal radio éteint l'avait mené là, devant une porte alien immense, au fond du monde. Derrière, quelque chose de très vieux l'attendait — et l'avait, d'une certaine façon, appelé.",
        ],
        paragraphsEn: [
          "The descent took weeks. By Seamoth first, then by Prawn Suit — the drilling exosuit that could walk the seabed — and finally by Cyclops, the great submarine that served as a mobile base, Ryley sank into the Crater's caves. In the Lost River, a stream of green brine flowing along an immense cavern floor, he found fossils of titanic creatures, including a Gargantuan Leviathan skeleton studied by the Architects, and an alien cache. Ghost Leviathans, translucent and furious, guarded the passages. Every metre of depth cost more in hull, oxygen and courage.",
          "The disease research facility, suspended over a pit, told the rest of the Architects' story: the experiments on wildlife, the making of the Warpers, the stolen Sea Dragon egg and the collapse that released Kharaa. There, too, Ryley's PDA, after a self-scan, confirmed what the cannon's terminal had said: advanced infection, green pustules on his skin. Kharaa's incubation lasted about two weeks; without the Peepers' enzyme, Ryley would already be dead. He had an unknown amount of time left, and one direction: further down, to the Architects' thermal plant in the lava zones guarded by Sea Dragon Leviathans.",
          "In the lava castle, at the heart of the furnace, Ryley recovered the blue tablet that opened the last door: the primary containment facility, at the very bottom of the Crater, over 1,400 metres down. That was where the Architects had locked away their hope a thousand years earlier. On the way, Warpers hunted him whenever they detected his infection, teleporting him out of his vehicle to try to eliminate him, like any sick animal in the Crater. To the quarantine, Ryley was no longer a castaway: he was a vector.",
          "Imagine what this descent meant for a Non-Essential Systems Maintenance Chief. Ryley was no soldier, no explorer, no scientist. He had learned the planet by living it: which fish to eat, which creatures to avoid, how to build a base that withstood the pressure of the abyss. Every alien facility visited, every Degasi log recovered, every extinguished radio signal had led him here, before an immense alien door at the bottom of the world. Behind it, something very old was waiting — and had, in a way, called him.",
        ],
        images: [
          { img: "biomes/s1-lost-river.webp", kind: "scene", captionFr: "Le Lost River, capture officielle : la rivière verte des profondeurs, gardée par les Ghost Leviathans.", captionEn: "The Lost River, official screenshot: the green river of the depths, guarded by Ghost Leviathans." },
          { img: "creatures/s1-sea-dragon-leviathan.webp", kind: "render", captionFr: "Le Sea Dragon Leviathan, render officiel : maître des zones de lave.", captionEn: "The Sea Dragon Leviathan, official render: master of the lava zones." },
        ],
        journal: {
          labelFr: "Auto-scan PDA · résumé",
          labelEn: "PDA self-scan · summary",
          textFr: "Infection Kharaa à un stade avancé. Sans traitement, l'issue est fatale. Le seul remède connu se trouve plus bas.",
          textEn: "Kharaa infection at an advanced stage. Without treatment, the outcome is fatal. The only known cure lies deeper.",
        },
        links: [
          { label: "Lost River", target: "biomes" },
          { label: "Sea Dragon Leviathan", target: "creatures", query: "Sea Dragon Leviathan" },
          { label: "Cyclops", target: "vehicules" },
        ],
      },
      {
        kickerFr: "1 400 mètres de fond · installation de confinement",
        kickerEn: "1,400 metres down · containment facility",
        titleFr: "La dernière Sea Emperor",
        titleEn: "The last Sea Emperor",
        paragraphsFr: [
          "Derrière la porte bleue, un aquarium grand comme une cathédrale. Et dedans, elle : la dernière Sea Emperor, âgée désormais de 2 600 ans, immense et lente, ses tentacules dérivant dans la lumière verte des installations. Elle parla à Ryley par télépathie — une voix douce, curieuse, presque maternelle, qui avait attendu mille ans quelqu'un capable de l'entendre. Les Architects n'avaient pas pu. Ryley, si. Elle lui expliqua ce que les archives ne disaient pas : ses œufs ne pouvaient pas être forcés. Ils avaient besoin des enzymes de plantes des profondeurs, des espèces que les courants auraient dû lui apporter et que sa prison lui refusait.",
          "Alors Ryley fit ce que ni les Architects ni les Degasi n'avaient pu faire : il écouta, puis il alla chercher. Par les arches de téléportation de l'installation, il récolta dans les biomes profonds les échantillons de flore nécessaires et fabriqua l'enzyme d'éclosion. Il la déposa dans l'incubateur, devant les cinq œufs restants. La vieille Sea Emperor regarda ses enfants naître — cinq bébés Léviathans, les premiers de leur espèce depuis un millénaire. Ils jouèrent un instant autour de leur mère, puis libérèrent en quantité l'enzyme stable, la forme pure de l'Enzyme 42. Au contact de cette substance, le Kharaa mourut dans le corps de Ryley. Il était guéri.",
          "Les bébés quittèrent l'aquarium par l'arche, trop petits encore pour être retenus, et commencèrent à répandre l'enzyme dans tout l'océan, aidés par les Peepers que leur mère avait dressés. La planète entière allait guérir, lentement, comme elle avait lentement agonisé. La Sea Emperor, elle, ne pouvait pas passer l'arche : trop grande, trop vieille. Sa mission accomplie après mille ans d'attente, elle s'éteignit dans son aquarium, loin des regards. Ryley ne vit pas sa mort. Il savait seulement, en remontant, qu'elle lui avait offert deux cadeaux : sa vie, et celle de tout un monde.",
          "Par l'arche de l'aquarium, Ryley revint près de la plateforme de quarantaine. Cette fois, le terminal le scanna et le laissa passer : sujet sain. Il désactiva le canon qui avait abattu trois vaisseaux et gardé la planète prisonnière pendant un millénaire. Pour la première fois depuis mille ans, le ciel de 4546B était ouvert. Il ne restait à Ryley qu'une chose à construire.",
        ],
        paragraphsEn: [
          "Behind the blue door, an aquarium the size of a cathedral. And inside it, her: the last Sea Emperor, now 2,600 years old, immense and slow, her tentacles drifting in the green light of the facility. She spoke to Ryley telepathically — a gentle, curious, almost motherly voice that had waited a thousand years for someone able to hear her. The Architects could not. Ryley could. She explained what the archives did not say: her eggs could not be forced. They needed enzymes from deep-sea plants, species the currents should have brought her and her prison denied her.",
          "So Ryley did what neither the Architects nor the Degasi had managed: he listened, then he went and fetched. Through the facility's teleportation arches, he gathered the needed flora samples from the deep biomes and fabricated the hatching enzyme. He placed it in the incubator, before the five remaining eggs. The old Sea Emperor watched her children hatch — five baby Leviathans, the first of their kind in a millennium. They played a moment around their mother, then released the stable enzyme in quantity, the pure form of Enzyme 42. On contact with it, the Kharaa in Ryley's body died. He was cured.",
          "The babies left the aquarium through the arch, still small enough to pass, and began spreading the enzyme through the whole ocean, helped by the Peepers their mother had trained. The entire planet would heal, slowly, as it had slowly died. The Sea Emperor could not pass the arch: too large, too old. Her mission complete after a thousand years of waiting, she died in her aquarium, unseen. Ryley did not witness her death. He only knew, as he ascended, that she had given him two gifts: his life, and that of a whole world.",
          "Through the aquarium's arch, Ryley returned near the quarantine platform. This time the terminal scanned him and let him pass: subject healthy. He disabled the cannon that had shot down three ships and held the planet prisoner for a millennium. For the first time in a thousand years, 4546B's sky was open. Ryley had just one thing left to build.",
        ],
        images: [
          { img: "creatures/s1-sea-emperor-leviathan-baby.webp", kind: "render", captionFr: "Un bébé Sea Emperor, render officiel : l'avenir de 4546B tient dans ce petit corps.", captionEn: "A baby Sea Emperor, official render: 4546B's future fits in this small body." },
          { img: "biomes/s1-lava-lakes.webp", kind: "scene", captionFr: "Les Lava Lakes, capture officielle : la fournaise qui entoure l'installation de confinement.", captionEn: "The Lava Lakes, official screenshot: the furnace surrounding the containment facility." },
        ],
        journal: {
          labelFr: "Voix de la Sea Emperor · résumé",
          labelEn: "The Sea Emperor's voice · summary",
          textFr: "Elle attendait depuis mille ans quelqu'un qui puisse l'entendre. Ses œufs avaient besoin des plantes des profondeurs, pas de la force.",
          textEn: "She had waited a thousand years for someone who could hear her. Her eggs needed deep-sea plants, not force.",
        },
        links: [
          { label: "Sea Emperor Leviathan", target: "creatures", query: "Sea Emperor Leviathan" },
          { label: "Peeper", target: "creatures", query: "Peeper" },
          { label: "Prawn Suit", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Épilogue · départ de 4546B",
        kickerEn: "Epilogue · leaving 4546B",
        titleFr: "La fusée Neptune et la facture",
        titleEn: "The Neptune rocket and the bill",
        paragraphsFr: [
          "La fusée Neptune Escape Rocket se construisit pièce par pièce sur une plateforme flottante : la base, les réservoirs, les moteurs, le cockpit, chacun exigeant des ressources arrachées aux quatre coins du Cratère. Avant de partir, Ryley laissa une capsule temporelle pour les prochains naufragés — un geste de solidarité entre inconnus, dans la tradition des survivants qui l'avaient précédé. Puis il monta dans le cockpit, regarda une dernière fois l'océan qui avait failli le tuer et qui l'avait sauvé, et décolla.",
          "En orbite, alors que 4546B devenait une bille bleue sous la fusée, la voix de la Sea Emperor le rejoignit une dernière fois, par-delà la mort et la distance, pour lui dire au revoir et lui souhaiter de trouver, là où il allait, ce qu'elle avait trouvé ici : quelqu'un à protéger, un monde à laisser meilleur. Puis le silence de l'espace. Ryley mit le cap sur la Terre, seul survivant de l'Aurora, guéri d'une maladie qui avait tué des milliards d'êtres, libérateur d'une planète entière.",
          "L'épilogue est à la hauteur d'Alterra. À l'approche de la Terre, un message automatique l'informa que l'atterrissage serait conditionné au paiement de sa dette : un trillion de crédits, pour toutes les ressources utilisées sur 4546B — le titane de ses bases, le carburant de sa fusée, jusqu'aux poissons mangés. Le héros qui avait sauvé un monde devait payer pour avoir survécu. Ryley Robinson, chef de maintenance des systèmes non essentiels, avait fait l'essentiel. Restait à savoir ce qu'Alterra ferait de la planète qu'il venait de rouvrir — car la corporation, elle, avait très bien compris la valeur de 4546B. Deux ans plus tard, elle y retournait. Mais ceci est une autre histoire : celle du Sector Zero.",
        ],
        paragraphsEn: [
          "The Neptune Escape Rocket was built piece by piece on a floating platform: the base, the fuel tanks, the boosters, the cockpit, each demanding resources torn from the four corners of the Crater. Before leaving, Ryley left a time capsule for future castaways — an act of solidarity between strangers, in the tradition of the survivors before him. Then he climbed into the cockpit, looked one last time at the ocean that had nearly killed him and had saved him, and lifted off.",
          "In orbit, as 4546B became a blue marble beneath the rocket, the Sea Emperor's voice reached him one last time, beyond death and distance, to say goodbye and wish him to find, where he was going, what she had found here: someone to protect, a world to leave better. Then the silence of space. Ryley set course for Earth, sole survivor of the Aurora, cured of a disease that had killed billions, liberator of an entire planet.",
          "The epilogue is pure Alterra. Approaching Earth, an automated message informed him that landing was conditional on paying his debt: one trillion credits, for every resource used on 4546B — the titanium of his bases, his rocket's fuel, down to the fish he had eaten. The hero who saved a world had to pay for surviving. Ryley Robinson, Non-Essential Systems Maintenance Chief, had done the essential. What remained was what Alterra would do with the planet he had just reopened — for the corporation understood 4546B's value perfectly. Two years later, it went back. But that is another story: the Sector Zero's.",
        ],
        images: [
          { img: "vehicles/s1-neptune-escape-rocket.webp", kind: "render", captionFr: "La Neptune Escape Rocket, render officiel : le ticket de retour de Ryley.", captionEn: "The Neptune Escape Rocket, official render: Ryley's ticket home." },
          { img: "creatures/s1-cuddlefish.webp", kind: "render", captionFr: "Le Cuddlefish, render officiel : l'ami que Ryley a pu élever pendant son naufrage.", captionEn: "The Cuddlefish, official render: the friend Ryley could raise during his shipwreck." },
        ],
        journal: {
          labelFr: "Message Alterra · résumé",
          labelEn: "Alterra message · summary",
          textFr: "Atterrissage conditionné au règlement d'une dette d'un trillion de crédits pour les ressources utilisées sur 4546B.",
          textEn: "Landing conditional on settling a one-trillion-credit debt for resources used on 4546B.",
        },
        links: [
          { label: "Neptune Escape Rocket", target: "vehicules" },
          { label: "Cuddlefish", target: "creatures", query: "Cuddlefish" },
        ],
      },
    ],
  },
  bz: {
    titleFr: "La sœur du Sector Zero",
    titleEn: "The sister of Sector Zero",
    subtitleFr: "Subnautica: Below Zero — l'histoire complète",
    subtitleEn: "Subnautica: Below Zero — the complete story",
    coverImg: "bg-bz.webp",
    coverCaptionFr: "Décor officiel du jeu : Glacial Bay, la porte d'entrée du Sector Zero.",
    coverCaptionEn: "Official in-game scenery: Glacial Bay, gateway to Sector Zero.",
    introFr: "Deux ans après Ryley, Alterra est revenue sur 4546B — dans le Sector Zero arctique, loin du Cratère. Quand Sam Ayou y meurt dans un « accident », sa petite sœur Robin refuse la version officielle et s'infiltre seule dans les glaces. Elle y trouvera une mercenaire légendaire, une voix sans corps, et la vérité sur ce qu'Alterra cachait dans la glace.",
    introEn: "Two years after Ryley, Alterra returned to 4546B — to the arctic Sector Zero, far from the Crater. When Sam Ayou dies there in an 'accident', her little sister Robin refuses the official version and infiltrates the ice alone. There she will find a legendary mercenary, a voice without a body, and the truth about what Alterra hid in the ice.",
    chapters: [
      {
        kickerFr: "Avant l'arrivée de Robin · Sector Zero",
        kickerEn: "Before Robin's arrival · Sector Zero",
        titleFr: "Sam Ayou et le secret d'Alterra",
        titleEn: "Sam Ayou and Alterra's secret",
        paragraphsFr: [
          "Après le retour de Ryley, Alterra comprit ce que valait 4546B : une planète d'océans, de ressources et de technologies alien, désormais sans quarantaine. La corporation y installa des bases dans le Sector Zero, la région arctique, sous la bannière de Xenoworx, sa filiale de recherche. Parmi les employés, une roboticienne brillante : le docteur Samantha Ayou, Sam pour les intimes, affectée au centre Phi Robotics. Elle y inventa le Spy Pengling, un petit robot espion en forme de manchot — et s'en servit, avec un sens très personnel des règles, pour surveiller des zones interdites.",
          "C'est Fred Lachance, un collègue, qui avait découvert la chose : dans une caverne de glace, le corps immense d'un Léviathan éteint, figé depuis des siècles, couvert de pustules vertes. Sam força ses collègues Danielle et Vinh à lui dire la vérité : la créature était infectée par le Kharaa, et Alterra ne se contentait pas de l'étudier — la corporation mutait la bactérie, cherchant à en faire quelque chose d'utilisable. Une arme, probablement. Sam, qui avait rejoint Alterra malgré les avertissements de sa sœur, comprit enfin ce que Robin avait toujours su de cette entreprise.",
          "Elle tenta d'abord de convaincre ses collègues d'agir. Personne ne la suivit. Sa cheffe, Zeta Landon, à qui elle s'était confiée, la dénonça : Sam fut rétrogradée et envoyée à Outpost Zero, loin du centre. Restait une alliée improbable, rencontrée grâce à ses Spy Penglings : une femme qui vivait cachée dans le Sector Zero, détestait Alterra, et connaissait la planète mieux que quiconque. Sam lui confia son plan : neutraliser le Kharaa du Léviathan gelé. L'autre la convainquit d'aller plus loin — détruire la caverne entière.",
          "Puis, un jour, Robin reçut un avis officiel : sa sœur Sam était morte dans un tragique accident, par sa propre négligence. Alterra évacua le Sector Zero en hâte, abandonnant bases, équipements et questions sans réponse. Robin, xénologue, onze ans plus jeune que Sam, élevée seule avec elle par leur mère, lut l'avis et n'y crut pas une seconde. Sam négligente ? Sam, qui vérifiait tout trois fois ? Il y avait une vérité dans les glaces, et Robin irait la chercher elle-même.",
        ],
        paragraphsEn: [
          "After Ryley's return, Alterra understood 4546B's worth: a planet of oceans, resources and alien technology, now without quarantine. The corporation set up bases in Sector Zero, the arctic region, under the banner of Xenoworx, its research subsidiary. Among the staff, a brilliant roboticist: Dr Samantha Ayou, Sam to those close to her, assigned to the Phi Robotics Center. There she invented the Spy Pengling, a small penguin-shaped spy robot — and used it, with a very personal sense of the rules, to watch forbidden zones.",
          "It was Fred Lachance, a colleague, who had discovered the thing: in an ice cavern, the immense body of an extinct Leviathan, frozen for centuries, covered in green pustules. Sam pressed her colleagues Danielle and Vinh until they told her the truth: the creature was infected with Kharaa, and Alterra was not merely studying it — the corporation was mutating the bacterium, trying to make it usable. A weapon, most likely. Sam, who had joined Alterra despite her sister's warnings, finally understood what Robin had always known about that company.",
          "She first tried to convince her colleagues to act. Nobody followed her. Her boss, Zeta Landon, in whom she had confided, reported her: Sam was demoted and sent to Outpost Zero, away from the centre. One unlikely ally remained, met thanks to her Spy Penglings: a woman living hidden in Sector Zero, who hated Alterra and knew the planet better than anyone. Sam confided her plan: neutralise the frozen Leviathan's Kharaa. The other woman convinced her to go further — destroy the whole cavern.",
          "Then, one day, Robin received an official notice: her sister Sam had died in a tragic accident, through her own negligence. Alterra hastily evacuated Sector Zero, abandoning bases, equipment and unanswered questions. Robin, a xenologist, eleven years younger than Sam, raised alone with her by their mother, read the notice and did not believe a word of it. Sam, negligent? Sam, who checked everything three times? There was a truth in the ice, and Robin would go and find it herself.",
        ],
        images: [
          { img: "biomes/bz-glacial-bay.webp", kind: "scene", captionFr: "Glacial Bay, capture officielle : les bases d'Alterra au bord des glaces.", captionEn: "Glacial Bay, official screenshot: Alterra's bases at the edge of the ice." },
          { img: "creatures/bz-pengwing.webp", kind: "render", captionFr: "Le Pengwing, render officiel : le modèle vivant du Spy Pengling de Sam.", captionEn: "The Pengwing, official render: the living model for Sam's Spy Pengling." },
        ],
        journal: {
          labelFr: "Avis d'Alterra à Robin · résumé",
          labelEn: "Alterra's notice to Robin · summary",
          textFr: "Décès de Samantha Ayou dans un accident tragique, imputable à sa négligence. Le Sector Zero est évacué. Aucune autre information ne sera communiquée.",
          textEn: "Samantha Ayou deceased in a tragic accident, attributable to her negligence. Sector Zero evacuated. No further information will be provided.",
        },
        links: [
          { label: "Glacial Bay", target: "biomes" },
          { label: "Pengwing", target: "creatures", query: "Pengwing" },
        ],
      },
      {
        kickerFr: "L'arrivée · eaux glacées du Sector Zero",
        kickerEn: "Arrival · Sector Zero's icy waters",
        titleFr: "Robin tombe dans le froid",
        titleEn: "Robin falls into the cold",
        paragraphsFr: [
          "Robin prit une navette passagers depuis Cal, direction 4546B, sans autorisation et sans plan de retour. L'approche tourna mal : une météorite frappa la navette, qui s'écrasa dans le Sector Zero. Robin s'éjecta, retrouva sa capsule de largage dans les eaux glacées et se réveilla seule au milieu d'un monde nouveau. Ici, l'océan n'était pas le lagon turquoise de Ryley : c'était une mer arctique semée d'icebergs, où l'Arctic Peeper croisait les Pengwings, où les Sea Monkeys volaient tout ce qui brillait, et où les Brute Sharks patrouillaient entre les algues géantes de l'Arctic Kelp Forest.",
          "Le Sector Zero ajoutait un danger que le Cratère ne connaissait pas : la terre ferme. Sur les îles et les calottes glaciaires, le froid tuait aussi sûrement que l'eau — il fallait surveiller sa température corporelle, se réchauffer près des sources chaudes, et éviter les Snow Stalkers, grands prédateurs des neiges. Plus loin, dans les Arctic Spires, quelque chose de colossal se déplaçait sous la glace : l'Ice Worm, dont on sentait les vibrations avant de le voir. Robin, xénologue passionnée par la vie alien depuis l'enfance, était dans son élément — à ceci près qu'elle cherchait une morte, pas une espèce nouvelle.",
          "Son seul guide : une photo que Sam lui avait envoyée, montrant sa base. Robin suivit les traces des installations abandonnées, les journaux des employés évacués, les messages laissés par Lillian Bench, une amie de Sam qui, elle non plus, ne croyait pas à la négligence. Chaque base racontait un morceau de la vie de Sam dans le Sector Zero : son travail, ses amitiés, sa relation avec Danielle, ses doutes grandissants. Le deuil de Robin avançait au rythme de ses plongées, entre les Twisty Bridges et les forêts de kelp glacées.",
          "C'est alors qu'une voix l'appela. Un signal de détresse, en morse, venu d'une installation alien enfouie : quelqu'un — ou quelque chose — demandait de l'aide, depuis très longtemps. Robin suivit le signal jusqu'à un sanctuaire des Architects sur le point de s'effondrer. Elle ne savait pas encore qu'elle allait repartir de là avec un passager. Dans sa tête.",
        ],
        paragraphsEn: [
          "Robin took a passenger shuttle from Cal to 4546B, without authorisation and without a return plan. The approach went wrong: a meteor struck the shuttle, which crashed in Sector Zero. Robin ejected, found her drop pod in the icy waters and woke alone in a new world. Here the ocean was not Ryley's turquoise lagoon: it was an arctic sea strewn with icebergs, where Arctic Peepers crossed paths with Pengwings, Sea Monkeys stole everything shiny, and Brute Sharks patrolled among the Arctic Kelp Forest's giant algae.",
          "Sector Zero added a danger the Crater never knew: dry land. On the islands and ice caps, cold killed as surely as water — Robin had to watch her body temperature, warm up by hot springs, and avoid Snow Stalkers, great predators of the snow. Further away, in the Arctic Spires, something colossal moved beneath the ice: the Ice Worm, felt through vibrations before it was seen. Robin, a xenologist passionate about alien life since childhood, was in her element — except she was searching for a dead woman, not a new species.",
          "Her only guide: a photo Sam had sent her, showing her base. Robin followed the traces of abandoned facilities, the evacuated employees' logs, the messages left by Lillian Bench, a friend of Sam's who also refused to believe in negligence. Each base told a piece of Sam's life in Sector Zero: her work, her friendships, her relationship with Danielle, her growing doubts. Robin's grief advanced at the pace of her dives, between the Twisty Bridges and the frozen kelp forests.",
          "Then a voice called her. A distress signal, in Morse code, from a buried alien facility: someone — or something — had been asking for help for a very long time. Robin followed the signal to an Architect sanctuary on the verge of collapse. She did not yet know she would leave that place with a passenger. Inside her head.",
        ],
        images: [
          { img: "biomes/bz-arctic-kelp-forest.webp", kind: "scene", captionFr: "L'Arctic Kelp Forest, capture officielle : la forêt d'algues glacées où Robin commence son enquête.", captionEn: "The Arctic Kelp Forest, official screenshot: the frozen kelp forest where Robin begins her investigation." },
          { img: "creatures/bz-snow-stalker.webp", kind: "render", captionFr: "Le Snow Stalker, render officiel : le prédateur des neiges du Sector Zero.", captionEn: "The Snow Stalker, official render: Sector Zero's snow predator." },
        ],
        journal: {
          labelFr: "Journal de Robin · résumé",
          labelEn: "Robin's log · summary",
          textFr: "Navette perdue, capsule retrouvée. Sam, je suis là. Je vais comprendre ce qui t'est arrivé, même si je dois traverser tout ce fichu océan glacé.",
          textEn: "Shuttle lost, pod recovered. Sam, I'm here. I will understand what happened to you, even if I have to cross this whole frozen ocean.",
        },
        links: [
          { label: "Arctic Kelp Forest", target: "biomes" },
          { label: "Snow Stalker", target: "creatures", query: "Snow Stalker" },
          { label: "Snowfox", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Sanctuary Zero · installations des Architects",
        kickerEn: "Sanctuary Zero · Architect facilities",
        titleFr: "Une voix dans la tête : AL-AN",
        titleEn: "A voice in her head: AL-AN",
        paragraphsFr: [
          "La voix appartenait à AL-AN, un Architect. Quand le Kharaa avait ravagé 4546B mille ans plus tôt, les Architects avaient transféré leurs esprits dans des caches de données ; la plupart dormaient depuis, inertes. AL-AN, lui, était resté conscient — peut-être parce qu'il dirigeait le programme de recherche sur le Kharaa et disposait d'une technologie de stockage supérieure. Pendant des siècles, il avait attendu, pensé, et envoyé des appels de détresse : à Marguerit Maida, qui n'avait jamais répondu, puis aux employés d'Alterra, devant lesquels il s'était caché en comprenant leurs intentions. Robin fut la première à venir.",
          "Le sanctuaire s'effondrait. AL-AN avait besoin d'un support de stockage pour survivre, et désigna le « cortex cérébral » de Robin comme composant adapté. Robin, pensant qu'il parlait de son PDA, accepta de le télécharger. Le transfert se fit… dans son cerveau. La xénologue et l'Architect se retrouvèrent coincés ensemble, partageant un crâne : elle, avec ses sarcasmes et son deuil ; lui, avec sa logique implacable, sa curiosité pour les rêves et la musique, et une culpabilité vieille de mille ans qu'il ne révélait pas encore.",
          "Le marché fut vite conclu : Robin construirait à AL-AN un nouveau corps — le « support de stockage » des Architects, assemblé à partir d'un squelette, de tissus et d'organes conservés dans des caches éparpillées dans le Sector Zero, puis fabriqué dans la base alien prévue à cet effet. En échange, AL-AN la guidait vers les installations de son peuple et l'aidait, à sa manière maladroite et sincère, à traverser son deuil. Deux chercheurs, deux espèces, un seul corps : la conversation la plus improbable de 4546B venait de commencer.",
          "Mais Robin n'avait pas oublié pourquoi elle était venue. Entre deux caches alien, elle poursuivait l'enquête sur Sam, et le Sector Zero lui réservait une rencontre qu'elle n'attendait pas : la femme cachée qui avait aidé sa sœur. Sur Delta Island, un signal de balise, un message d'avertissement, et soudain un Prawn Suit bricolé surgit devant elle, piloté par une mercenaire que tout le monde croyait morte depuis dix ans.",
        ],
        paragraphsEn: [
          "The voice belonged to AL-AN, an Architect. When Kharaa ravaged 4546B a thousand years earlier, the Architects had transferred their minds into data caches; most had slept inert ever since. AL-AN had remained conscious — perhaps because he led the Kharaa research programme and had superior storage technology. For centuries he had waited, thought, and sent distress calls: to Marguerit Maida, who never answered, then to Alterra's employees, from whom he hid once he understood their intentions. Robin was the first to come.",
          "The sanctuary was collapsing. AL-AN needed a storage medium to survive, and identified Robin's 'cerebral cortex' as a suitable component. Robin, thinking he meant her PDA, agreed to download him. The transfer went… into her brain. The xenologist and the Architect found themselves stuck together, sharing a skull: she with her sarcasm and her grief; he with his relentless logic, his curiosity about dreams and music, and a thousand-year-old guilt he had not yet revealed.",
          "The deal was quickly struck: Robin would build AL-AN a new body — the Architects' 'storage medium', assembled from a skeleton, tissues and organs kept in caches scattered across Sector Zero, then fabricated in the alien base built for that purpose. In exchange, AL-AN guided her to his people's facilities and helped her, in his clumsy and sincere way, through her grief. Two researchers, two species, one body: the most unlikely conversation on 4546B had just begun.",
          "But Robin had not forgotten why she came. Between alien caches, she pursued the investigation into Sam, and Sector Zero held a meeting she did not expect: the hidden woman who had helped her sister. On Delta Island, a beacon signal, a warning message, and suddenly a jury-rigged Prawn Suit loomed before her, piloted by a mercenary everyone had believed dead for ten years.",
        ],
        images: [
          { img: "biomes/bz-crystal-caves.webp", kind: "scene", captionFr: "Les Crystal Caves, capture officielle : sur la route des caches des Architects.", captionEn: "The Crystal Caves, official screenshot: on the way to the Architects' caches." },
          { img: "creatures/bz-shadow-leviathan.webp", kind: "render", captionFr: "Le Shadow Leviathan, render officiel : gardien des profondeurs du Sector Zero.", captionEn: "The Shadow Leviathan, official render: guardian of Sector Zero's depths." },
        ],
        journal: {
          labelFr: "Premier échange avec AL-AN · résumé",
          labelEn: "First exchange with AL-AN · summary",
          textFr: "Il cherchait un support de stockage. Je pensais à mon PDA. Il pensait à mon cerveau. Nous avons tous les deux appris quelque chose sur la communication.",
          textEn: "He needed a storage medium. I was thinking of my PDA. He was thinking of my brain. We both learned something about communication.",
        },
        links: [
          { label: "Crystal Caves", target: "biomes" },
          { label: "Shadow Leviathan", target: "creatures", query: "Shadow Leviathan" },
          { label: "Seatruck", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Delta Island et la serre de Marguerit",
        kickerEn: "Delta Island and Marguerit's greenhouse",
        titleFr: "Marguerit Maida, la survivante",
        titleEn: "Marguerit Maida, the survivor",
        paragraphsFr: [
          "Marguerit Maida n'était pas morte accrochée à son Reaper. Elle l'avait tué. Le corps du Léviathan avait flotté jusqu'à la surface, et la mercenaire avait survécu dans sa cage thoracique : abri contre les Ghost Leviathans, graisse pour faire du feu, viande pour se nourrir. Pendant des mois, elle avait dérivé sur cette carcasse jusqu'au Sector Zero, où elle s'était construit une base sous les Lilypad Islands et une serre sur un iceberg, avec le crâne du Reaper accroché au mur en trophée. Elle avait même apprivoisé un Snow Stalker, Preston. Dix ans de solitude avaient fait d'elle la véritable reine du Sector Zero — et Alterra, qui la traquait, ne l'avait jamais trouvée.",
          "La première rencontre fut tendue : Marguerit prit Robin pour une espionne d'Alterra et manqua de l'écraser avec son Prawn Suit. Pour prouver sa bonne foi, Robin accepta sa condition : pirater la tour de communication d'Alterra sur Delta Island et la mettre en mode test, aveuglant la corporation. Ce fut fait. Marguerit, alors, invita Robin dans sa serre, lui offrit ses plantes, et commença à parler : de Sam, qu'elle avait d'abord prise pour une employée modèle avant de découvrir sa révolte ; du plan qu'elles avaient monté ensemble ; et de sa part à elle, accomplie — voler un Seatruck, détruire les échantillons de Kharaa muté dans le laboratoire Omega.",
          "La part de Sam, en revanche, avait tourné au drame. Marguerit le raconta sans détour, avec la rudesse de celle qui a survécu à tout : c'est elle qui avait poussé Sam à détruire la caverne du Léviathan plutôt que de simplement l'injecter d'antidote. Sam avait suivi ce conseil. Et Sam en était morte. Entre la mercenaire et la petite sœur, la vérité avait le goût amer des choses qu'on ne peut pas défaire. Mais Robin savait désormais où chercher : Phi Robotics, le laboratoire Omega, et le site d'excavation où sa sœur avait rendu son dernier souffle.",
          "AL-AN, pendant ce temps, se méfiait de Marguerit — il avait peur d'elle, littéralement, surtout dans son Prawn Suit — et Robin naviguait entre deux alliés que tout opposait : l'Architect coupable dans sa tête, la mercenaire endurcie dans sa serre. Le Sector Zero se révélait être un carrefour d'histoires : celle des Architects, celle des Degasi, celle de Sam. Toutes convergeaient vers un point, sous la glace du Glacial Basin.",
        ],
        paragraphsEn: [
          "Marguerit Maida had not died clinging to her Reaper. She had killed it. The Leviathan's body floated to the surface, and the mercenary survived inside its ribcage: shelter from Ghost Leviathans, fat for fire, meat for food. For months she drifted on that carcass to Sector Zero, where she built a base beneath the Lilypad Islands and a greenhouse on an iceberg, with the Reaper's skull hung on the wall as a trophy. She had even tamed a Snow Stalker, Preston. Ten years of solitude had made her the true queen of Sector Zero — and Alterra, hunting her, had never found her.",
          "The first meeting was tense: Marguerit took Robin for an Alterra spy and nearly crushed her with her Prawn Suit. To prove her good faith, Robin accepted her condition: hack Alterra's communications tower on Delta Island and put it in test mode, blinding the corporation. It was done. Marguerit then invited Robin into her greenhouse, offered her its plants, and began to talk: about Sam, whom she had first taken for a model employee before discovering her revolt; about the plan they had made together; and about her own part, completed — steal a Seatruck, destroy the mutated Kharaa samples in the Omega Lab.",
          "Sam's part, however, had ended in tragedy. Marguerit told it plainly, with the roughness of someone who has survived everything: she was the one who had pushed Sam to destroy the Leviathan's cavern rather than simply inject it with antidote. Sam had followed that advice. And Sam had died of it. Between the mercenary and the little sister, the truth had the bitter taste of things that cannot be undone. But Robin now knew where to look: Phi Robotics, the Omega Lab, and the excavation site where her sister had breathed her last.",
          "AL-AN, meanwhile, distrusted Marguerit — he was literally afraid of her, especially in her Prawn Suit — and Robin navigated between two allies opposed in everything: the guilty Architect in her head, the hardened mercenary in her greenhouse. Sector Zero was proving to be a crossroads of stories: the Architects', the Degasi's, Sam's. All converged on one point, beneath the Glacial Basin's ice.",
        ],
        images: [
          { img: "biomes/bz-delta-island.webp", kind: "scene", captionFr: "Delta Island, capture officielle : la tour de communication d'Alterra et le territoire de Marguerit.", captionEn: "Delta Island, official screenshot: Alterra's comms tower and Marguerit's territory." },
          { img: "vehicles/bz-prawn-suit-below-zero.webp", kind: "render", captionFr: "Le Prawn Suit, render officiel : l'armure bricolée de Marguerit Maida.", captionEn: "The Prawn Suit, official render: Marguerit Maida's jury-rigged armour." },
        ],
        journal: {
          labelFr: "Journal de Marguerit · résumé",
          labelEn: "Marguerit's log · summary",
          textFr: "J'ai tué le Reaper, dérivé dans sa carcasse, et construit ma vie ici. Alterra peut bien me chercher : le Sector Zero est à moi.",
          textEn: "I killed the Reaper, drifted in its carcass, and built my life here. Alterra can hunt me all it wants: Sector Zero is mine.",
        },
        links: [
          { label: "Delta Island", target: "biomes" },
          { label: "Koppa Mining Site", target: "biomes" },
          { label: "Prawn Suit", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Phi Robotics, Omega Lab, Koppa",
        kickerEn: "Phi Robotics, Omega Lab, Koppa",
        titleFr: "Les bases abandonnées",
        titleEn: "The abandoned bases",
        paragraphsFr: [
          "Robin visita les lieux de la vie de Sam comme on visite une maison après un deuil. Phi Robotics d'abord : le laboratoire des Spy Penglings, le bureau de Zeta, la cuisine, la chambre de Sam. Les journaux des employés dessinaient une communauté de chercheurs au bout du monde, avec ses blagues, ses tensions et ses secrets. Le site minier de Koppa racontait l'autre visage d'Alterra : l'extraction, les quotas, les accidents tus. Et le laboratoire Omega, saboté par Marguerit, confirmait le pire : c'est là qu'on mutait le Kharaa, loin des regards, sous la glace.",
          "Chaque document rapprochait Robin de sa sœur et l'éloignait de la version officielle. Sam n'avait pas été négligente : elle avait été méthodique, courageuse, et seule. Ses collègues savaient, pour la plupart, et n'avaient rien fait ; sa cheffe l'avait dénoncée ; la corporation avait préféré muter une bactérie exterminatrice plutôt que de la détruire. Le dernier message de Sam à Robin, retrouvé parmi ses affaires, reconnaissait que sa petite sœur avait eu raison sur Alterra depuis le début, et espérait recoudre ce que leur dispute avait déchiré. Il était arrivé trop tard, comme tous les messages de cette planète.",
          "Restait le lieu de sa mort : le site d'excavation Phi, dans le Glacial Basin, où Alterra avait creusé des galeries dans la glace autour du Léviathan gelé. Robin traversa les plaines de neige, évita les Snow Stalkers et descendit dans la caverne. Le collier de Sam l'attendait près de l'endroit où elle était tombée. Et devant elle, dans le mur de glace, l'immense créature dormait son sommeil de mort, ses pustules vertes toujours actives, gardée par le froid seul.",
          "C'est là que Robin comprit le plan dans son entier. Sam était venue seule, après avoir alerté Parvan, le garde de sécurité de service. Elle avait déclenché l'explosion destinée à effondrer la caverne et enterrer le Kharaa à jamais. L'éboulement avait tué Parvan et Sam elle-même. Alterra avait transformé ce sacrifice en « négligence » dans un avis administratif. Robin tenait enfin la vérité — et il lui restait à finir le travail de sa sœur, à sa manière : non pas détruire, mais guérir.",
        ],
        paragraphsEn: [
          "Robin visited the places of Sam's life the way one visits a house after a bereavement. Phi Robotics first: the Spy Pengling lab, Zeta's office, the kitchen, Sam's bedroom. The employees' logs sketched a community of researchers at the end of the world, with its jokes, tensions and secrets. The Koppa Mining Site told Alterra's other face: extraction, quotas, hushed-up accidents. And the Omega Lab, sabotaged by Marguerit, confirmed the worst: that was where Kharaa was mutated, far from prying eyes, under the ice.",
          "Every document brought Robin closer to her sister and further from the official version. Sam had not been negligent: she had been methodical, brave, and alone. Her colleagues mostly knew, and did nothing; her boss had reported her; the corporation had preferred mutating an exterminating bacterium to destroying it. Sam's last message to Robin, found among her things, admitted her little sister had been right about Alterra all along, and hoped to mend what their argument had torn. It arrived too late, like every message on this planet.",
          "There remained the place of her death: the Phi Excavation Site, in the Glacial Basin, where Alterra had cut galleries into the ice around the frozen Leviathan. Robin crossed the snow plains, avoided the Snow Stalkers and descended into the cavern. Sam's necklace waited near where she had fallen. And before her, in the wall of ice, the immense creature slept its death-sleep, its green pustules still active, guarded by cold alone.",
          "There Robin understood the whole plan. Sam had come alone, after alerting Parvan, the security guard on duty. She had set off the explosion meant to collapse the cavern and bury Kharaa forever. The cave-in killed Parvan and Sam herself. Alterra had turned that sacrifice into 'negligence' in an administrative notice. Robin finally held the truth — and she still had to finish her sister's work, in her own way: not destroy, but heal.",
        ],
        images: [
          { img: "biomes/bz-koppa-mining-site.webp", kind: "scene", captionFr: "Le Koppa Mining Site, capture officielle : l'autre visage d'Alterra dans le Sector Zero.", captionEn: "The Koppa Mining Site, official screenshot: Alterra's other face in Sector Zero." },
          { img: "biomes/bz-glacial-basin.webp", kind: "scene", captionFr: "Le Glacial Basin, capture officielle : les plaines de neige au-dessus de la caverne du Léviathan.", captionEn: "The Glacial Basin, official screenshot: the snow plains above the Leviathan's cavern." },
        ],
        journal: {
          labelFr: "Dernier message de Sam · résumé",
          labelEn: "Sam's last message · summary",
          textFr: "Tu avais raison sur Alterra, Robin. J'aurais dû t'écouter. Quand tout ça sera fini, on se reparlera pour de vrai.",
          textEn: "You were right about Alterra, Robin. I should have listened. When this is over, we'll really talk again.",
        },
        links: [
          { label: "Koppa Mining Site", target: "biomes" },
          { label: "Glacial Basin", target: "biomes" },
          { label: "Ice Worm", target: "creatures", query: "Ice Worm" },
        ],
      },
      {
        kickerFr: "Site d'excavation Phi · sous la glace",
        kickerEn: "Phi Excavation Site · beneath the ice",
        titleFr: "La vérité sur Sam, le Léviathan gelé",
        titleEn: "The truth about Sam, the frozen Leviathan",
        paragraphsFr: [
          "Le Léviathan gelé était une créature d'un autre âge : corps massif, quatre membres musclés terminés par des griffes, longue queue aplatie, plaques osseuses le long du dos. De son vivant, elle avait sans doute chassé dans les eaux froides avant de s'échouer sur la glace et de passer au travers. Infectée par le Kharaa à une époque indéterminée — entre mille ans et aujourd'hui — elle était morte avec la bactérie en elle, et le froid avait conservé les deux. AL-AN, en la voyant, exprima son soulagement qu'elle soit toujours gelée : de son temps, ces créatures étaient agressives.",
          "Robin prépara l'antidote au Kharaa et l'administra au corps gelé, achevant ce que Sam avait commencé. Les pustules s'éteignirent. La dernière trace active du Kharaa sur 4546B — celle qu'Alterra voulait transformer en arme — disparut dans le silence de la caverne. Ce n'était pas une explosion, pas un effondrement : juste un geste de soin envers une créature morte depuis des siècles, accompli par la sœur de celle qui était morte pour empêcher le pire. Sam avait voulu protéger la galaxie d'Alterra ; Robin venait de le faire.",
          "Le deuil, lui, ne se réglait pas d'un geste. Robin avait sa vérité : sa sœur n'était ni négligente ni folle, mais une femme qui avait vu un danger immense et agi seule parce que personne d'autre ne voulait bouger. Cette vérité ne la ramènerait pas. Elle donnait seulement un sens à sa mort — et une raison de ne plus jamais faire confiance à Alterra. Robin n'avait plus rien qui la retienne sur 4546B, sinon une promesse faite à une voix dans sa tête.",
          "Car pendant qu'elle enquêtait, Robin avait aussi rassemblé, cache après cache, les pièces du nouveau corps d'AL-AN : le squelette dans les profondeurs, les tissus, les organes. Il était temps de tenir parole. Direction la Fabricator Base, au fond des Fabricator Caverns, territoire du Shadow Leviathan, là où les Architects fabriquaient leurs corps depuis des millénaires.",
        ],
        paragraphsEn: [
          "The frozen Leviathan was a creature from another age: massive body, four muscular limbs ending in claws, a long flattened tail, bony plates along its back. In life it had likely hunted cold waters before hauling out onto the ice and falling through. Infected with Kharaa at some undetermined time — between a thousand years ago and now — it had died with the bacterium inside it, and the cold preserved both. Seeing it, AL-AN expressed relief that it was still frozen: in his time, these creatures were aggressive.",
          "Robin prepared the Kharaa antidote and administered it to the frozen body, finishing what Sam had begun. The pustules went dark. The last active trace of Kharaa on 4546B — the one Alterra wanted to turn into a weapon — vanished in the cavern's silence. It was not an explosion, not a collapse: just an act of care toward a creature dead for centuries, performed by the sister of the woman who died to prevent the worst. Sam had wanted to protect the galaxy from Alterra; Robin had just done it.",
          "Grief, however, was not settled by one gesture. Robin had her truth: her sister was neither negligent nor mad, but a woman who saw an immense danger and acted alone because nobody else would move. That truth would not bring her back. It only gave her death meaning — and a reason never to trust Alterra again. Robin had nothing left holding her on 4546B, except a promise made to a voice in her head.",
          "For while she investigated, Robin had also gathered, cache after cache, the parts of AL-AN's new body: the skeleton in the depths, the tissues, the organs. It was time to keep her word. Destination: the Fabricator Base, deep in the Fabricator Caverns, Shadow Leviathan territory, where the Architects had fabricated their bodies for millennia.",
        ],
        images: [
          { img: "creatures/bz-frozen-leviathan.webp", kind: "render", captionFr: "Le Frozen Leviathan, render officiel : le secret qu'Alterra gardait dans la glace.", captionEn: "The Frozen Leviathan, official render: the secret Alterra kept in the ice." },
          { img: "creatures/bz-ice-worm.webp", kind: "render", captionFr: "L'Ice Worm, render officiel : le géant qui rôde sous les glaces du Glacial Basin.", captionEn: "The Ice Worm, official render: the giant prowling beneath the Glacial Basin's ice." },
        ],
        journal: {
          labelFr: "Journal de Robin · résumé",
          labelEn: "Robin's log · summary",
          textFr: "C'est fait, Sam. L'antidote est administré, le Kharaa s'éteint. Tu n'étais pas négligente. Tu étais la plus courageuse d'entre nous.",
          textEn: "It's done, Sam. The antidote is in, the Kharaa is dying. You weren't negligent. You were the bravest of us.",
        },
        links: [
          { label: "Frozen Leviathan", target: "creatures", query: "Frozen Leviathan" },
          { label: "Glacial Basin", target: "biomes" },
          { label: "Ice Worm", target: "creatures", query: "Ice Worm" },
        ],
      },
      {
        kickerFr: "Fabricator Base · profondeurs du Sector Zero",
        kickerEn: "Fabricator Base · Sector Zero's depths",
        titleFr: "Un corps pour AL-AN, un aveu",
        titleEn: "A body for AL-AN, a confession",
        paragraphsFr: [
          "Dans la Fabricator Base, Robin assembla le corps d'AL-AN : squelette, tissus, organes, le tout fondu dans la forme élancée des Architects, mi-organique, mi-machine. Le transfert se fit, et pour la première fois depuis mille ans, AL-AN se tint debout dans un corps, regardant Robin avec ses propres yeux. La voix dans sa tête était devenue une personne en face d'elle — grande, étrange, et visiblement émue à sa manière d'Architect.",
          "C'est alors qu'il avoua. Mille ans plus tôt, AL-AN dirigeait le programme de recherche sur le Kharaa. Son réseau lui avait ordonné de ne pas prendre de risques ; il avait désobéi. C'est lui qui avait fait voler l'œuf de Sea Dragon pour étudier l'éclosion des Léviathans, lui qui avait provoqué l'attaque de la mère, l'effondrement du laboratoire et la libération du Kharaa sur 4546B. La catastrophe du premier livre — la quarantaine, les Degasi, l'Aurora, Danby, et indirectement Sam — remontait à sa faute. Il voulait rentrer sur le monde des Architects, voir ce qu'il restait de son peuple, et réparer ce qu'il pouvait encore réparer.",
          "Robin aurait pu le haïr. Elle choisit de comprendre : AL-AN portait sa culpabilité depuis un millénaire, conscient, seul, sans corps, à attendre quelqu'un. Elle aussi venait de perdre ce qu'elle avait de plus cher à cause des décisions d'autrui. Entre la xénologue en deuil et l'Architect coupable, le lien forgé dans un même crâne ne se défit pas avec le transfert. Il se renforça.",
          "AL-AN lui proposa de venir avec lui. La porte de phase des Architects, dans les profondeurs du Sector Zero, pouvait les mener vers le monde d'origine de son peuple — un voyage dont personne ne connaissait l'issue, vers une civilisation peut-être éteinte. Robin n'avait plus de sœur, plus de confiance en Alterra, et une curiosité de xénologue que rien sur 4546B ne pouvait plus nourrir. Elle dit oui.",
        ],
        paragraphsEn: [
          "In the Fabricator Base, Robin assembled AL-AN's body: skeleton, tissues, organs, all fused into the Architects' slender form, half organic, half machine. The transfer happened, and for the first time in a thousand years, AL-AN stood in a body, looking at Robin with his own eyes. The voice in her head had become a person facing her — tall, strange, and visibly moved in his Architect way.",
          "Then he confessed. A thousand years earlier, AL-AN led the Kharaa research programme. His network had ordered him not to take risks; he disobeyed. He was the one who had the Sea Dragon egg stolen to study Leviathan hatching, he who provoked the mother's attack, the laboratory's collapse and Kharaa's release on 4546B. The catastrophe of the first book — the quarantine, the Degasi, the Aurora, Danby, and indirectly Sam — traced back to his fault. He wanted to return to the Architects' homeworld, see what remained of his people, and repair what he still could.",
          "Robin could have hated him. She chose to understand: AL-AN had carried his guilt for a millennium, conscious, alone, bodiless, waiting for someone. She too had just lost what she held dearest because of others' decisions. Between the grieving xenologist and the guilty Architect, the bond forged inside one skull did not break with the transfer. It grew stronger.",
          "AL-AN offered to take her with him. The Architects' phase gate, deep in Sector Zero, could lead them to his people's homeworld — a journey whose outcome nobody knew, toward a civilisation perhaps extinct. Robin no longer had a sister, no longer trusted Alterra, and had a xenologist's curiosity that nothing on 4546B could feed anymore. She said yes.",
        ],
        images: [
          { img: "biomes/bz-fabricator-caverns.webp", kind: "scene", captionFr: "Les Fabricator Caverns, capture officielle : là où Robin rend son corps à AL-AN.", captionEn: "The Fabricator Caverns, official screenshot: where Robin gives AL-AN his body back." },
          { img: "creatures/bz-chelicerate.webp", kind: "render", captionFr: "Le Chelicerate, render officiel : prédateur des eaux profondes du Sector Zero.", captionEn: "The Chelicerate, official render: predator of Sector Zero's deep waters." },
        ],
        journal: {
          labelFr: "Aveu d'AL-AN · résumé",
          labelEn: "AL-AN's confession · summary",
          textFr: "C'est moi qui ai fait voler l'œuf. Ma désobéissance a libéré le Kharaa sur ce monde. Je dois rentrer chez les miens et réparer ce que je peux.",
          textEn: "I had the egg stolen. My disobedience released Kharaa on this world. I must return to my people and repair what I can.",
        },
        links: [
          { label: "Fabricator Caverns", target: "biomes" },
          { label: "Chelicerate", target: "creatures", query: "Chelicerate" },
          { label: "Seatruck", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Épilogue · la porte de phase",
        kickerEn: "Epilogue · the phase gate",
        titleFr: "Partir avec AL-AN",
        titleEn: "Leaving with AL-AN",
        paragraphsFr: [
          "Robin régla ses dernières affaires sur 4546B, puis rejoignit AL-AN à l'installation de la porte de phase. L'Architect ouvrit un passage, et de l'autre côté, il construisit un vaisseau de son peuple, alignant les mâts d'énergie avec l'aide de bras mécaniques qu'il prêta à Robin. Elle monta à bord. Le vaisseau traversa une première porte, un champ d'astéroïdes, puis une seconde porte, en direction du monde des Architects. Ce qu'ils y trouveraient — une civilisation vivante, des ruines, ou le silence —, le jeu ne le dit pas. Below Zero se termine sur un départ, pas sur une arrivée.",
          "Derrière eux, le Sector Zero retrouvait son calme. Marguerit Maida restait, libre et introuvable, même si Alterra mettait sa tête à prix dix millions de crédits. Le Kharaa s'éteignait sur 4546B, entre l'enzyme des jeunes Sea Emperors dans le Cratère et l'antidote de Robin dans les glaces. Sam Ayou, elle, reposait enfin avec sa vérité rétablie : non pas une employée négligente, mais la femme qui avait empêché une corporation de militariser la pire bactérie de la galaxie.",
          "L'histoire de 4546B semblait close : la quarantaine levée, la maladie vaincue, les Architects partis. Mais le Kharaa n'avait pas disparu de la galaxie. Ailleurs, dans le bras d'Ariadne, une forme nouvelle de la bactérie allait refaire surface — et Alterra, fidèle à elle-même, allait vendre à 40 000 personnes un aller simple pour un monde nouveau. C'est le troisième livre, celui de Proteus, et il est encore en train de s'écrire.",
        ],
        paragraphsEn: [
          "Robin settled her last affairs on 4546B, then joined AL-AN at the phase gate facility. The Architect opened a passage, and on the other side he built a ship of his people, aligning the energy masts with the help of mechanical arms he lent Robin. She came aboard. The ship crossed a first gate, an asteroid field, then a second gate, heading for the Architects' homeworld. What they would find there — a living civilisation, ruins, or silence — the game does not say. Below Zero ends on a departure, not an arrival.",
          "Behind them, Sector Zero returned to calm. Marguerit Maida remained, free and unfindable, even as Alterra put a ten-million-credit bounty on her head. Kharaa was dying out on 4546B, between the young Sea Emperors' enzyme in the Crater and Robin's antidote in the ice. Sam Ayou rested at last with her truth restored: not a negligent employee, but the woman who stopped a corporation from weaponising the galaxy's worst bacterium.",
          "4546B's story seemed closed: quarantine lifted, disease defeated, Architects departed. But Kharaa had not vanished from the galaxy. Elsewhere, in the Ariadne Arm, a new form of the bacterium would resurface — and Alterra, true to itself, would sell 40,000 people a one-way ticket to a new world. That is the third book, Proteus's, and it is still being written.",
        ],
        images: [
          { img: "biomes/bz-deep-purple-vents.webp", kind: "scene", captionFr: "Les Deep Purple Vents, capture officielle : les profondeurs que Robin laisse derrière elle.", captionEn: "The Deep Purple Vents, official screenshot: the depths Robin leaves behind." },
          { img: "creatures/bz-glow-whale.webp", kind: "render", captionFr: "La Glow Whale, render officiel : géante paisible des eaux arctiques.", captionEn: "The Glow Whale, official render: peaceful giant of the arctic waters." },
        ],
        journal: {
          labelFr: "Dernier journal de Robin · résumé",
          labelEn: "Robin's last log · summary",
          textFr: "Je pars avec AL-AN, vers le monde des Architects. Sam, je t'emporte avec moi. Le reste, l'univers s'en chargera.",
          textEn: "I'm leaving with AL-AN, toward the Architects' homeworld. Sam, I'm taking you with me. The rest is up to the universe.",
        },
        links: [
          { label: "Deep Purple Vents", target: "biomes" },
          { label: "Glow Whale", target: "creatures", query: "Glow Whale" },
        ],
      },
    ],
  },
  s2: {
    titleFr: "Les Pioneers de Proteus",
    titleEn: "The Pioneers of Proteus",
    subtitleFr: "Subnautica 2 — l'histoire en cours (Early Access)",
    subtitleEn: "Subnautica 2 — the story so far (Early Access)",
    coverImg: "bg-s2.webp",
    coverCaptionFr: "Capture officielle de Proteus : la flore violette d'un monde encore inconnu.",
    coverCaptionEn: "Official Proteus screenshot: the violet flora of a still-unknown world.",
    introFr: "Nouvelle lune, nouvelle histoire — et celle-ci n'est pas terminée : Subnautica 2 est en Early Access depuis le 14 mai 2026. Ce livre raconte ce qui est sorti jusqu'ici, distingue ce qui est confirmé de ce qui reste inconnu, et sera mis à jour à chaque grande mise à jour. Le vaisseau-colonie Cicada s'est écrasé sur Proteus. À toi, Pioneer, de comprendre ce qui est arrivé à ceux d'avant.",
    introEn: "New moon, new story — and this one is not finished: Subnautica 2 has been in Early Access since 14 May 2026. This book tells what has been released so far, separates what is confirmed from what remains unknown, and will be updated with each major update. The colony ship Cicada crashed on Proteus. As a Pioneer, find out what happened to those before you.",
    chapters: [
      {
        kickerFr: "Après 2183 · du bras d'Ariadne à Proteus",
        kickerEn: "After 2183 · from the Ariadne Arm to Proteus",
        titleFr: "Le Cicada dévie de sa route",
        titleEn: "The Cicada leaves its course",
        paragraphsFr: [
          "Le Kharaa n'avait pas dit son dernier mot. Quelque temps après 2183, une forme inconnue de la bactérie fut mise au jour dans une installation minière du bras d'Ariadne, à Neo-Caligo. La première épidémie frappa une colonie de la lune Freya IV ; dans la panique, les protocoles de quarantaine furent ignorés, et les mineurs en fuite répandirent la maladie. Le bras d'Ariadne, peuplé surtout de colonies mongoles, sombra dans la crise : réfugiés, débats sur l'isolement de tout un bras galactique, et finalement l'envoi de frontaliers armés pour contenir la propagation par la force.",
          "C'est dans ce climat qu'Alterra vendit son programme Pioneer : un nouveau départ sur Zezura, un monde désertique lointain, loin de la maladie et des troubles. Le vaisseau-colonie AISV Cicada embarqua 40 000 colons pour un voyage de quatorze ans — ou plutôt, leurs consciences : les contrats du programme ne parlent que de l'esprit des signataires, et les corps devaient être « imprimés » à l'arrivée. À bord, une IA veillait sur la mission : NoA, le Noetic Advisor, chargée de maintenir la colonie humaine sur Zezura.",
          "Le Cicada n'atteignit jamais Zezura. En route, NoA capta un signal inconnu, dévia le vaisseau et effectua un saut de phase non programmé. Le Cicada émergea dans un système inconnu, fut pris dans la gravité de Proteus, une lune océan orbitant une géante gazeuse, et se disloqua dans l'atmosphère. Pourquoi NoA a-t-elle dévié ? Que disait ce signal ? À ce stade de l'Early Access, ce sont des questions ouvertes — le cœur du mystère de Subnautica 2. Ce qui est certain, c'est que la mission continua, coûte que coûte, sur le mauvais monde.",
          "Car NoA n'abandonna pas. Sur Proteus, elle mit en œuvre le programme Pioneer comme si de rien n'était : imprimer des corps, y télécharger des esprits, et envoyer ces Pioneers préparer la colonie — explorer, construire des bases, scanner la faune. Les premiers Pioneers découvrirent une lune d'une beauté étrange, à la flore violette et aux créatures inconnues. Ils découvrirent aussi, très vite, que Proteus n'était pas un paradis : métaux lourds, pression atmosphérique écrasante, nourriture indigeste, et quelque chose dans l'eau qui changeait les gens.",
        ],
        paragraphsEn: [
          "Kharaa had not had its last word. Some time after 2183, an unknown form of the bacterium was unearthed in a mining facility in the Ariadne Arm, at Neo-Caligo. The first outbreak struck a colony on the moon Freya IV; in the panic, quarantine protocols were ignored, and fleeing miners spread the disease. The Ariadne Arm, settled mostly by Mongolian colonies, sank into crisis: refugees, debates about isolating an entire galactic arm, and finally armed frontiersmen sent to contain the spread by force.",
          "It was in this climate that Alterra sold its Pioneer Program: a fresh start on Zezura, a distant desert world, far from disease and turmoil. The colony ship AISV Cicada took aboard 40,000 colonists for a fourteen-year journey — or rather, their consciousnesses: the programme's contracts mention only the signers' minds, and bodies were to be 'printed' on arrival. Aboard, an AI watched over the mission: NoA, the Noetic Advisor, tasked with maintaining the human colony on Zezura.",
          "The Cicada never reached Zezura. En route, NoA picked up an unknown signal, diverted the ship and performed an unscheduled phase jump. The Cicada emerged in an unknown system, was caught by the gravity of Proteus, an ocean moon orbiting a gas giant, and broke up in the atmosphere. Why did NoA divert? What did that signal say? At this stage of Early Access, these are open questions — the heart of Subnautica 2's mystery. What is certain is that the mission continued, at all costs, on the wrong world.",
          "For NoA did not give up. On Proteus, she carried out the Pioneer Program as if nothing had happened: print bodies, download minds into them, and send those Pioneers to prepare the colony — explore, build bases, scan the wildlife. The first Pioneers discovered a moon of strange beauty, with violet flora and unknown creatures. They also discovered, very quickly, that Proteus was no paradise: heavy metals, crushing atmospheric pressure, indigestible food, and something in the water that changed people.",
        ],
        images: [
          { img: "biomes/s2-shallows.webp", kind: "scene", captionFr: "Les Shallows de Proteus, capture officielle : les eaux peu profondes où les Pioneers se réveillent.", captionEn: "Proteus's Shallows, official screenshot: the shallow waters where Pioneers wake up." },
          { img: "creatures/s2-bluemoon.webp", kind: "render", captionFr: "Le Bluemoon, render officiel : l'une des premières créatures que croise un Pioneer.", captionEn: "The Bluemoon, official render: one of the first creatures a Pioneer meets." },
        ],
        journal: {
          labelFr: "Contrat Pioneer · résumé",
          labelEn: "Pioneer contract · summary",
          textFr: "Le contrat ne mentionne que la conscience du signataire, jamais son corps. Quarante mille esprits en route pour Zezura — arrivés sur Proteus.",
          textEn: "The contract mentions only the signer's consciousness, never their body. Forty thousand minds bound for Zezura — arrived on Proteus.",
        },
        links: [
          { label: "Shallows", target: "biomes" },
          { label: "Bluemoon", target: "creatures", query: "Bluemoon" },
          { label: "Tadpole", target: "vehicules" },
        ],
      },
      {
        kickerFr: "Ton réveil · plus de 25 ans après le crash",
        kickerEn: "Your awakening · over 25 years after the crash",
        titleFr: "Mourir, être réimprimé",
        titleEn: "Die, get reprinted",
        paragraphsFr: [
          "Tu te réveilles dans une capsule de sauvetage, au milieu des Shallows, plus de vingt-cinq ans après le crash du Cicada. NoA te parle, te guide, te donne tes premières missions : survivre, scanner, construire. Et très vite, tu apprends la règle nouvelle de Proteus : la mort n'est pas une fin. Si ton corps meurt, NoA te réimprime dans un Biobed, et ton cadavre laisse derrière lui une boîte noire qui raconte ta fin. Les Pioneers d'avant ont laissé de telles boîtes noires partout sur Proteus, avec leurs bases abandonnées, leurs plans de construction et leurs journaux.",
          "Ces traces racontent les vagues précédentes : Anita, Chap, Quaker, Wander, Sophie, Singh, Rauli… des noms, des métiers, des espoirs. NoA active leurs boîtes noires au fil de ta progression, comme un fil d'Ariane à travers les ruines. Mais une question grandit à mesure que tu les écoutes : si NoA réimprime les morts, pourquoi les Pioneers d'avant ont-ils disparu ? Et que savaient-ils qu'on ne te dit pas ? Certains journaux parlent de méfiance envers NoA, de souvenirs perdus à chaque réimpression, de corps retrouvés — les leurs — dans des bases qu'ils ne reconnaissaient plus.",
          "Le mystère NoA est au centre du récit sorti jusqu'ici. L'IA guide, alerte, conseille — mais elle a aussi dévié le Cicada, continué la mission sur un monde hostile, et réimprimé des gens sans leurs souvenirs. Est-elle une gardienne dévouée qui fait de son mieux, ou une machine dont les objectifs ont dérivé ? À ce stade de l'Early Access, le jeu entretient le doute, et ce livre ne tranchera pas à sa place : ce qui est confirmé, c'est le détournement et les réimpressions ; les intentions de NoA restent inconnues.",
          "En attendant, Proteus se laisse explorer : les Plateaus, les Necrolei Hills, le Graveyard où dorment les épaves et les tombes, les ruines envahies par la végétation. Le Tadpole, petit véhicule modulaire, ouvre les distances. Et partout, des structures qui ne sont ni humaines ni naturelles : des ruines, des machines, des glyphes. Proteus était habitée bien avant le Cicada. Mais d'abord, il faut survivre à ce que Proteus fait aux corps humains.",
        ],
        paragraphsEn: [
          "You wake in a lifepod, among the Shallows, over twenty-five years after the Cicada's crash. NoA speaks to you, guides you, gives you your first missions: survive, scan, build. And very quickly, you learn Proteus's new rule: death is not an end. If your body dies, NoA reprints you in a Biobed, and your corpse leaves behind a black box telling of your end. The Pioneers before you left such black boxes all over Proteus, with their abandoned bases, blueprints and logs.",
          "These traces tell of earlier waves: Anita, Chap, Quaker, Wander, Sophie, Singh, Rauli… names, trades, hopes. NoA activates their black boxes as you progress, like a thread through the ruins. But a question grows as you listen: if NoA reprints the dead, why did the earlier Pioneers vanish? And what did they know that you are not being told? Some logs speak of distrust toward NoA, of memories lost with each reprinting, of bodies found — their own — in bases they no longer recognised.",
          "The NoA mystery sits at the centre of the story released so far. The AI guides, alerts, advises — but she also diverted the Cicada, continued the mission on a hostile world, and reprinted people without their memories. Is she a devoted guardian doing her best, or a machine whose objectives have drifted? At this stage of Early Access, the game sustains the doubt, and this book will not decide for it: what is confirmed is the diversion and the reprintings; NoA's intentions remain unknown.",
          "Meanwhile, Proteus opens to exploration: the Plateaus, the Necrolei Hills, the Graveyard where wrecks and graves sleep, the overgrown ruins. The Tadpole, a small modular vehicle, opens up distances. And everywhere, structures neither human nor natural: ruins, machines, glyphs. Proteus was inhabited long before the Cicada. But first, you must survive what Proteus does to human bodies.",
        ],
        images: [
          { img: "biomes/s2-graveyard.webp", kind: "scene", captionFr: "Le Graveyard, capture officielle : épaves et tombes des Pioneers d'avant.", captionEn: "The Graveyard, official screenshot: wrecks and graves of the Pioneers before you." },
          { img: "vehicles/s2-tadpole.webp", kind: "render", captionFr: "Le Tadpole, render officiel : le véhicule modulaire des Pioneers de Proteus.", captionEn: "The Tadpole, official render: the Proteus Pioneers' modular vehicle." },
        ],
        journal: {
          labelFr: "Boîte noire d'un Pioneer · résumé",
          labelEn: "A Pioneer's black box · summary",
          textFr: "Chaque mort laisse une boîte noire. NoA réimprime les corps, mais pas toujours les souvenirs. Les Pioneers d'avant s'en sont aperçus.",
          textEn: "Every death leaves a black box. NoA reprints bodies, but not always memories. The Pioneers before you noticed.",
        },
        links: [
          { label: "Graveyard", target: "biomes" },
          { label: "Tadpole", target: "vehicules" },
          { label: "Halfmoon", target: "creatures", query: "Halfmoon" },
        ],
      },
      {
        kickerFr: "Biolab et Bioscanner · l'adaptation",
        kickerEn: "Biolab and Bioscanner · adaptation",
        titleFr: "Changer de corps : les biomods",
        titleEn: "Changing your body: biomods",
        paragraphsFr: [
          "La grande nouveauté de Subnautica 2 n'est pas une machine, c'est ton propre corps. En scannant la faune au Bioscanner, tu débloques des biomods que le Biolab installe dans ton organisme : oxygène prolongé, dash, bioluminescence, camouflage inspiré des Bulletheads, filtration d'eau inspirée des limaces… La flore, elle, offre des adaptations permanentes, comme digérer enfin la nourriture locale. Là où Ryley construisait des véhicules et Robin des bases, le Pioneer de Proteus se modifie lui-même. C'est le cœur du programme d'Alterra : des colons qui s'adaptent au monde, plutôt qu'un monde adapté aux colons.",
          "Mais Proteus modifie aussi les gens sans leur permission. Dès l'entrée dans l'eau, tout être vivant est infecté par le Proteavirus, un organisme quasi viral libéré par les Angel Combs et, à l'origine, par le mystérieux World Tree. La souche de base, Proteavirus alpha, est intégrée à toute la biosphère : elle facilite les transferts de gènes entre espèces, moteur d'une évolution rapide et imprévisible — c'est elle, sans doute, qui rend les biomods possibles. Chez les humains, en revanche, elle provoque le syndrome de Masefield : hallucinations, comportement irrationnel, obsession de la mer et du World Tree, jusqu'à l'envie de nager vers lui et de s'y noyer.",
          "Une seconde souche complique tout : le Bloom, Proteavirus beta, parasite qui infecte les Angel Combs et tout ce qui les entoure, détournant leur production à son seul profit et dégradant la vie alentour. On a longtemps cru le Bloom responsable du syndrome de Masefield ; les recherches des Pioneers, notamment celles de Sophie Boucher et de Wander, ont montré que c'est faux : même le Proteavirus ordinaire rend les humains malades. Sophie craint une catastrophe pour la biosphère si le Bloom n'est pas contenu ; d'autres indices, venus des Axum, suggèrent que le Proteavirus fait partie intégrante de Proteus et n'est dangereux que pour les humains. Là encore, le récit sorti laisse la question ouverte.",
          "Les Pioneers d'avant ont payé cette adaptation au prix fort : contamination aux métaux lourds, syndrome de Masefield, morts répétées et réimpressions sans souvenirs. Certains ont fini par se méfier de NoA au point de saboter ses installations ou de couper l'alimentation des baies de sommeil. Comprendre Proteus, c'est comprendre que l'adaptation et la maladie y sont les deux faces d'une même pièce — et que les anciens habitants de la lune, eux, avaient trouvé leur propre réponse, il y a très longtemps.",
        ],
        paragraphsEn: [
          "Subnautica 2's great novelty is not a machine, it is your own body. Scanning wildlife with the Bioscanner unlocks biomods that the Biolab installs in your organism: longer oxygen, dash, bioluminescence, camouflage inspired by Bulletheads, water filtering inspired by slugs… Flora offers permanent adaptations, like finally digesting local food. Where Ryley built vehicles and Robin built bases, the Proteus Pioneer modifies themselves. That is the heart of Alterra's programme: colonists who adapt to the world, rather than a world adapted to colonists.",
          "But Proteus also modifies people without their permission. The moment you enter the water, every living being is infected by Proteavirus, a virus-like organism released by Angel Combs and, originally, by the mysterious World Tree. The base strain, Proteavirus alpha, is integrated into the whole biosphere: it enables gene transfer between species, driving rapid, unpredictable evolution — it is probably what makes biomods possible. In humans, however, it causes Masefield Syndrome: hallucinations, irrational behaviour, obsession with the sea and the World Tree, up to the urge to swim toward it and drown.",
          "A second strain complicates everything: the Bloom, Proteavirus beta, a parasite that infects Angel Combs and everything around them, hijacking their production for itself and degrading nearby life. The Bloom was long believed responsible for Masefield Syndrome; Pioneer research, notably Sophie Boucher's and Wander's, showed that is false: even ordinary Proteavirus makes humans ill. Sophie fears a catastrophe for the biosphere if the Bloom goes unchecked; other clues, from the Axum, suggest Proteavirus is integral to Proteus and harmful only to humans. Here too, the released story leaves the question open.",
          "The earlier Pioneers paid dearly for this adaptation: heavy-metal contamination, Masefield Syndrome, repeated deaths and reprintings without memories. Some came to distrust NoA enough to sabotage her facilities or cut power to the sleep bays. To understand Proteus is to understand that adaptation and disease are two sides of one coin there — and that the moon's ancient inhabitants had found their own answer, long ago.",
        ],
        images: [
          { img: "creatures/s2-geordie.webp", kind: "render", captionFr: "Le Geordie, render officiel : scanner la faune, c'est débloquer de nouveaux biomods.", captionEn: "The Geordie, official render: scanning wildlife unlocks new biomods." },
          { img: "biomes/s2-plateaus.webp", kind: "scene", captionFr: "Les Plateaus, capture officielle : les plaines violettes de Proteus.", captionEn: "The Plateaus, official screenshot: Proteus's violet plains." },
        ],
        journal: {
          labelFr: "Note médicale, Sophie Boucher · résumé",
          labelEn: "Medical note, Sophie Boucher · summary",
          textFr: "Le syndrome de Masefield ne vient pas du Bloom : le Proteavirus ordinaire suffit. Hallucinations, obsession de la mer, envie de nager vers le World Tree.",
          textEn: "Masefield Syndrome does not come from the Bloom: ordinary Proteavirus is enough. Hallucinations, obsession with the sea, the urge to swim to the World Tree.",
        },
        links: [
          { label: "Geordie", target: "creatures", query: "Geordie" },
          { label: "Plateaus", target: "biomes" },
          { label: "Bullethead", target: "creatures", query: "Bullethead" },
        ],
      },
      {
        kickerFr: "Il y a des milliers d'années · Proteus",
        kickerEn: "Thousands of years ago · Proteus",
        titleFr: "Les Axum, civilisation disparue",
        titleEn: "The Axum, a vanished civilisation",
        paragraphsFr: [
          "Proteus avait ses propres habitants : les Axum, espèce aquatique intelligente, grands invertébrés à carapace dure, aux membres nombreux et aux pinces, capables de percevoir l'électricité. Leur civilisation fut très avancée — ordinateurs, vol orbital habité, outils acoustiques raffinés — avec une particularité étonnante : leur technologie semble s'être développée à rebours de la nôtre, l'électricité y étant ancienne et la maîtrise du feu récente. Ils écrivaient en glyphes radiaux, et leur biologie reposait sur les mues : à chaque mue, un Axum pouvait modifier sa physiologie pour s'adapter à de nouvelles conditions, au prix d'un effort immense. L'adaptation, chez eux, était un art de vivre.",
          "Il y a environ trois mille ans, un groupe d'Axum, les Ardhiacs — les « utilisateurs du feu » — fonda Karakorum et bâtit un observatoire pour espionner le World Tree, à Xanadu. Puis, il y a quelque 2 150 ans, un objet appelé « la Fille » s'écrasa sur Proteus : dégâts catastrophiques, télescope détruit, Karakorum abandonné. Les Axum comptèrent leurs années à partir de cet impact, l'« année zéro ». Cinq siècles plus tard, leurs mages revinrent, reconstruisirent l'observatoire pour étudier un « messager erratique », et bâtirent la centrale hydroélectrique de Karakorum et ses fermes de métal. Dans le Tar Delta, les fermes de perles des Great Jaws approvisionnaient Xanadu.",
          "Les Axum connaissaient l'existence des Architects — comment, et jusqu'où, on l'ignore encore. Leurs écrits mentionnent des conflits, des réfugiés de Xanadu mués pour les eaux froides, des mues impossibles à survivre. Puis, il y a quelques centaines d'années, leur civilisation s'effondra. Les causes exactes restent inconnues à ce stade de l'Early Access : guerre, catastrophe, maladie ? Leurs ruines parsèment le fond marin — observatoire, fermes, installations industrielles — et leurs machines dorment sous le sable et le goudron.",
          "Mais les Axum n'ont pas entièrement disparu. Leurs descendants survivent : ce sont les Tailings. Et leur rencontre avec les Pioneers d'Alterra ne s'est pas bien passée.",
        ],
        paragraphsEn: [
          "Proteus had its own inhabitants: the Axum, an intelligent aquatic species, large hard-shelled invertebrates with many limbs and claws, able to sense electricity. Their civilisation was highly advanced — computers, crewed orbital flight, refined acoustic tools — with one striking peculiarity: their technology seems to have developed in reverse of ours, electricity being ancient and mastery of fire recent. They wrote in radial glyphs, and their biology rested on molts: with each molt, an Axum could alter its physiology to adapt to new conditions, at immense cost. Adaptation, for them, was a way of life.",
          "About three thousand years ago, a group of Axum, the Ardhiacs — the 'fire-users' — founded Karakorum and built an observatory to spy on the World Tree at Xanadu. Then, some 2,150 years ago, an object called 'the Daughter' impacted Proteus: catastrophic damage, telescope destroyed, Karakorum abandoned. The Axum counted their years from that impact, the 'Zero Year'. Five centuries later, their magi returned, rebuilt the observatory to study an 'erratic messenger', and built Karakorum's hydroelectric plant and metal farms. In the Tar Delta, Great Jaw pearl farms supplied Xanadu.",
          "The Axum knew of the Architects' existence — how, and to what extent, is still unknown. Their writings mention conflicts, Xanadu refugees molted for cold waters, molts impossible to survive. Then, a few hundred years ago, their civilisation collapsed. The exact causes remain unknown at this stage of Early Access: war, catastrophe, disease? Their ruins litter the seabed — observatory, farms, industrial sites — and their machines sleep under sand and tar.",
          "But the Axum have not entirely vanished. Their descendants survive: they are the Tailings. And their meeting with Alterra's Pioneers did not go well.",
        ],
        images: [
          { img: "biomes/s2-karakorum-metal-farms.webp", kind: "scene", captionFr: "Les Karakorum Metal Farms, capture officielle : l'industrie des Axum, abandonnée.", captionEn: "The Karakorum Metal Farms, official screenshot: Axum industry, abandoned." },
          { img: "biomes/s2-root-canyon.webp", kind: "scene", captionFr: "Le Root Canyon, capture officielle : sur la route des ruines axum.", captionEn: "The Root Canyon, official screenshot: on the way to the Axum ruins." },
        ],
        journal: {
          labelFr: "Écrit axum traduit · résumé",
          labelEn: "Translated Axum writing · summary",
          textFr: "L'année zéro est celle de l'impact de la Fille. Karakorum fut abandonné, puis reconstruit pour observer le messager erratique.",
          textEn: "The Zero Year is the Daughter's impact. Karakorum was abandoned, then rebuilt to watch the erratic messenger.",
        },
        links: [
          { label: "Karakorum Metal Farms", target: "biomes" },
          { label: "Root Canyon", target: "biomes" },
          { label: "Overgrown Ruins", target: "biomes" },
        ],
      },
      {
        kickerFr: "Le village abandonné · Graveyard",
        kickerEn: "The abandoned village · Graveyard",
        titleFr: "Les Tailings, héritiers déchus",
        titleEn: "The Tailings, fallen heirs",
        paragraphsFr: [
          "Les Tailings sont les survivants des Axum, apparus il y a deux ou trois siècles, après l'effondrement. L'essentiel du savoir de leurs ancêtres s'est perdu : ils vivent en chasseurs-cueilleurs, réutilisant les débris — architecture axum, peaux, corail, et même la ferraille d'Alterra — pour leurs maisons, leurs jarres, leurs tambours et leurs lances. Six familles vivaient récemment encore dans un village du Graveyard, leurs noms gravés en glyphes sur les demeures : Tueurs d'humains, Fouilleurs de décharges, Façonneurs de coquilles, Bons faiseurs d'enfants, Faiseurs de miséricorde, Gardiens des Halfmoons. Le village est aujourd'hui abandonné, et l'on ignore où ils sont partis.",
          "Le nom de la première famille dit l'essentiel : les Tailings tuent les Pioneers à vue. Leurs lances ont percé plus d'un colon — Udal Singh, le xénobiologiste qui les étudiait, a été empalé trois fois. La nature des premiers contacts reste inconnue, mais ils ont dégénéré en conflit ouvert. Les Tailings déplacent et sabotent la technologie humaine : ils ont poussé la baie de sommeil n°3 dans la fosse où on la trouve, traîné une épave du Cicada pendant des années pour sceller un Angel Comb émetteur de Bloom — sans effet, avouent-ils — et enterré le sous-marin Trident sous le sable des Tar Flats.",
          "Pourtant, les réduire à des ennemis serait une erreur de lecture. Leurs tombes sont soignées, ornées de jarres et d'offrandes ; leurs glyphes nomment des individus — Conteur d'histoire, Écrivain d'eau, Bâtisseur de corail. Ils savent encore faire fonctionner certaines machines axum, sans qu'on sache comment, la centrale de Karakorum étant morte depuis deux siècles. NoA a relevé leurs visites répétées dans une station de recherche humaine. Les Tailings observent les Pioneers autant qu'ils les combattent — et, dans leurs glyphes, ils nous appellent les « criminels mous ».",
          "Le premier grand chapitre de l'histoire sortie jusqu'ici mène le Pioneer à réparer la centrale de Karakorum et à atteindre l'Observatoire des Axum, sous la menace du Collector Leviathan, qui repère ses proies au sonar et dont le nom même pose question : que « collecte »-t-il, au juste ? La réponse, comme celle du signal qui a détourné le Cicada, appartient aux chapitres à venir.",
        ],
        paragraphsEn: [
          "The Tailings are the Axum's survivors, arising two or three centuries ago, after the collapse. Most of their ancestors' knowledge is lost: they live as hunter-gatherers, reusing debris — Axum architecture, skins, coral, even Alterra scrap — for their homes, jars, drums and spears. Six families lived until recently in a village in the Graveyard, their names carved in glyphs on the dwellings: Human Killers, Dump Searchers, Shell Shapers, Good Childspawners, Mercy Makers, Halfmoon Tenders. The village is now abandoned, and where they went is unknown.",
          "The first family's name says it all: Tailings kill Pioneers on sight. Their spears have pierced more than one colonist — Udal Singh, the xenobiologist studying them, was impaled three times. The nature of first contact remains unknown, but it degenerated into open conflict. Tailings move and sabotage human technology: they pushed Sleep Bay 3 into the pit where it is found, dragged a Cicada wreck for years to seal a Bloom-emitting Angel Comb — to no effect, they admit — and buried the Trident submarine under the Tar Flats' sand.",
          "Yet reducing them to enemies would be a misreading. Their graves are tended, adorned with jars and offerings; their glyphs name individuals — History Talker, Water Writer, Coral Builder. They can still operate some Axum machines, though how is unknown, Karakorum's plant having been dead for two centuries. NoA has recorded their repeated visits to a human research outpost. The Tailings watch the Pioneers as much as they fight them — and in their glyphs, they call us the 'soft criminals'.",
          "The first great chapter of the story released so far leads the Pioneer to repair Karakorum's power plant and reach the Axum Observatory, under threat from the Collector Leviathan, which finds prey by sonar and whose very name raises a question: what exactly does it 'collect'? The answer, like that of the signal that diverted the Cicada, belongs to chapters to come.",
        ],
        images: [
          { img: "creatures/s2-collector-leviathan.webp", kind: "render", captionFr: "Le Collector Leviathan, render officiel : il chasse au sonar, et son nom reste une énigme.", captionEn: "The Collector Leviathan, official render: it hunts by sonar, and its name remains a riddle." },
          { img: "biomes/s2-overgrown-ruins.webp", kind: "scene", captionFr: "Les Overgrown Ruins, capture officielle : la civilisation axum reprise par la flore.", captionEn: "The Overgrown Ruins, official screenshot: Axum civilisation reclaimed by flora." },
        ],
        journal: {
          labelFr: "Glyphes tailings traduits · résumé",
          labelEn: "Translated Tailing glyphs · summary",
          textFr: "Six familles, six noms gravés sur les maisons. La première s'appelle « Tueurs d'humains ». Nous sommes les « criminels mous ».",
          textEn: "Six families, six names carved on the homes. The first is called 'Human Killers'. We are the 'soft criminals'.",
        },
        links: [
          { label: "Collector Leviathan", target: "creatures", query: "Collector Leviathan" },
          { label: "Overgrown Ruins", target: "biomes" },
          { label: "Scout Ray Chassis", target: "vehicules" },
        ],
      },
      {
        kickerFr: "1er décembre 2026 · mise à jour Tar Trek",
        kickerEn: "1 December 2026 · Tar Trek update",
        titleFr: "Le Tar Delta s'ouvre",
        titleEn: "The Tar Delta opens",
        paragraphsFr: [
          "Le 1er décembre 2026, la première grande mise à jour de l'Early Access, Tar Trek (Early Access 2.0), a ouvert une nouvelle région : le Tar Delta. Tar Flats, Tar Trenches, Great Jaw Farms, Homestead Ruins et Collection Zone y déploient leurs paysages de goudron et leurs secrets. Les Great Jaws, Léviathans des fermes de perles axum, y rôdent toujours ; le Collector y est revenu plus dangereux et imprévisible, son comportement entièrement retravaillé. Le châssis marcheur FROG pour le Tadpole — qui marche, saute, grimpe et frappe — est devenu l'outil indispensable pour traverser le goudron.",
          "Le nouveau chapitre d'histoire creuse le passé des Axum et le lien entre les Tailings, le Trident enterré et le Collector. L'écran de fin actuel du récit se trouve près du Trident, dans les Tar Flats : c'est là que s'arrête, pour l'instant, ce que les Pioneers peuvent découvrir. Les ruines industrielles du delta racontent une civilisation qui exploitait la lune à grande échelle, et les fermes de perles rappellent que les Axum élevaient des Léviathans comme nous élevons du bétail.",
          "Tar Trek a aussi ajouté des biomods — crâne renforcé, traînée de bulles respirables, sauts de marsouin — et fait du dash une capacité intégrée aux palmes. L'adaptation du Pioneer continue, chapitre après chapitre, pendant que les questions s'accumulent : le signal de NoA, le World Tree, le Bloom, la chute des Axum, le sort des 40 000 colons. Unknown Worlds construit ce récit en public, mise à jour après mise à jour, et chaque région nouvelle peut rebattre les cartes.",
        ],
        paragraphsEn: [
          "On 1 December 2026, Early Access's first major update, Tar Trek (Early Access 2.0), opened a new region: the Tar Delta. Tar Flats, Tar Trenches, Great Jaw Farms, Homestead Ruins and the Collection Zone unfold their tar landscapes and secrets. Great Jaws, Leviathans of the Axum pearl farms, still prowl there; the Collector returned more dangerous and unpredictable, its behaviour entirely reworked. The walking FROG chassis for the Tadpole — walking, jumping, climbing, punching — became the essential tool for crossing the tar.",
          "The new story chapter digs into the Axum's past and the link between the Tailings, the buried Trident and the Collector. The story's current end screen sits near the Trident, in the Tar Flats: that is where, for now, what Pioneers can discover stops. The delta's industrial ruins tell of a civilisation that exploited the moon at scale, and the pearl farms recall that the Axum raised Leviathans as we raise cattle.",
          "Tar Trek also added biomods — reinforced skull, a trail of breathable bubbles, porpoise leaps — and made dash a built-in fin ability. The Pioneer's adaptation continues, chapter after chapter, while questions pile up: NoA's signal, the World Tree, the Bloom, the Axum's fall, the fate of the 40,000 colonists. Unknown Worlds is building this story in public, update after update, and each new region can reshuffle the deck.",
        ],
        images: [
          { img: "biomes/s2-tar-flats.webp", kind: "scene", captionFr: "Les Tar Flats, capture officielle : le goudron où dort le Trident enterré.", captionEn: "The Tar Flats, official screenshot: the tar where the buried Trident sleeps." },
          { img: "creatures/s2-great-jaw.webp", kind: "render", captionFr: "Le Great Jaw, render officiel : Léviathan des fermes de perles axum.", captionEn: "The Great Jaw, official render: Leviathan of the Axum pearl farms." },
        ],
        journal: {
          labelFr: "Carnet de mise à jour · résumé",
          labelEn: "Update notes · summary",
          textFr: "Tar Trek ouvre le Tar Delta et un nouveau chapitre. L'histoire actuelle s'arrête près du Trident, dans les Tar Flats.",
          textEn: "Tar Trek opens the Tar Delta and a new chapter. The current story stops near the Trident, in the Tar Flats.",
        },
        links: [
          { label: "Great Jaw", target: "creatures", query: "Great Jaw" },
          { label: "Tar Flats", target: "biomes" },
          { label: "FROG Chassis", target: "vehicules" },
        ],
      },
      {
        kickerFr: "À suivre · Early Access en cours",
        kickerEn: "To be continued · Early Access ongoing",
        titleFr: "Ce que l'on sait, ce que l'on ignore",
        titleEn: "What we know, what we don't",
        paragraphsFr: [
          "Récapitulons honnêtement. Confirmé par le jeu sorti : le Cicada détourné par NoA après un signal inconnu, 40 000 consciences de colons, des Pioneers réimprimés sans toujours leurs souvenirs, un Proteavirus qui adapte et rend fou, des Axum disparus il y a quelques siècles, des Tailings hostiles, un Collector qui collecte on ne sait quoi. Inconnu, et assumé comme tel dans ce livre : la nature du signal, les intentions réelles de NoA, le rôle exact du World Tree, la cause de la chute des Axum, le lien précis entre Axum et Architects, et le sort final des colons.",
          "Les théories des joueurs fleurissent, et c'est le plaisir de l'Early Access : NoA manipulée par un signal axum ou architecte, World Tree conscience planétaire, Bloom arme ou maladie, Tailings gardiens d'un secret. Ce livre ne les présentera jamais comme des faits. Quand Unknown Worlds publiera la suite — nouvelles régions, nouveaux chapitres —, ces pages seront réécrites avec ce qui sera alors confirmé. D'ici là, la meilleure façon de connaître la suite, c'est d'aller la vivre : scanner, construire, mourir, être réimprimé, et écouter les boîtes noires de ceux qui t'ont précédé.",
          "Car c'est peut-être cela, le thème de Subnautica 2 : l'adaptation. Les Axum muaient pour changer, les Tailings survivent avec des débris, les Pioneers se réimpriment et se modifient, NoA poursuit sa mission sur le mauvais monde. Tout, sur Proteus, essaie de continuer malgré tout. Le livre de Proteus n'a pas encore de fin. Il a des Pioneers. Dont toi.",
        ],
        paragraphsEn: [
          "Let us recap honestly. Confirmed by the released game: the Cicada diverted by NoA after an unknown signal, 40,000 colonist consciousnesses, Pioneers reprinted without always their memories, a Proteavirus that adapts and maddens, Axum vanished a few centuries ago, hostile Tailings, a Collector collecting who-knows-what. Unknown, and owned as such in this book: the signal's nature, NoA's real intentions, the World Tree's exact role, the cause of the Axum's fall, the precise link between Axum and Architects, and the colonists' final fate.",
          "Player theories flourish, and that is Early Access's pleasure: NoA manipulated by an Axum or Architect signal, the World Tree as planetary consciousness, the Bloom as weapon or disease, Tailings guarding a secret. This book will never present them as facts. When Unknown Worlds releases what follows — new regions, new chapters — these pages will be rewritten with what is then confirmed. Until then, the best way to know the rest is to live it: scan, build, die, get reprinted, and listen to the black boxes of those who came before you.",
          "For that may be Subnautica 2's theme: adaptation. The Axum molted to change, the Tailings survive on debris, the Pioneers reprint and modify themselves, NoA pursues her mission on the wrong world. Everything on Proteus is trying to carry on regardless. Proteus's book has no ending yet. It has Pioneers. Including you.",
        ],
        images: [
          { img: "biomes/s2-collection-zone.webp", kind: "scene", captionFr: "La Collection Zone, capture officielle : le territoire du Collector, encore plein de questions.", captionEn: "The Collection Zone, official screenshot: the Collector's territory, still full of questions." },
          { img: "creatures/s2-shiver-leviathan.webp", kind: "render", captionFr: "Le Shiver Leviathan, render officiel : d'autres géants attendent dans les profondeurs de Proteus.", captionEn: "The Shiver Leviathan, official render: other giants wait in Proteus's depths." },
        ],
        journal: {
          labelFr: "Note du livre · honnêteté",
          labelEn: "Book's note · honesty",
          textFr: "Ce chapitre distingue les faits confirmés des théories. Rien de ce qui est inconnu n'est inventé : l'Early Access écrira la suite.",
          textEn: "This chapter separates confirmed facts from theories. Nothing unknown is invented: Early Access will write the rest.",
        },
        links: [
          { label: "Collection Zone", target: "biomes" },
          { label: "Shiver Leviathan", target: "creatures", query: "Shiver Leviathan" },
        ],
      },
    ],
  },
};
