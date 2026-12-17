setcpm(114/4)

const kick = s("<~ [bd!4]!99>").gain(0.49)

const snareMotifs = {
  A: "~ sd ~ sd",
  B: "~ sd sd [sd!2 ~!2]"
}

const pedal_hatMotifs = {
  A: "hh!2 ~ hh",
  B: "hh!4"
}

const bassMotifs = {
  A: "eb1 ~ eb1!2 ~ c2 bb1 ~ ab1 ~ ab1 ~!3 eb1 ab1",
  B: "f1 ~ f1!2 ~ c2 bb1 ~!3 bb1!3 c2 ~ bb1",
  C: "eb1 ~ eb1!2 ~ c2 bb1 ~ ab1 ~ ab1 ~!3 ab1!2",
  D: "f1 ~ f1!2 ~ c2 bb1 ~!3 ab1 ~ ab1!2 ~ db2"
}

const epiano2Motifs = {
  A: "[gb3,bb3,db4,f4]@5 ~ [ab3,bb3,c4,eb4]@9 ~",
  B: "[ab3,c4,eb4]@5 ~ [f3,ab3,db4]@8 ~@2"
}

const epiano2 = note(`<
  ~ A B A B A B C@2 D E D ~ D F D ~@5 A B A G A B A G H E H ~ H E H ~@5 A B A G A B A G A B A G A B A I ~@20 A B A G A B
  A G A B A G A B A G A B J ~@4
>`.pickRestart({
  A: epiano2Motifs.A, B: epiano2Motifs.B,
  C: "[[gb3,bb3,db4,f4]@5 ~ [ab3,bb3,c4,eb4]@7 ~ [ab3,c4,eb4]@4 [ab3,db4,f4] ~ [ab3,db4,f4]@11 ~]/2", 
  D: "[gb3,bb3,db4,f4]@15 ~", E: "[ab3,bb3,c4,eb4]@7 ~", F: "[ab3,c4,eb4]@7 ~", G: "[ab3,c4,eb4]@2 [ab3,db4,f4]@5 ~",
  H: "[gb3,bb3,db4,f4]@7 ~", I: "[ab3,c4,eb4]@4 [ab3,db4,f4]@9 ~@3", J: "f4@5 ~@11",
})).s("gm_epiano2").gain(0.27)

const epiano2_soft = note(`<
  ~@14
  [bb3@7 ~]
  ~@80
  [[gb3,bb3,db4]@5 ~ [ab3,bb3,c4,eb4]@9 ~]
  [[ab3,c4,eb4]@2 [ab3,db4,f4]@5 ~]
  [[gb3,bb3,db4,f4]@5 ~ [ab3,bb3,c4,eb4]@9 ~]
  [[ab3,c4,eb4]@5 ~ [f3,ab3,db4]@8 ~@2]
  [[gb3,bb3,db4,f4]@5 ~ [ab3,bb3,c4,eb4]@9 ~]
>`).s("gm_epiano2").gain(0.05)

const bass = note(`<
  ~ A B C D A B C D E F G H E F G H E F I J A B C D A B C D E F G H E F G H E F I J A B C D A B C D A B C D A B C D K L
  K L K L K L ~@8 E F I J A B C D A B C D A B C D A B C D A B C D A B C
>`.pickRestart({
  A: bassMotifs.A, B: bassMotifs.B,
  C: bassMotifs.C, D: bassMotifs.D,
  E: "bb1 ~ bb1!2 ~ db2 c2 ~ ab1 ~ bb1 ~@3 f1 bb1", F: "~@2 ab1 bb1 ~ db2 c2 ~@7 f1 bb1",
  G: "~@2 ab1 bb1 ~ db2 c2 ~ ab1 ~ bb1 ~@3 bb1!2", H: "eb1 ~ eb1!2 ~ eb1 ab1 ~@3 ab1!2 ~@2 f1 ab1",
  I: "~@2 ab1 bb1 ~ db2 c2 ~ ab1 ~ bb1 ~@3 ab1 bb1", J: "bb1 ~ ab1 bb1 ~ db2 c2 ~@7 ab1 bb1",
  K: "eb2 ~ db2 eb2 ~ gb2 f2 ~ db2 ~ eb2 ~@3 f1 ab1", L: "bb1 ~ ab1 bb1 ~ db2 c2 ~@7 bb1 db2",
})).s("gm_synth_bass_2").gain(0.36)

