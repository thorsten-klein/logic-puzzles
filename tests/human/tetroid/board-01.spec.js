// Tetroid, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDAxMDAwMDAwMTEwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "D1 has only these rooms left: D1 C2 D2 D3, or D1 D2 D3 D4, or D1 B2 C2 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 A3 A4 B4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "B2 has only these rooms left: A1 B1 B2 C2, or D1 B2 C2 D2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[4,2]] },
    // 4
    { hint: "A2 has only these rooms left: A1 B1 A2 A3, or A1 A2 A3 A4, or A2 A3 A4 B4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 5
    { hint: "D3 has only this room left: D1 D2 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[23,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 7
    { hint: "D2 has only this room left: D1 D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
