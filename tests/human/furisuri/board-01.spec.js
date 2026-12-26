// Furisuri, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('furisuri', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZnVyaXN1cmkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDAsMCwxLDAsMCwwLDEsMCwwLDAsMCwwLDEsMCwwIiwieCI6IjAwMDAxMDAwMDAwMDAwMTAifX0',
  steps: [
    // 1
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "A3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "B1 has only these rooms left: none (it stays outside), or B1 C1 D1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "D1 has only these rooms left: B1 C1 D1, or C1 D1 C2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 5
    { hint: "A3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C2 D2 D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 A4 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 D2 D3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 12
    { hint: "D2 has only these rooms left: C2 D2 D3, or D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C2 D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
