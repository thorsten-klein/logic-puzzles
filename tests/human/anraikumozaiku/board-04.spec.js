// Anraikumozaiku, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIxLDAsMCwwLDEsMCwwLDEsMSwxLDAsMCwwLDEsMSwwLDAsMSwxLDAsMCwwLDAsMSwxLDEsMCwxLDEsMSwwLDEsMCwwLDAsMCIsIngiOiIwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDEwMTAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 3
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 5
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 6
    { hint: "No room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 7
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 8
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 9
    { hint: "No room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 10
    { hint: "No room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 11
    { hint: "No room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 12
    { hint: "No room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 13
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 14
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 18
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 19
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 21
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 22
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 23
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 24
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 25
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 26
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 27
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 28
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 29
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 30
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 31
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 32
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