const electric_guitar_clean = note("<~@57 A ~ A ~ A ~ A ~@36>".pickRestart({
  A: "[db4,f4,bb4]@3 [bb3,gb4,bb4] ~@2 [bb3,gb4,bb4] ~ [db4,f4,bb4]@3 [bb3,gb4,bb4] ~@2 [bb3,gb4,bb4] ~", 
})).s("gm_electric_guitar_clean").gain(0.33).pan(0.8)

const piccolo = note(`<
  ~@9 A B C D@4 E F G@3 H I J K L M N O P@8 Q@4 H I J K L M N K H I J K L M N O ~ R ~ R S R S T P@8 F G@3 H I J K L M N
  K H I J K L M N K H U V ~@4
>`.pickRestart({
  A: "~@2 bb3 c4 db4!2 eb4 c4", B: "~ bb3 ab3@14", C: "~ bb3!2 c4 db4 bb3@2 ab3",
  D: "[ab4@4 ab4@2 eb4@12 bb3@2 bb3@2 c4@2 db4@2 bb3@2 db4@2 eb4@4 c4@2 bb3@2 c4 bb3 ab3@10 bb3@2 bb3@2 c4@2 db4@2 bb3@2 ab3@4]/4",
  E: "eb4!3 f4 eb4@4", F: "db4@5 eb4 f4 db4",
  G: "[eb4@2 eb4@2 eb4@2 f4@2 eb4@2 ab3@2 ab3@12 bb3@2 c4@2 db4@2 bb3@4 eb4@2 f4@2 eb4@6 ab3 bb3 db4 bb3]/3",
  H: "[db4,f4,ab4,db5]@3 [f4,ab4,db5]@3 [c4,eb4,ab4,c5]@6 ab3 bb3 c4 bb3", 
  I: "[c4,eb4,ab4,c5]@3 [eb4,ab4,c5]@3 db4@3 c4 bb3@2 ab3 bb3 c4 bb3, ~@3 [f4,bb4]@3 ~@2", 
  J: "db4@2 eb4 c4 bb3 ab3@2 [ab3,c4,eb4,c5]", K: "[c4,eb4,c5]@4 [db4,f4,ab4,db5]@8 ab3 bb3 db4 bb3",
  L: "[db4,f4,ab4,db5]@3 [db4,f4,ab4,db5]@3 [c4,eb4,ab4,c5]@6 ab3 bb3 c4 bb3", 
  M: "[c4,eb4,ab4,c5]@4 [c4,eb4,c5]@2 [db4,f4,db5]@2 [eb4,c5] [bb3,db4,bb4]@3 ab3 bb3 c4 bb3", 
  N: "db4@4 eb4@2 c4@3 ~ bb3 ab3@3 ab3@2", O: "[c4,eb4,c5] [db4,f4,ab4,db5]@3",
  P: "[~@2 db4@2 db4@2 bb3@2 db4@2 eb4@8 c4@2 bb3@2 c4 bb3 ab3@10 bb3@2 bb3@2 c4@2 db4@2 bb3@2 ab3@6 ab4@2 ab4@2 eb4@4 f4@2 eb4@2 db4@4 db4@2 db4@2 bb3@2 db4@2 bb3@2 db4@2 eb4@4 c4@2 bb3@2 c4 bb3 ab3@10 bb3@2 bb3@2 c4@2 db4@2 bb3@2 ab3@6 eb4@2 f4@2 f4@4 eb4@6]/8",
  Q: "[db4@10 eb4@2 f4@2 eb4@4 eb4@2 eb4@2 f4@2 eb4@2 ab3@2 ab3@10 ab3@2 bb3@2 c4@2 db4@2 bb3@4 eb4@2 f4@2 eb4@6 ab3 bb3 db4 bb3]/4",
  R: "[f4,ab4,bb4,db5]@3 [f4,ab4,bb4,db5]@3 [eb4,ab4,c5]@6 ~@4", S: "~@2 ab3 bb3 db4 bb3 f4@2 ab3 bb3 db4 bb3 f4@4",
  T: "[f4,ab4,bb4,db5]@3 [f4,ab4,bb4,db5]@3 [eb4,ab4,c5]@10", 
  U: "[c4,eb4,ab4,c5]@3 [eb4,ab4,c5]@3 db4@3 ~ bb3@2 ab3 ~@3, ~@3 [f4,bb4]@3 ~@2", V: "db4@2 ~ c4 ~@4",
})).s("gm_piccolo").gain(0.16).pan(0.6)

