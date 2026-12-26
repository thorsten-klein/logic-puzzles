// Tren, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tren', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJlbiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjMsMCwwLDAsMCwwLDAsMywxLDAsMCwyLDAsMiwwLDAifX0',
  steps: [
    // 1
    { hint: "C1 has only these rooms left: A1 B1 C1, or none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "B2 has only these rooms left: none (it stays outside), or B2 C2 D2, or B2 B3 B4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "B1 has only these rooms left: A1 B1, or A1 B1 C1, or none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "C1 has only these rooms left: A1 B1 C1, or none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "C2 has only these rooms left: B2 C2 D2, or none (it stays outside), or C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 6
    { hint: "D2 has only these rooms left: D1 D2, or B2 C2 D2, or C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 7
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 11
    { hint: "B1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 12
    { hint: "A1 has only this room left: A1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 13
    { hint: "A2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 15
    { hint: "A3 has only this room left: A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[20,2]] },
    // 16
    { hint: "A4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 19
    { hint: "D3 has only this room left: D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[23,2]] },
    // 20
    { hint: "D4 has only this room left: D3 D4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
