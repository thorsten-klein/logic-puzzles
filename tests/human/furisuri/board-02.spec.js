// Furisuri, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('furisuri', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZnVyaXN1cmkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDAsMCwwLDAsMCwxLDAsMCwxLDAsMCwwLDEsMCwwIiwieCI6IjAwMTEwMDAwMTAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 3
    { hint: "B4 has only these rooms left: C3 B4 C4, or A4 B4 C4, or B4 C4 D4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 4
    { hint: "D4 has only these rooms left: B4 C4 D4, or none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 5
    { hint: "B4 has only these rooms left: C3 B4 C4, or A4 B4 C4, or B4 C4 D4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[10,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 9
    { hint: "C2 has only these rooms left: C2 D2 C3, or C2 D2 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[5,2]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 D2 D3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 13
    { hint: "D2 has only this room left: C2 D2 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
