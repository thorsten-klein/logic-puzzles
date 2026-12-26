// Tetroid, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDEwMDAwMDAwMDAxMDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 2
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[14,2]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "A2 has only these rooms left: A1 A2 A3 A4, or A1 A2 A3 B3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3 C3 C4.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 6
    { hint: "B2 has only this room left: B2 B3 C3 C4.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[17,2]] },
    // 7
    { hint: "A3 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 8
    { hint: "B3 has only this room left: B2 B3 C3 C4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[7,2]] },
    // 9
    { hint: "C2 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
