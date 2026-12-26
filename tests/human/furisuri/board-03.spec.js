// Furisuri, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('furisuri', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZnVyaXN1cmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMSwwLDAsMSwwLDAsMCwwLDEsMCwwLDEsMCwwIiwieCI6IjAwMDEwMTAwMDAwMDAwMDAxMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 2
    { hint: "A4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 3
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 4
    { hint: "No room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 5
    { hint: "Every room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 9
    { hint: "D3 has only these rooms left: none (it stays outside), or D3 D4 E4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 11
    { hint: "C2 has only these rooms left: none (it stays outside), or C2 B3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: A3 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
