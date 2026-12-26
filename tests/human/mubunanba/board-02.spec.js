// Mubunanba, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mubunanba', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibXVidW5hbmJhIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwwLDAsMCwwLDAsMCwxLDEsMCwxLDAsMCwxLDEsMCJ9fQ',
  steps: [
    // 1
    { hint: "B1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "B1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "C4 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 4
    { hint: "B1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 5
    { hint: "C4 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "C4 has only this room left: D3 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[11,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B2 C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 A4 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B2 C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1 D2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 C2 C3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C1 D1 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
