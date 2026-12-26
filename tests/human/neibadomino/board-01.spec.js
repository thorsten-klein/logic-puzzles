// Neibadomino, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDAsMSwwLDAsMiwwLDAsMCwwLDAsMiwyLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only these rooms left: none (it stays outside), or A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only these rooms left: B4 C4, or none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "C1 has only this room left: C1 D1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 11
    { hint: "D1 has only this room left: C1 D1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only these rooms left: none (it stays outside), or A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 18
    { hint: "D3 has only this room left: D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[23,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 20
    { hint: "A4 has only this room left: A4 B4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 21
    { hint: "B4 has only this room left: A4 B4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
