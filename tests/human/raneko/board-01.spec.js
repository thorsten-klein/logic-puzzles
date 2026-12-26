// Raneko, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwwLDIsMSwzLDAsMCwwLDAsMCwwLDAsMCw1LDAsMyIsIngiOiIuLi4uLi40Li4uLi4uLjIuIn19',
  steps: [
    // 1
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 has only this room left: D1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 3
    { hint: "D2 has only this room left: D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 4
    { hint: "C3 has only this room left: A3 B3 C3 A4 B4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "D3 has only this room left: D2 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[23,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 7
    { hint: "A1 has only these rooms left: A1 A2 A3, or A1 A2 B2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 8
    { hint: "A4 has only these rooms left: B1 B2 B3 A4 B4, or B2 A3 B3 A4 B4, or A3 B3 C3 A4 B4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 9
    { hint: "B3 has only these rooms left: B1 B2 B3 A4 B4, or B2 A3 B3 A4 B4, or A3 B3 C3 A4 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[21,2]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 11
    { hint: "B1 has only this room left: B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 13
    { hint: "A2 has only this room left: A1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[3,2]] },
    // 14
    { hint: "B2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
