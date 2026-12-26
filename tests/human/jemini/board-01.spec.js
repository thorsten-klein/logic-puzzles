// Jemini, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwwLDAsMCwyLDAsMywzLDAsMCwwLDQsMywwLDAsMCIsIngiOiIxLDYsOCw5LDEzLDE0LDIwLDIxIn19',
  steps: [
    // 1
    { hint: "D2 has only these rooms left: C1 D1 D2, or D1 D2, or D2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "D2 has only these rooms left: C1 D1 D2, or D1 D2, or D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 3
    { hint: "C1 has only this room left: C1 D1 D2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 4
    { hint: "D1 has only this room left: C1 D1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 5
    { hint: "Every room that can hold B4 also holds C4: they share a room.",
      set: [[10,2]] },
    // 6
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 8
    { hint: "Every room that can hold B2 also holds C2: they share a room.",
      set: [[4,2]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B2 C2 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
