// Mubunanba, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mubunanba', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibXVidW5hbmJhIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwxLDAsMCwwLDEsMCwwLDAsMSwwLDAsMCwxLDEsMCJ9fQ',
  steps: [
    // 1
    { hint: "B4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 2
    { hint: "D1 has only these rooms left: B1 C1 D1, or none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 3
    { hint: "D2 has only these rooms left: B2 C2 D2, or none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 4
    { hint: "B4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 5
    { hint: "No room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 8
    { hint: "D2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 10
    { hint: "B1 has only these rooms left: B1 C1 C2, or B1 C1 D1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "B3 has only these rooms left: C2 B3 C3, or B3 C3 D3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[7,2]] },
    // 13
    { hint: "C4 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 14
    { hint: "C4 has only this room left: D3 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[11,2]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 17
    { hint: "C1 has only this room left: B1 C1 D1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
