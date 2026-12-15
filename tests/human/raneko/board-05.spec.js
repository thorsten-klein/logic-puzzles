// Raneko, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDMsMCwxLDUsMCwwLDAsMiwxLDAsMCwwLDQsMywwLDEsMSwwLDQsMCwwLDEsMywxLDAsMCwxLDAsMiwwLDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMiw0LDAsMCIsIngiOiIuLi4uLi4uLjQuLjQuMi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4zMi4uLjMuLi4uIn19',
  steps: [
    // 1
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 18
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 19
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 20
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 21
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 22
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 23
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 24
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 25
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 26
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 27
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 28
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 29
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 30
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 31
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 32
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 33
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 34
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 35
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 36
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold B6 also holds B7: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 37
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold B6 also holds B7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
