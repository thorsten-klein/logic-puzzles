// Tren, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tren', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJlbiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwxLDMsMCwwLDAsMCwwLDEsMSwwLDIifX0',
  steps: [
    // 1
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "B1 has only these rooms left: none (it stays outside), or B1 B2, or B1 B2 B3.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 4
    { hint: "A3 has only these rooms left: A2 A3 A4, or none (it stays outside), or A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "D3 has only these rooms left: D2 D3 D4, or none (it stays outside), or D3 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "A4 has only these rooms left: A2 A3 A4, or A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 7
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 8
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 10
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 B2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 16
    { hint: "C3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 17
    { hint: "C2 has only this room left: C2 D2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[5,2]] },
    // 18
    { hint: "D2 has only this room left: C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
