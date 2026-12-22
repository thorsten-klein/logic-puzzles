// Deddoanguru, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('deddoanguru', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZGVkZG9hbmd1cnUiLCJkIjp7InIiOjYsImMiOjYsImciOiIyLDIsMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDAsMywwLDIsMCwyLDAsMCwwLDAsMCwyLDIsMiwwLDIsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 3
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 4
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 5
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 6
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 8
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 9
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 10
    { hint: "Every room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 12
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 13
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 14
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 15
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 16
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 17
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 18
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 19
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 21
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 22
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 23
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 24
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 25
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 26
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 27
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 28
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 29
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 30
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
