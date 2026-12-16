// Neibadomino, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDMsMCwwLDIsMCwwLDIsMiwwLDAsMCwwLDAsMCwxIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 10
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 11
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 12
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 18
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 19
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
