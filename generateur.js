const fs = require("fs");
const path = require("path");

const FICHIER_SORTIE = path.join(__dirname, "morceau-genere.js");
const PAS = 16;
const LETTRES = ["A", "B", "C", "D"];

const entier = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const choix = (liste) => liste[entier(0, liste.length - 1)];
const chance = (probabilite) => Math.random() < probabilite;

const NOMS_NOTES = ["c", "db", "d", "eb", "e", "f", "gb", "g", "ab", "a", "bb", "b"];

const MODES = {
  majeur: {
    gamme: [0, 2, 4, 5, 7, 9, 11],
    pentatonique: [0, 2, 4, 7, 9],
    progressions: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 2, 5], [1, 4, 0, 5]],
  },
  mineur: {
    gamme: [0, 2, 3, 5, 7, 8, 10],
    pentatonique: [0, 3, 5, 7, 10],
    progressions: [[0, 5, 2, 6], [0, 3, 5, 6], [0, 6, 5, 6], [5, 6, 0, 2]],
  },
};

const nomNote = (midi) => NOMS_NOTES[midi % 12] + (Math.floor(midi / 12) - 1);

const placer = (midi, min) => min + ((((midi - min) % 12) + 12) % 12);

function construireAccord(tonique, gamme, degre, nbNotes) {
  return Array.from({ length: nbNotes }, (_, i) => tonique + gamme[(degre + i * 2) % 7]);
}

function compresser(elements) {
  const groupes = [];
  for (const element of elements) {
    const dernier = groupes[groupes.length - 1];
    if (dernier && dernier.element === element) dernier.total++;
    else groupes.push({ element, total: 1 });
  }
  return groupes.map(({ element, total }) => (total > 1 ? `${element}!${total}` : element)).join(" ");
}

const avecDuree = (element, duree) => (duree > 1 ? `${element}@${duree}` : element);

const GROSSES_CAISSES = [
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0.2],
  [1, 0, 0, 0.3, 0, 0, 0.5, 0, 0.8, 0, 0.5, 0, 0, 0, 0.3, 0],
];
const CAISSE_CLAIRE = [0, 0, 0, 0, 1, 0, 0, 0.15, 0, 0.15, 0, 0, 1, 0, 0, 0.1];
const CHARLESTON_OUVERT = [0, 0, 0.2, 0, 0, 0, 0.2, 0, 0, 0, 0.2, 0, 0, 0, 0.6, 0];

function genererRythme(son, probabilites) {
  return probabilites.map((p) => (chance(p) ? son : "~"));
}

function ajouterRelance(motif, son) {
  const relance = choix([
    [son, son, "~", "~"],
    [son, "~", son, son],
    [son, son, son, son],
  ]);
  return [...motif.slice(0, 12), ...relance];
}

function genererPercussions() {
  const densite = choix([0.1, 0.3, 0.6]);
  const charleston = Array.from({ length: PAS }, (_, i) => (i % 2 === 0 ? 0.95 : densite));

  const kick = genererRythme("bd", choix(GROSSES_CAISSES));
  const snare = genererRythme("sd", CAISSE_CLAIRE);
  const hat = genererRythme("hh", charleston);

  return {
    kick: { A: compresser(kick) },
    snare: { A: compresser(snare), B: compresser(ajouterRelance(snare, "sd")) },
    hat: { A: compresser(hat), B: compresser(genererRythme("hh", charleston)) },
    openHat: { A: compresser(genererRythme("oh", CHARLESTON_OUVERT)) },
  };
}

function genererBasse(accords) {
  const probabilites = [1, 0.1, 0.5, 0.4, 0.2, 0.4, 0.6, 0.1, 0.7, 0.1, 0.5, 0.3, 0.2, 0.2, 0.6, 0.4];
  const rythme = probabilites.map(chance);
  const motifs = {};

  accords.forEach((accord, mesure) => {
    const fondamentale = placer(accord[0], 28);
    const quinte = placer(accord[2], 28);
    const suivante = placer(accords[(mesure + 1) % accords.length][0], 28);
    const selection = [fondamentale, fondamentale, fondamentale, quinte, fondamentale + 12];

    const notes = rythme.map((joue, pas) => {
      if (!joue) return "~";
      if (pas === 0) return nomNote(fondamentale);
      if (pas === PAS - 1) return nomNote(suivante);
      return nomNote(choix(selection));
    });
    motifs[LETTRES[mesure]] = compresser(notes);
  });
  return motifs;
}

function decouperMesure() {
  return choix([
    [["accord", 5], ["silence", 1], ["accord", 9], ["silence", 1]],
    [["accord", 3], ["accord", 3], ["silence", 2], ["accord", 6], ["silence", 2]],
    [["accord", 14], ["silence", 2]],
    [["silence", 2], ["accord", 2], ["silence", 4], ["accord", 2], ["silence", 2], ["accord", 3], ["silence", 1]],
    [["accord", 7], ["silence", 1], ["accord", 3], ["silence", 1], ["accord", 3], ["silence", 1]],
  ]);
}

function genererPiano(accords) {
  const rythmes = [decouperMesure(), decouperMesure()];
  const motifs = {};

  accords.forEach((accord, mesure) => {
    const notes = accord.map((note) => placer(note, 53)).sort((a, b) => a - b);
    const texte = `[${notes.map(nomNote).join(",")}]`;

    motifs[LETTRES[mesure]] = rythmes[mesure % 2]
      .map(([type, duree]) => avecDuree(type === "accord" ? texte : "~", duree))
      .join(" ");
  });
  return motifs;
}

