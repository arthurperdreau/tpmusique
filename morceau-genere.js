setcpm(93/4)

const kickMotifs = {
  A: "bd ~!3 bd ~!3 bd ~!3 bd ~!3"
}

const snareMotifs = {
  A: "~!4 sd ~!4 sd ~!2 sd ~!3",
  B: "~!4 sd ~!4 sd ~!2 sd!2 ~!2"
}

const hatMotifs = {
  A: "hh ~ hh ~!3 hh ~ hh ~ hh ~ hh ~ hh ~",
  B: "hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~"
}

const openHatMotifs = {
  A: "~!2 oh ~!7 oh ~!5"
}

const bassMotifs = {
  A: "db2 ~!2 ab1 ~!4 db3 ~ db3 ~ db2 ab1!2 ~",
  B: "gb1 ~!2 gb1 ~!4 gb2 ~ db2 ~ gb1!3 ~",
  C: "b1 ~!2 gb1 ~!4 b1 ~ b2 ~ b2 gb1 b1 ~",
  D: "ab1 ~!2 ab1 ~!4 ab1 ~ ab1 ~ ab1!2 eb2 ~"
}

const pianoMotifs = {
  A: "[ab3,b3,db4,e4]@14 ~@2",
  B: "[gb3,bb3,db4,e4]@3 [gb3,bb3,db4,e4]@3 ~@2 [gb3,bb3,db4,e4]@6 ~@2",
  C: "[gb3,bb3,b3,eb4]@14 ~@2",
  D: "[gb3,ab3,b3,eb4]@3 [gb3,ab3,b3,eb4]@3 ~@2 [gb3,ab3,b3,eb4]@6 ~@2"
}

const leadMotifs = {
  A: "b4@2 ab4@2 ab4@3 db5@4 ~@3 gb5@2",
  B: "db5@2 b4@2 db5@2 eb5@2 db5@2 eb5@4 db5@2",
  C: "eb5@2 ~@4 eb5@2 gb5@2 eb5@2 b4@2 ab4@2",
  D: "ab4@2 ab4@2 ~@3 ~@3 ab4@2 b4@4"
}

stack(
  s("<~!4 A!16 ~!4 A!8 ~!4>".pickRestart(kickMotifs)).gain(0.5),
  s("<~!4 A!3 B A!3 B A!3 B A!3 B ~!4 A!3 B A!3 B ~!4>".pickRestart(snareMotifs)).gain(0.4),
  s("<~!4 A B A B A B A B A B A B A B A B ~!4 A B A B A B A B ~!4>".pickRestart(hatMotifs)).gain(0.22),
  s("<~!8 A!8 ~!8 A!8 ~!4>".pickRestart(openHatMotifs)).gain(0.18),
  note("<~!4 A B C D A B C D A B C D A B C D ~!4 A B C D A B C D A B C D>".pickRestart(bassMotifs)).s("gm_electric_bass_finger").gain(0.4),
  note("<A B C D A B C D A B C D A B C D A B C D A B C D A B C D A B C D A B C D>".pickRestart(pianoMotifs)).s("gm_epiano2").gain(0.28),
  note("<~!8 A B C D A B C D ~!4 A B C D A B C D A B C D ~!4>".pickRestart(leadMotifs)).s("gm_soprano_sax").gain(0.2)
)