const piccolo_soft = note(`<
  ~@21 A B ~@3 C ~@14 A B ~@3 C ~@2 A B ~@3 C ~@22 A B ~@3 C ~@2 A B ~@3 C ~@2 A D E F G H I
>`.pickRestart({
  A: "~@3 db4@3 ~@10", B: "~@3 c4@3 ~@10", C: "~@8 c4 ~@7", D: "~@3 c4@3 ~@3 c4 ~@3 bb3 c4 bb3",
  E: "~@2 eb4 ~ bb3 ab3@2 [ab3,c4,eb4,c5]", F: "[c4,eb4,c5]@4 [db4,f4,ab4,db5]@8 ab3 bb3 db4 bb3",
  G: "[db4,f4,ab4,db5]@3 [db4,f4,ab4,db5]@3 [c4,eb4,ab4,c5]@6 ab3 bb3 c4 bb3", 
  H: "[c4,eb4,ab4,c5]@4 [c4,eb4,c5]@2 [db4,f4,db5]@2 [c4,eb4,c5] [bb3,db4,bb4]@3 ab3 bb3 c4 bb3", 
  I: "db4@4 eb4@2 c4@3 ~ bb3 ab3@3 ab3 ~",
})).s("gm_piccolo").gain(0.03).pan(0.6)

const synth_drum = note(`<
  A B ~@6 C ~@7 D ~@3 E ~@7 F ~@7 G ~@3 H ~@3 I ~@3 J B ~@2 K ~@3 L ~@7 M ~@7 N ~@3 O ~@3 P ~@3 Q ~@3 C ~@3 R ~@3 C ~@3
>`.pickRestart({
  A: "~@5 c5 ~@3 a4!2 ~@2 d4!2 b3", B: "b3 ~@15", C: "~@11 b3 ~@4", D: "~@8 g4!2 ~ b3 ~@4",
  E: "~@6 f4 ~@2 f4!2 ~@2 d4!2 b3", F: "~@8 f4!2 ~@6", G: "~@8 a4!2 ~ f4!2 d4 ~@2", H: "~@8 c5 ~@3 e4 ~@3",
  I: "~@8 b4 ~@2 e4 ~@4", J: "~@6 f4!2 ~@4 f4!2 ~@2", K: "~@11 d4 ~@4", L: "~@6 a4!2 ~@3 f4 ~@2 d4 ~",
  M: "~ a4 ~@2 e4 ~@4 c4 ~@3 g3 ~@2", N: "~@11 g4 ~@4", O: "~@6 c5 ~@4 f4!2 ~@3", P: "~@8 a4 ~@2 b3 ~@4",
  Q: "~@2 d4 ~@3 f4 ~@4 b3!2 ~@3", R: "~@6 a4 ~@3 b3!2 ~@4",
})).s("gm_synth_drum").gain(0.45).pan(0.1)

const synth_drum_2 = note(`<
  A ~@7 B ~@11 C ~@7 D ~@7 E ~@3 F ~@3 G ~@3 H ~@3 B ~@3 I ~@6 J K ~@7 L ~@3 M ~@3 N ~@7 O ~@7 P ~@3
>`.pickRestart({
  A: "~@6 c5 ~@4 f4!2 ~@3", B: "~@8 g4!2 ~@6", C: "~@7 c5!2 ~@2 e4!2 ~@3", D: "~@11 b3 ~@4", E: "~@10 g4 ~@5",
  F: "~@10 g4 ~@2 b3 ~@2", G: "~@9 g4 ~@6", H: "~@9 a4 ~@4 d4 ~", I: "~@9 f4 ~@6", J: "~@14 b4 ~",
  K: "~@7 d4 ~@3 b3!2 ~@3", L: "~@9 b4 ~@3 d4!2 ~", M: "~@5 c5 ~@3 a4!2 ~@2 d4!2 b3", N: "~@9 a4 ~@6",
  O: "~@8 f4!2 ~@6", P: "~@8 a4!2 ~@6",
})).s("gm_synth_drum").gain(0.4).pan(0.9)

