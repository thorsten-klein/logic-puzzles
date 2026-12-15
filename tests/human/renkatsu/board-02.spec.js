// Renkatsu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjUsImMiOjUsImciOiI1LDEsMyw0LDEsMiwxLDMsMyw0LDIsNCw1LDMsMiwyLDEsMSwxLDEsMywzLDIsMiwyIn19',
  steps: [
    // 1
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 6
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 8
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 9
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 10
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 11
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 12
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 13
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 14
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 15
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 16
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 17
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 18
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 19
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 21
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