function genererMelodie(accords, tonique, pentatonique) {
  const echelle = [];
  for (let midi = 67; midi <= 79; midi++) {
    if (pentatonique.includes((midi - tonique + 120) % 12)) echelle.push(midi);
  }

  let position = entier(1, echelle.length - 2);
  const motifs = {};

  accords.forEach((accord, mesure) => {
    const notesAccord = accord.map((note) => note % 12);
    const morceaux = [];
    let pas = 0;

    while (pas < PAS) {
      const duree = Math.min(choix([2, 2, 2, 3, 4]), PAS - pas);

      if (chance(0.25)) {
        morceaux.push(avecDuree("~", duree));
      } else {
        position = Math.max(0, Math.min(echelle.length - 1, position + choix([-2, -1, -1, 0, 1, 1, 2])));
        if (pas % 4 === 0) {
          const possibles = echelle.map((_, i) => i).filter((i) => notesAccord.includes(echelle[i] % 12));
          if (possibles.length > 0) {
            possibles.sort((a, b) => Math.abs(a - position) - Math.abs(b - position));
            position = possibles[0];
          }
        }
        morceaux.push(avecDuree(nomNote(echelle[position]), duree));
      }
      pas += duree;
    }
    motifs[LETTRES[mesure]] = morceaux.join(" ");
  });
  return motifs;
}

const SUITES = {
  kick: ["A", "A", "A", "A"],
  snare: ["A", "A", "A", "B"],
  hat: ["A", "B", "A", "B"],
  openHat: ["A", "A", "A", "A"],
  bass: LETTRES,
  piano: LETTRES,
  lead: LETTRES,
};

function genererStructure() {
  const couplet = ["kick", "snare", "hat", "bass", choix(["piano", "openHat"])];
  const refrain = Object.keys(SUITES);
  const pont = choix([["piano", "lead"], ["bass", "hat", "lead"], ["kick", "piano"]]);

  return [
    { nom: "intro", mesures: 4, pistes: choix([["piano"], ["piano", "hat"], ["kick", "hat"]]) },
    { nom: "couplet", mesures: choix([4, 8]), pistes: couplet },
    { nom: "refrain", mesures: 8, pistes: refrain },
    { nom: "couplet", mesures: choix([4, 8]), pistes: couplet },
    { nom: "pont", mesures: 4, pistes: pont },
    { nom: "refrain", mesures: 8, pistes: refrain },
    { nom: "fin", mesures: 4, pistes: ["piano", "bass"] },
  ];
}

function sequence(piste, structure) {
  const mesures = structure.flatMap((section) =>
    Array.from({ length: section.mesures }, (_, i) => (section.pistes.includes(piste) ? SUITES[piste][i % 4] : "~"))
  );
  return `<${compresser(mesures)}>`;
}

function ecrireMotifs(nom, motifs) {
  const lignes = Object.entries(motifs).map(([lettre, motif]) => `  ${lettre}: "${motif}"`);
  return `const ${nom}Motifs = {\n${lignes.join(",\n")}\n}`;
}

function genererMorceau() {
  const tempo = entier(84, 132);
  const nomMode = choix(Object.keys(MODES));
  const mode = MODES[nomMode];
  const tonique = entier(48, 59);
  const progression = choix(mode.progressions);
  const nbNotes = choix([3, 4]);
  const accords = progression.map((degre) => construireAccord(tonique, mode.gamme, degre, nbNotes));

  const motifs = {
    ...genererPercussions(),
    bass: genererBasse(accords),
    piano: genererPiano(accords),
    lead: genererMelodie(accords, tonique, mode.pentatonique),
  };
  const structure = genererStructure();

  const sons = {
    bass: choix(["gm_synth_bass_1", "gm_synth_bass_2", "gm_electric_bass_finger"]),
    piano: choix(["gm_epiano1", "gm_epiano2", "gm_piano"]),
    lead: choix(["gm_soprano_sax", "gm_flute", "gm_vibraphone", "gm_lead_2_sawtooth"]),
  };
  const gains = { kick: 0.5, snare: 0.4, hat: 0.22, openHat: 0.18, bass: 0.4, piano: 0.28, lead: 0.2 };

  const pistes = Object.keys(SUITES).map((piste) => {
    const suite = `"${sequence(piste, structure)}".pickRestart(${piste}Motifs)`;
    const source = sons[piste] ? `note(${suite}).s("${sons[piste]}")` : `s(${suite})`;
    return `  ${source}.gain(${gains[piste]})`;
  });

  const tonalite = `${NOMS_NOTES[tonique % 12]} ${nomMode}`;
  const plan = structure.map((section) => `${section.nom} (${section.mesures})`).join(", ");

  const code = [
    `setcpm(${tempo}/4)`,
    "",
    ...Object.entries(motifs).map(([nom, motif]) => ecrireMotifs(nom, motif) + "\n"),
    `stack(\n${pistes.join(",\n")}\n)`,
    "",
  ].join("\n");

  return { code, tempo, tonalite, plan };
}

const morceau = genererMorceau();
fs.writeFileSync(FICHIER_SORTIE, morceau.code);

console.log(`Morceau enregistré dans ${path.basename(FICHIER_SORTIE)}`);
console.log(`Tempo : ${morceau.tempo} | Tonalité : ${morceau.tonalite}`);
console.log(`Structure : ${morceau.plan}`);