const lead_2_sawtooth = note("<~@12 A ~@3 A B C D E ~@11 A ~@3 A D C D F ~@27 A ~@3 A D C D E ~@23>".pickRestart({
  A: "[gb3,bb3,db4,f4]@2 ~ [f3,ab3,c4,eb4]@4 ~", B: "[db4,gb4,bb4]@15 ~", C: "[c4,eb4,ab4]@15 ~",
  D: "[db4,gb4,bb4]@7 ~", E: "[db4,gb4,bb4] ~@2 [db4,gb4,bb4] ~@2 [eb4,ab4,c5] ~@9",
  F: "[db4,gb4,bb4] ~@2 [db4,gb4,bb4] ~@2 [eb4,ab4,c5]@2 ~@8", 
})).s("gm_lead_2_sawtooth").gain(0.19)

const soprano_sax = note(`<
  ~@5 A B ~@14 A B C ~ A B C ~@13 A B C ~ A B C ~ A B C ~ A B C D A E A E A F A G ~@20 A B C ~ A B C ~ A B C ~ A B C
>`.pickRestart({
  A: "ab4@14 f4 eb4", B: "f4", C: "db4@3 eb4@5", D: "~@3 ab3",
  E: "[f4,ab4,bb4,db5]@2 ~ [f4,ab4,bb4,db5]@3 [eb4,ab4,c5]@3 ~@3 ab3@4", 
  F: "[f4,ab4,bb4,db5]@2 ~ [f4,ab4,bb4,db5]@3 [eb4,ab4,c5]@2 ~@4 ab3@4", 
  G: "[f4,ab4,bb4,db5]@2 ~ [f4,ab4,bb4,db5]@3 [eb4,ab4,c5]@3 ~@7", 
})).s("gm_soprano_sax").gain(0.22)

const string_ensemble_1 = note(`<
  ~ A B@4 C@2 ~@13 A B@4 C@2 ~@13 A B@4 C@2 ~ A B@4 C@2 ~@17 D@2 E ~ A B@4 C@2 ~ A B@4 C@2 ~ A F@2 ~@4
>`.pickRestart({
  A: "[db5,db6]@3 [eb5,eb6]@3 [ab4,ab5]@2", 
  B: "[[eb5,eb6]@6 [f5,f6]@5 ~ [ab5,ab6] [gb5,gb6] [f5,f6] [db5,db6]@7 [eb5,eb6]@6 ab5@12 ~@4 [ab5,ab6] [gb5,gb6] [f5,f6] [db5,db6]@7 [eb5,eb6]@6 [ab4,ab5]@4]/4", 
  C: "[[eb5,eb6]@6 [f5,f6]@5 ~ [ab5,ab6] [gb5,gb6] [f5,f6] [db5,db6]@7 [eb5,eb6]@6 ~@4]/2", 
  D: "[[db5,db6]@7 eb6@5 [f5,f6]@4]/2", E: "[bb4,bb5]@7 ~",
  F: "[[eb5,eb6]@6 [f5,f6]@5 ~ [ab5,ab6] [gb5,gb6] [f5,f6] [db5,db6]@7 ~@10]/2", 
})).s("gm_string_ensemble_1").gain(0.27)

const string_ensemble_1_soft = note(`<
  ~@3 A@2 ~@2 B@2 ~@14 A@2 ~@2 B@2 ~@14 A@2 ~@2 B@2 ~@2 A@2 ~@2 B@2 ~@16 C@2 ~@4 A@2 ~@2 B@2 ~@2 A@2 ~@2 B@2 ~@2 D@3 E@2
>`.pickRestart({
  A: "[~@3 ab4@3 ~@2]/2", B: "[~@12 [ab4,ab5]@15 ~@5]/2", C: "[~@7 eb5@5 ~@4]/2",
  D: "[~@6 [eb5,eb6]@6 [ab4,ab5]@12 ~@4 [ab5,ab6] [gb5,gb6] [f5,f6] [db5,db6]@7 [eb5,eb6]@6 [ab4,ab5]@4]/3", 
  E: "[[eb5,eb6]@6 [f5,f6]@6 [ab5,ab6] [gb5,gb6] [f5,f6] [db5,db6]@7 [eb5,eb6]@6 ~@4]/2", 
})).s("gm_string_ensemble_1").gain(0.11)

