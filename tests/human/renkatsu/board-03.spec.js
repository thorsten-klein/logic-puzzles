// Renkatsu, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIzLDEsMSwyLDEsMiwyLDMsMiwyLDIsMSwyLDEsNCwyLDEsMSwzLDEsNCwzLDIsNSwxIn19',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 8
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 9
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 10
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 11
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 13
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 15
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 16
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 17
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 18
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 19
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 20
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 21
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 22
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 23
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 24
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
