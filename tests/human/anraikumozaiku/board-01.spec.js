// Anraikumozaiku, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDEsMSwxLDAsMCwwLDEsMSwwLDAsMCwwLDAsMSwwIiwieCI6IjAwMDAwMDAwMDAwMDAwMDEifX0',
  steps: [
    // 1
    { hint: "C1 has only these rooms left: C1, or C1 C2, or C1 C2 C3.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "D1 has only this room left: D1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "D1 has only this room left: D1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A2 B2 A3 B3 A4 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "D3 has only this room left: D2 D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A2 B2 A3 B3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 10
    { hint: "A1 has only this room left: A1 B1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 11
    { hint: "B1 has only this room left: A1 B1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 12
    { hint: "B2 has only these rooms left: A2 B2 A3 B3, or A2 B2 A3 B3 A4 B4.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[17,2]] },
    // 13
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
