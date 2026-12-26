// Sukima, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwxLDAsMCwwLDAsMSwwLDEsMCwxLDAsMCwwLDAsMCIsIngiOiIxMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 A2 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "B1 has only these rooms left: B1 B2 B3, or B1 A2 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[13,2]] },
    // 4
    { hint: "B2 has only these rooms left: B1 B2 B3, or B1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 6
    { hint: "C2 has only these rooms left: C1 C2 D2, or D1 C2 D2, or C2 D2 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[5,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 8
    { hint: "A3 has only these rooms left: A2 A3 A4, or A3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[20,2]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 10
    { hint: "B3 has only these rooms left: B1 B2 B3, or none (it stays outside).\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 C4 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "D3 has only these rooms left: C2 D2 D3, or none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 13
    { hint: "C3 has only these rooms left: C3 B4 C4, or C3 C4 D4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[22,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 15
    { hint: "C4 has only this room left: C3 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[11,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: B1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 18
    { hint: "A4 has only this room left: A3 A4 B4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
