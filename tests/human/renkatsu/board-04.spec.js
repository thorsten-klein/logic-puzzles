// Renkatsu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIyLDEsNCwzLDEsMSwzLDIsMiwyLDUsMiwxLDMsNCwzLDEsMiwzLDEsMiw0LDUsMiwxLDIsMSwxLDMsMSw0LDEsMywzLDIsMyJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 5
    { hint: "No room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 6
    { hint: "No room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 7
    { hint: "No room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 8
    { hint: "No room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 9
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 11
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 12
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 13
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 14
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 15
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 16
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 17
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 18
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 19
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 20
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 21
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 22
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 23
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 24
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 25
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 26
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 27
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 28
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 29
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 30
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 31
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 32
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 33
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 34
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 35
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold D5 also holds D6: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