const brass_section = note(`<
  ~@4 A ~@3 B ~@6 C@3 ~@2 A ~@3 D ~@3 B E ~@5 C@3 ~@2 A ~@3 A ~@3 F ~@3 A ~@3 F ~@19 A ~@3 A ~@3 F ~@3 A ~@3 F ~@7
>`.pickRestart({
  A: "~@10 [ab4,ab5]!2 [bb4,bb5] [db5,db6] [bb4,bb5] [db5,db6]", 
  B: "~@8 [db5,ab5,db6]!2 ~@2 [db5,ab5,db6]!2 ~ [db5,ab5,db6]", 
  C: "[[ab4,ab5]@9 [f4,f5]@2 [eb4,eb5]@2 [db4,db5]@2 [bb3,bb4]@8 ~]/3", D: "~@10 ab5!2 bb5 db6 bb5 db6",
  E: "~@2 [db5,ab5,db6] ~@13", F: "~@8 [db5,ab5,db6]!2 ~@2 [db5,ab5,db6]!2 ~@2",
})).s("gm_brass_section").gain(0.28).pan(0.7)

const brass_section_soft = note("<~@8 A ~@19 A ~@19 A ~@7 A ~@27 A ~@7 A ~@3 B ~@3>".pickRestart({
  A: "~@11 [db5,ab5,db6] ~@2 [db5,ab5,db6] ~", B: "~@10 [ab4,ab5]!2 [bb4,bb5] [db5,db6] [bb4,bb5] [db5,db6]",
})).s("gm_brass_section").gain(0.16).pan(0.7)

const whistle = note(`<
  ~ A B A C A B D E F G H ~ I J K ~@5 L B M N O B A P Q G H ~ H R K ~@5 L B M N O B A P L B M N O B A P ~@20 L B M N O B
  A P L B M N O B A P L S T U ~@3
>`.pickRestart({
  A: "~ [gb4,bb4,db5,f5]@6 ~ [ab4,bb4,c5,eb5]@7 ~", B: "~ [f4,ab4,c5,eb5]@6 ~ [f4,ab4,bb4,db5]@7 ~",
  C: "~ [ab4,c5,eb5]@4 [db5,f5]@2 ~ [ab4,db5,f5]@5 ~@3, ~@5 ab4 ~@10", 
  D: "~ [gb4,bb4,db5,f5]@5 ~@2 [ab4,bb4,c5,eb5]@7 ~", E: "~ [ab4,db5,f5]@2 ~ [ab4,db5,f5]@3 ~@9",
  F: "~ [gb4,bb4,db5,f5]@14 ~", G: "~ [ab4,bb4,c5,eb5]@14 ~", H: "~ [gb4,bb4,db5,f5]@15",
  I: "~ [bb4,db5]@7, ~ [gb4,f5]@14 ~", J: "~ [ab4,bb4,c5,eb5]@7", K: "~ [gb4,bb4,db5,f5]@7",
  L: "~@2 gb4@5 ~ [ab4,c5,eb5]@7 ~, ~ [db5,f5]@5 ~@10, ~@2 bb4@13 ~", 
  M: "~ [gb4,db5,f5]@5 ~@2 [ab4,c5,eb5]@7 ~, ~ bb4@13 ~@2", N: "~ [ab4,c5,eb5]@3 ~ [ab4,db5,f5]@8 ~@3",
  O: "~ bb4@5 ~ [ab4,bb4,c5,eb5]@7 ~@2, [gb4,db5,f5]@5 ~@11", P: "~ [ab4,c5,eb5]@4 ~ [ab4,db5,f5]@7 ~@3",
  Q: "~@2 [gb4,bb4,db5,f5]@13 ~", R: "~ [bb4,c5]@7, ~ [ab4,eb5]@14 ~", S: "~ [f4,ab4,c5,eb5]@6 ~ [f4,bb4,db5]@7 ~",
  T: "~ [gb4,db5,f5]@5 ~@2 [ab4,c5]@7 ~, ~ bb4@13 ~@2", U: "~ c5@3 ~@12",
})).s("gm_whistle").gain(0.05)

