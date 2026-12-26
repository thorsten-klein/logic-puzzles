// Yunikumaka, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImIiOiIwMDEwMTAwMDEwMTAwMDAwIiwiYyI6IjAwMDAwMDEwMDAwMDEwMDAiLCJlIjoiMTkifX19',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1 B1 B2 C2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 2
    { hint: "A4 has only these rooms left: B2 B3 A4 B4, or B3 A4 B4 C4, or A4 B4 C4 D4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 3
    { hint: "B1 has only this room left: A1 B1 B2 C2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[13,2]] },
    // 4
    { hint: "C2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 5
    { hint: "B2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 6
    { hint: "B2 has only this room left: A1 B1 B2 C2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[4,2]] },
    // 7
    { hint: "B4 has only these rooms left: B3 A4 B4 C4, or A4 B4 C4 D4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[10,2]] },
    // 8
    { hint: "D1 has only this room left: D1 D2 D3 D4.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 9
    { hint: "D2 has only this room left: D1 D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 10
    { hint: "B3 has only this room left: B3 A4 B4 C4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[21,2]] },
    // 11
    { hint: "C4 has only this room left: B3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
