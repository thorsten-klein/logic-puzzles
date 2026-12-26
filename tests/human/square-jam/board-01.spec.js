// Square Jam, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMiwwLDAifX0',
  steps: [
    // 1
    { hint: "D1 has only this room left: C1 D1 C2 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 2
    { hint: "D2 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "C2 has only these rooms left: C1 D1 C2 D2, or C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "A4 has only this room left: A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "A3 has only this room left: A3.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 9
    { hint: "B2 has only these rooms left: A1 B1 A2 B2, or B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 10
    { hint: "A3 has only this room left: A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 11
    { hint: "B4 has only this room left: B3 C3 B4 C4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[10,2]] },
    // 12
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 13
    { hint: "C4 has only this room left: B3 C3 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 14
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
