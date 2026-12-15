// Furisuri, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('furisuri', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZnVyaXN1cmkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDEsMCwwLDAsMCwwLDAsMSwwLDAsMSwwLDAsMSwwIiwieCI6IjAwMDAwMDAwMDAwMDAwMDEifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "Every room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 5
    { hint: "From the walls so far:\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nSuppose C3 and D3 share a room. Then:\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nNow B1 has no room left that follows the rules.\nSo a wall goes between C3 and D3.",
      set: [[8,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
