// Jemini, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDEsMCwzLDAsMCwwLDAsMCwyLDAsNCwwLDAsMCwwLDAsMCwwLDMsMCwwLDAsNCIsIngiOiIzLDUsNywxMCwxMiwxMywxOCwyNiwyNywyOCwzNCwzNiwzNyJ9fQ',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 C3 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 2
    { hint: "Every room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3 B4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 4
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[14,2]] },
    // 5
    { hint: "Every room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 6
    { hint: "D4 has only these rooms left: D3 C4 D4 D5 E5, or C4 D4 E4 D5 E5, or C4 D4 D5 E5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[38,2]] },
    // 7
    { hint: "E4 has only this room left: C4 D4 E4 D5 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 8
    { hint: "D3 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 9
    { hint: "D3 has only this room left: E1 E2 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[11,2]] },
    // 10
    { hint: "D4 has only this room left: C4 D4 E4 D5 E5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[15,2]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2 B2 A3.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 12
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 13
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 B1 A2 B2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
