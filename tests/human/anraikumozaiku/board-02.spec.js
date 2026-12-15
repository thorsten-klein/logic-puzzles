// Anraikumozaiku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIxLDEsMCwxLDAsMSwwLDEsMSwxLDAsMCwxLDAsMCwwLDAsMCwxLDEsMSwwLDAsMCwwIiwieCI6IjAwMDAwMDAwMDAwMDAwMDAxMDAwMDEwMTAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 5
    { hint: "No room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 6
    { hint: "No room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 7
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 10
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 11
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 12
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 13
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 14
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 15
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 16
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 17
    { hint: "Every room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 18
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 19
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
