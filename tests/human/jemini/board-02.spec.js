// Jemini, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDMsMiwwLDMsMCw0LDAsMCwwLDQsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDQsMCIsIngiOiI1LDYsMTAsMTcsMjAsMjEsMjQsMjgsMzIsMzUsMzcsMzkifX0',
  steps: [
    // 1
    { hint: "C1 has only these rooms left: A1 B1 C1, or B1 C1, or C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "C2 has only these rooms left: C2, or C2 C3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 3
    { hint: "A1 has only this room left: A1 B1 C1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 4
    { hint: "B1 has only this room left: A1 B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 5
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 6
    { hint: "Every room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 E1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 8
    { hint: "Every room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 C4 A5 B5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 C4 A5 B5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4 C4 A5 B5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B3 B4 C4 A5 B5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 C5 D5 E5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2 A3 A4.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: E2 D3 E3 E4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