const whistle_soft = note(`<
  ~@94
  [~@8 ab4@7 ~]
  [~@8 eb5@7 ~]
  [~ [ab4,eb5]@3 ~ [ab4,db5,f5]@8 ~@3]
  [~ bb4@5 ~ [ab4,bb4,c5,eb5]@7 ~@2, [gb4,db5,f5]@5 ~@11]
  [~ [f4,ab4,c5,eb5]@6 ~ [f4,ab4,bb4,db5]@7 ~]
  [~ [gb4,bb4,db5,f5]@6 ~ [ab4,bb4,c5,eb5]@7 ~]
>`).s("gm_whistle").gain(0.02)

const electric_guitar_muted = note("<~@57 A B A B A B A C ~@8 D E@2 F ~@23>".pickRestart({
  A: "~@10 f2!3 bb2 ~ bb2", B: "~@10 bb2!3 eb3 ~ eb3", C: "~@10 bb2!3 eb3 ~@2",
  D: "ab3 ~ ab3 ~@2 ab3 ~ ab3 ~@2 ab3 ~@2 ab3 ~ ab3", E: "~@2 ab3 ~@2 ab3 ~ ab3 ~@2 ab3 ~@2 ab3 ~ ab3",
  F: "~@2 ab3 ~@2 ab3 ~ ab3 ~@2 ab3 ~@2 ab3 ~@2",
})).s("gm_electric_guitar_muted").gain(0.3).pan(0.2)

const clap = s("<~ A@7 B A@11 C A@7 B A@11 C A@15 B A@7 D A@11 C A@7 E A@7 E A@7>".pickRestart({
  A: "~ cp ~ cp", B: "~@4 cp ~@3 cp ~@3 cp!2 ~@2", C: "~@4 cp ~@4 cp ~@2 cp ~@2 cp", D: "~@4 cp ~@3 cp!4 ~@4",
  E: "~@4 cp ~@7 cp!2 ~@2",
})).gain(0.38)

const snare = s("<~ A@7 B A@11 C A@7 B A@11 C A@15 B A@7 D A@11 C A@7 E A@7 E A@7>".pickRestart({
  A: snareMotifs.A, B: snareMotifs.B, C: "~@4 sd ~@4 sd ~@2 sd ~@2 sd", D: "~@4 sd ~@3 sd!4 ~@4",
  E: "~@4 sd ~@7 sd!2 ~@2",
})).gain(0.49)

const pedal_hat = s(`<
  ~ A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B
  A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A
>`.pickRestart({
  A: pedal_hatMotifs.A, B: pedal_hatMotifs.B,
})).gain(0.27)

const open_hat = s(`<
  ~ A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B
  A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A B A
>`.pickRestart({
  A: "~ oh ~@3 oh ~ oh", B: "~ oh ~ oh ~ oh ~ oh",
})).gain(0.27)

const bongos = s("<~ [bongo:4 ~@2 bongo:4 ~ bongo:4 ~@2 bongo:4 ~@2 bongo:4 ~ bongo:4 ~@2]!99>").gain(0.43)

const congas = s("<~ [~@3 conga:18 ~@3 conga:18]!94 ~@5>").gain(0.7)

const congas_soft = s("<~@95 [~@3 conga:18 ~@3 conga:18]!5>").gain(0.17)

const cabasa = s(`<
  ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~
  A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~@4
>`.pickRestart({
  A: "cabasa:4 ~ cabasa:4!2 ~@12",
})).gain(1.66)

const cabasa_soft = s(`<
  ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~
  A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ A ~ B ~ B
>`.pickRestart({
  A: "~ cabasa:4 ~@14", B: "cabasa:4!4 ~@12",
})).gain(0.55)

const shaker = s(`<
  ~ A B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B
  C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C B C
>`.pickRestart({
  A: "~@6 sh!2 ~@2 sh ~@3 sh ~", B: "~@2 sh ~@3 sh!2 ~@2 sh ~@3 sh!2", C: "~@2 sh ~@3 sh!2 ~@2 sh ~@3 sh ~",
})).gain(0.38)

stack(
  epiano2, epiano2_soft, bass, electric_guitar_clean, piccolo, piccolo_soft, synth_drum, synth_drum_2, lead_2_sawtooth,
  soprano_sax, string_ensemble_1, string_ensemble_1_soft, brass_section, brass_section_soft, whistle, whistle_soft,
  electric_guitar_muted, kick, clap, snare, pedal_hat, open_hat, bongos, congas, congas_soft, cabasa, cabasa_soft,
  shaker
)

// Never Gonna Give You Up, Rick Astley
